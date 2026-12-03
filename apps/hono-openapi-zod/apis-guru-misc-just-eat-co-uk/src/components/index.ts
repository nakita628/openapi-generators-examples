import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const _400ConnectTokenResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'A description of the error that occurred.' })
      .exactOptional(),
  })
  .meta({ ref: '400ConnectTokenResponse' })

export type _400ConnectTokenResponse = z.infer<typeof _400ConnectTokenResponseSchema>

export const _400CourierSyncErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Invalid Request'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Invalid Request'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '400CourierSyncErrorResponse' })

export type _400CourierSyncErrorResponse = z.infer<typeof _400CourierSyncErrorResponseSchema>

export const _400LiveMetricsErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Invalid Request'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Invalid Request'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '400LiveMetricsErrorResponse' })

export type _400LiveMetricsErrorResponse = z.infer<typeof _400LiveMetricsErrorResponseSchema>

export const _400MarketplaceRankingErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Invalid Request'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Invalid Request'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '400MarketplaceRankingErrorResponse' })

export type _400MarketplaceRankingErrorResponse = z.infer<
  typeof _400MarketplaceRankingErrorResponseSchema
>

export const _400ZoneProfileErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Invalid Request'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Invalid Request'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '400ZoneProfileErrorResponse' })

export type _400ZoneProfileErrorResponse = z.infer<typeof _400ZoneProfileErrorResponseSchema>

export const _401CourierSyncErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Unauthorized Request'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Unauthorized Request'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '401CourierSyncErrorResponse' })

export type _401CourierSyncErrorResponse = z.infer<typeof _401CourierSyncErrorResponseSchema>

export const _401LiveMetricsErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Unauthorized Request'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Unauthorized Request'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '401LiveMetricsErrorResponse' })

export type _401LiveMetricsErrorResponse = z.infer<typeof _401LiveMetricsErrorResponseSchema>

export const _401MarketplaceRankingErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Unauthorized Request'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Unauthorized Request'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '401MarketplaceRankingErrorResponse' })

export type _401MarketplaceRankingErrorResponse = z.infer<
  typeof _401MarketplaceRankingErrorResponseSchema
>

export const _401ZoneProfileErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Unauthorized Request'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Unauthorized Request'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '401ZoneProfileErrorResponse' })

export type _401ZoneProfileErrorResponse = z.infer<typeof _401ZoneProfileErrorResponseSchema>

export const _404CourierSyncErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Courier Sync not found'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Courier Sync not found'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '404CourierSyncErrorResponse' })

export type _404CourierSyncErrorResponse = z.infer<typeof _404CourierSyncErrorResponseSchema>

export const _404LiveMetricsErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Live Metrics not found for delivery zone'] })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'Error Message Text',
        examples: ['Live Metrics not found for delivery zone'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '404LiveMetricsErrorResponse' })

export type _404LiveMetricsErrorResponse = z.infer<typeof _404LiveMetricsErrorResponseSchema>

export const _404MarketplaceRankingErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Marketplace Ranking Settings not found'] })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'Error Message Text',
        examples: ['Marketplace Ranking Settings not found'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '404MarketplaceRankingErrorResponse' })

export type _404MarketplaceRankingErrorResponse = z.infer<
  typeof _404MarketplaceRankingErrorResponseSchema
>

export const _404ZoneProfileErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Zone Profile Settings not found'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Zone Profile Settings not found'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '404ZoneProfileErrorResponse' })

export type _404ZoneProfileErrorResponse = z.infer<typeof _404ZoneProfileErrorResponseSchema>

export const _4XXErrorSchemaSchema = z
  .object({
    fault: z
      .object({
        errors: z
          .array(
            z.object({
              description: z
                .string()
                .meta({
                  description:
                    'Specific details about the error that may assist you in resolving the issue',
                })
                .exactOptional(),
              errorCode: z
                .string()
                .meta({
                  description:
                    'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        faultId: z
          .string()
          .meta({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault',
          }),
        traceId: z
          .string()
          .meta({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'A HTTP 4xx error response' })
  .meta({ ref: '4XXErrorSchema' })

export type _4XXErrorSchema = z.infer<typeof _4XXErrorSchemaSchema>

export const _500CourierSyncErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Internal Server Error'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Internal Server Error'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '500CourierSyncErrorResponse' })

export type _500CourierSyncErrorResponse = z.infer<typeof _500CourierSyncErrorResponseSchema>

export const _500ErrorSchemaSchema = z
  .object({
    fault: z
      .object({
        errors: z
          .array(
            z.object({
              description: z
                .literal('Internal Server Error')
                .meta({
                  description:
                    'If returned, the only value returned will be Internal Server Error"',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        faultId: z
          .string()
          .meta({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault',
          }),
        traceId: z
          .string()
          .meta({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'A HTTP 500 error response' })
  .meta({ ref: '500ErrorSchema' })

export type _500ErrorSchema = z.infer<typeof _500ErrorSchemaSchema>

export const _500LiveMetricsErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Internal Server Error'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Internal Server Error'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '500LiveMetricsErrorResponse' })

export type _500LiveMetricsErrorResponse = z.infer<typeof _500LiveMetricsErrorResponseSchema>

export const _500MarketplaceRankingErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Internal Server Error'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Internal Server Error'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '500MarketplaceRankingErrorResponse' })

export type _500MarketplaceRankingErrorResponse = z.infer<
  typeof _500MarketplaceRankingErrorResponseSchema
>

export const _500ZoneProfileErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error Title', examples: ['Internal Server Error'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error Message Text', examples: ['Internal Server Error'] })
      .exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: '500ZoneProfileErrorResponse' })

export type _500ZoneProfileErrorResponse = z.infer<typeof _500ZoneProfileErrorResponseSchema>

export const _5XXErrorSchemaSchema = z
  .object({
    fault: z
      .object({
        errors: z
          .array(
            z.object({
              description: z
                .string()
                .meta({
                  description:
                    'Specific details about the error that may assist you in resolving the issue',
                })
                .exactOptional(),
              errorCode: z
                .string()
                .meta({
                  description:
                    'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The list of errors.' })
          .exactOptional(),
        faultId: z
          .string()
          .meta({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault',
          }),
        traceId: z
          .string()
          .meta({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
          })
          .exactOptional(),
      })
      .meta({ description: 'An object representing the nature of the failure.' })
      .exactOptional(),
  })
  .meta({ description: 'A HTTP 5xx error response' })
  .meta({ ref: '5XXErrorSchema' })

export type _5XXErrorSchema = z.infer<typeof _5XXErrorSchemaSchema>

export const AccountBalanceResponseSchema = z
  .object({ value: z.int32().exactOptional() })
  .meta({ ref: 'AccountBalanceResponse' })

export type AccountBalanceResponse = z.infer<typeof AccountBalanceResponseSchema>

export const ActiveConsumerOfferSchema = z
  .strictObject({
    Type: z.string().meta({ description: 'Contains the offer data type name' }),
    offerId: z.string().meta({ description: 'Unique Identifier for Offer' }),
  })
  .meta({ ref: 'ActiveConsumerOffer' })

export type ActiveConsumerOffer = z.infer<typeof ActiveConsumerOfferSchema>

export const PercentSchema = z
  .intersection(
    ActiveConsumerOfferSchema,
    z.strictObject({
      amount: z.number().meta({ description: 'The percentage value discount' }).exactOptional(),
      maxQualifyingValue: z
        .number()
        .meta({ description: 'The maximum order value required to be eligible for the offer' })
        .exactOptional(),
      qualifyingValue: z
        .number()
        .meta({ description: 'The minimum order value required to be eligible for the Offer' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Percent' })

export type Percent = z.infer<typeof PercentSchema>

export const ActiveConsumerOffersByRestaurantSchema = z
  .strictObject({
    offers: z
      .array(
        z.xor([
          z.intersection(
            ActiveConsumerOfferSchema,
            z.object({ Type: z.literal('ActiveConsumerOffer') }),
          ),
          z.intersection(PercentSchema, z.object({ Type: z.literal('Percent') })),
        ]),
      )
      .nullable()
      .meta({ description: 'A Collection of Active Offers for `RestaurantId`' })
      .exactOptional(),
    restaurantId: z
      .string()
      .nullable()
      .meta({ description: 'The `RestaurantId` applicable to the Offer', examples: ['1234567ds'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ActiveConsumerOffersByRestaurant' })

export type ActiveConsumerOffersByRestaurant = z.infer<
  typeof ActiveConsumerOffersByRestaurantSchema
>

export const ActiveConsumerOffersRequestSchema = z
  .strictObject({
    applicableDateTimeUtc: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'This is to support the basket use case, where\nan Offer may be active and displayed in Search or Menu\nbut could become inactive by the time the consumer\ncompletes the order.',
      })
      .exactOptional(),
    consumerId: z.string().nullable().meta({ description: 'Global Consumer Id' }).exactOptional(),
    restaurantIds: z
      .array(z.string())
      .min(1)
      .meta({
        description:
          'The identifiers of the restaurants. Allows offers to be returned for many restaurants.',
      }),
  })
  .meta({
    examples: [
      {
        applicableDateTimeUtc: '2021-01-20T19:35:13.643Z',
        consumerId: '1050450174',
        restaurantIds: ['12879', '450174'],
      },
    ],
  })
  .meta({ ref: 'ActiveConsumerOffersRequest' })

export type ActiveConsumerOffersRequest = z.infer<typeof ActiveConsumerOffersRequestSchema>

export const ActiveConsumerOffersResponseSchema = z
  .strictObject({
    activeConsumerOffersByRestaurants: z
      .array(ActiveConsumerOffersByRestaurantSchema)
      .nullable()
      .meta({ description: 'A Collection of Active Offers by Restaurant' })
      .exactOptional(),
  })
  .meta({ ref: 'ActiveConsumerOffersResponse' })

export type ActiveConsumerOffersResponse = z.infer<typeof ActiveConsumerOffersResponseSchema>

export const AddCommentToTicketModelSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Comment to add to the ticket.', examples: ['Happy to help!'] }),
    externalId: z
      .string()
      .meta({
        description:
          'Scoober job reference, or similar ID used by Scoober to identify this ticket.',
        examples: ['slack:1'],
      }),
    requesterEmail: z
      .string()
      .nullable()
      .meta({
        description: 'E-Mail address of the ticket requester.',
        examples: ['requester@scoober.com'],
      })
      .exactOptional(),
    responseUrl: z
      .string()
      .meta({
        description: 'Where should we respond to with progress on this request?',
        examples: ['https://zenbox-api.bob.external.tkwy-staging.io/ticket/reply/response'],
      }),
    status: z
      .string()
      .nullable()
      .meta({
        description: 'What status should we set the ticket to: Open, pending or solved.',
        examples: ['pending'],
      })
      .exactOptional(),
    ticketId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ticket ID to add the comment to.', examples: [1234] }),
  })
  .meta({
    description:
      'Used when Scoober sends a reply about a support incident, to add to a Just Eat Zendesk ticket',
  })
  .meta({ ref: 'AddCommentToTicketModel' })

export type AddCommentToTicketModel = z.infer<typeof AddCommentToTicketModelSchema>

export const AddMenuViewSchema = z
  .object({
    anonymousUserId: z.string().exactOptional(),
    app: z.string().exactOptional(),
    gaUserId: z.string().exactOptional(),
    globalUserId: z.string().exactOptional(),
    isSponsored: z.boolean().exactOptional(),
    latitude: z.number().nullable().exactOptional(),
    longitude: z.number().nullable().exactOptional(),
    menuDisplayedTimestampUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    outcode: z.string().exactOptional(),
    searchDisplayedTimestampUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'AddMenuView' })

export type AddMenuView = z.infer<typeof AddMenuViewSchema>

export const AddReplyMessageModelSchema = z
  .object({
    city: z
      .string()
      .nullable()
      .meta({
        description: 'City this order is located in.',
        examples: ['london'],
        deprecated: true,
      })
      .exactOptional(),
    countryCode: z
      .string()
      .nullable()
      .meta({ description: '2 letter ISO code this ticket is about.', examples: ['gb'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Description, i.e.: main body, of the message.',
        examples: ['Happy to help!'],
      }),
    externalId: z
      .string()
      .meta({
        description: 'External ID for this ticket, e.g. Scoober job ID (assigned by them).',
        examples: ['slack:1'],
      }),
    reason: z
      .string()
      .meta({
        description: 'Scoober contact reason for this ticket.',
        examples: ['front_line_reason_food_quality_cold_crushed_spilled'],
      }),
    restaurantId: z
      .string()
      .nullable()
      .meta({ description: 'Restaurant Id of the order.', examples: ['1234567'] })
      .exactOptional(),
    scooberJobId: z
      .string()
      .nullable()
      .meta({ description: 'Scoober job ID for this order.', examples: ['1234'] })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Status of the ticket. Can be: New, pending, solved.',
        examples: ['pending'],
      }),
    subject: z
      .string()
      .meta({ description: 'Subject of the message.', examples: ['Scoober Test'] }),
    ticketId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Zendesk ticket ID this message is about.', examples: [1234] }),
  })
  .meta({
    description:
      'Information sent when a Just Eat agent sends a follow up message about a Scoober support ticket to Scoober',
  })
  .meta({ ref: 'AddReplyMessageModel' })

export type AddReplyMessageModel = z.infer<typeof AddReplyMessageModelSchema>

export const AdditiveSchema = z
  .strictObject({
    code: z
      .string()
      .meta({ description: 'Additive code of Takeaway Standard from TMS' })
      .exactOptional(),
  })
  .meta({ description: 'List of Additives', examples: [{ code: '10.2' }] })
  .meta({ ref: 'Additive' })

export type Additive = z.infer<typeof AdditiveSchema>

export const AddressSchema = z
  .object({
    address1: z
      .string()
      .meta({ description: "Site's complete street address", examples: ['121 17 Ave SW #405'] })
      .exactOptional(),
    city: z
      .string()
      .meta({ description: "City's name", examples: ['Calgary'] })
      .exactOptional(),
    latitude: z
      .number()
      .meta({ description: 'The address latitude coordinate.', examples: [51.048615] })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'The address longitude coordinate.', examples: [-114.070847] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: "Site's institution name or commercial name.",
        examples: ['Clinic Hospital'],
      })
      .exactOptional(),
    phone: z
      .string()
      .meta({ description: "Customer's phone number", examples: ['+1 (222) 2222-2222'] })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({ description: 'Postal code.', examples: ['T0R 0X1'] })
      .exactOptional(),
    province: z
      .string()
      .meta({ description: "Province's name", examples: ['Alberta'] })
      .exactOptional(),
    specialInstructions: z
      .string()
      .meta({
        description: 'Special instructions for delivery',
        examples: ['Contactless Delivery Please'],
      })
      .exactOptional(),
    useLatLongAddress: z
      .boolean()
      .meta({ description: 'When enabled use latitude and longitude address.' })
      .exactOptional(),
  })
  .meta({ description: 'Address information.' })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const AddressGeocodingRequestSchema = z
  .object({
    addressLines: z
      .array(z.string())
      .min(1)
      .meta({
        description:
          'Lines of the consumers address, a minimum of 3 is preferred but only 1 is required.',
      }),
  })
  .meta({ examples: [{ addressLines: ['2 Fleet Place', 'Fleet Place', 'London', 'EC4M 7RF'] }] })
  .meta({ ref: 'AddressGeocodingRequest' })

export type AddressGeocodingRequest = z.infer<typeof AddressGeocodingRequestSchema>

export const AllergenSchema = z
  .strictObject({
    code: z
      .string()
      .meta({ description: 'Allergen code of Takeaway Standard from TMS' })
      .exactOptional(),
  })
  .meta({ description: 'List of  Allergens', examples: [{ code: 'A' }] })
  .meta({ ref: 'Allergen' })

export type Allergen = z.infer<typeof AllergenSchema>

export const AppTypeSchema = z
  .enum([
    'Orderpad',
    'OrdertrackerDroid',
    'OrdertrackerTouch',
    'Orderbox',
    'OrderDeliveryService',
    'OrderpadDroid',
    'OrderpadTouch',
    'None',
  ])
  .meta({ description: 'Application type' })
  .meta({ ref: 'AppType' })

export type AppType = z.infer<typeof AppTypeSchema>

export const ApproveCancellationQuerySchema = z
  .strictObject({
    fee: z.number().nullable().meta({ description: 'Approved fee' }).exactOptional(),
    notes: z
      .string()
      .nullable()
      .meta({ description: 'Notes about this cancellation' })
      .exactOptional(),
  })
  .meta({ ref: 'ApproveCancellationQuery' })

export type ApproveCancellationQuery = z.infer<typeof ApproveCancellationQuerySchema>

export const AttemptedDeliveryResolutionSchema = z
  .strictObject({
    cancellationReason: z
      .enum([
        'new_address_not_within_area',
        'unable_to_reprepare',
        'driver_not_available',
        'area_unsafe',
        'customer_doesnt_want_anymore',
      ])
      .nullable()
      .meta({ description: 'Reason for cancelling order' })
      .exactOptional(),
    hasBeenMarkedAsOnItsWay: z
      .boolean()
      .meta({ description: "Flag to indicate whether redelivery is on it's way" })
      .exactOptional(),
    redeliveryStatus: z
      .enum(['driver_at_address', 'repreparing'])
      .nullable()
      .meta({ description: 'Status of the redelivery request' })
      .exactOptional(),
    redeliveryTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Estimated redelivery time in ISO 8601 format' })
      .exactOptional(),
  })
  .meta({ ref: 'AttemptedDeliveryResolution' })

export type AttemptedDeliveryResolution = z.infer<typeof AttemptedDeliveryResolutionSchema>

export const AttemptedDeliveryResponseSchema = z
  .strictObject({
    isViewed: z.boolean().meta({ description: 'Has the response been viewed' }).exactOptional(),
    message: z
      .string()
      .nullable()
      .meta({ description: 'Response message from customer' })
      .exactOptional(),
    responseType: z
      .enum(['response', 'already_delivered'])
      .nullable()
      .meta({ description: 'Response code from the customer for attempted delivery' })
      .exactOptional(),
  })
  .meta({ ref: 'AttemptedDeliveryResponse' })

export type AttemptedDeliveryResponse = z.infer<typeof AttemptedDeliveryResponseSchema>

export const AttemptedDeliveryQuerySchema = z
  .strictObject({
    requestType: z
      .enum(['problem_with_address', 'no_answer'])
      .nullable()
      .meta({ description: 'Type of attempted delivery request' })
      .exactOptional(),
    resolution: AttemptedDeliveryResolutionSchema.nullable()
      .meta({ description: 'The restaurants resolution to the query' })
      .exactOptional(),
    response: AttemptedDeliveryResponseSchema.nullable()
      .meta({ description: 'The customers reponse to the query' })
      .exactOptional(),
    timeStamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'DateTime that the query was created in ISO 8601 format' })
      .exactOptional(),
  })
  .meta({ ref: 'AttemptedDeliveryQuery' })

export type AttemptedDeliveryQuery = z.infer<typeof AttemptedDeliveryQuerySchema>

export const AttemptedDeliveryRequestSchema = z
  .strictObject({
    reasonCode: z
      .enum(['problem_with_address', 'no_answer'])
      .meta({ description: 'Reason for requesting attempted delivery' })
      .exactOptional(),
  })
  .meta({ ref: 'AttemptedDeliveryRequest' })

export type AttemptedDeliveryRequest = z.infer<typeof AttemptedDeliveryRequestSchema>

export const AttemptedDeliveryResolutionCancellationRequestSchema = z
  .strictObject({
    reasonCode: z
      .enum([
        'new_address_not_within_area',
        'unable_to_reprepare',
        'driver_not_available',
        'area_unsafe',
        'customer_doesnt_want_anymore',
      ])
      .meta({ description: 'The reason the order has been cancelled' })
      .exactOptional(),
  })
  .meta({ ref: 'AttemptedDeliveryResolutionCancellationRequest' })

export type AttemptedDeliveryResolutionCancellationRequest = z.infer<
  typeof AttemptedDeliveryResolutionCancellationRequestSchema
>

export const AttemptedDeliveryResolutionRedeliveryRequestSchema = z
  .strictObject({
    newDueDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'New date and time in ISO 8601 format the order is due to be delivered',
      })
      .exactOptional(),
    status: z
      .enum(['driver_at_address', 'repreparing'])
      .nullable()
      .meta({ description: 'New status of attempted delivery' })
      .exactOptional(),
  })
  .meta({ ref: 'AttemptedDeliveryResolutionRedeliveryRequest' })

export type AttemptedDeliveryResolutionRedeliveryRequest = z.infer<
  typeof AttemptedDeliveryResolutionRedeliveryRequestSchema
>

export const AuthorizeResponseSchema = z
  .object({})
  .meta({ description: 'The response object for the `authorize` endpoint.' })
  .meta({ ref: 'AuthorizeResponse' })

export type AuthorizeResponse = z.infer<typeof AuthorizeResponseSchema>

export const AutoCompleteSearchResponseItemSchema = z
  .object({
    classification: z
      .enum(['Restaurant', 'Cuisine', 'Dish'])
      .meta({ description: 'Grouping to which term belongs' })
      .exactOptional(),
    term: z.string().meta({ description: 'Auto-completed search term' }).exactOptional(),
  })
  .meta({ examples: [{ classification: 'Restaurant', term: 'Pizza Palace' }] })
  .meta({ ref: 'AutoCompleteSearchResponseItem' })

export type AutoCompleteSearchResponseItem = z.infer<typeof AutoCompleteSearchResponseItemSchema>

export const AutoCompleteSearchResponseSchema = z
  .object({
    terms: z
      .array(AutoCompleteSearchResponseItemSchema)
      .max(10)
      .meta({ description: 'Ordered list of suggested term completions' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        terms: [
          { classification: 'Restaurant', term: 'Pizza Palace' },
          { classification: 'Cuisine', term: 'Pizza' },
          { classification: 'Dish', term: 'Large Hawaiian' },
        ],
      },
    ],
  })
  .meta({ ref: 'AutoCompleteSearchResponse' })

export type AutoCompleteSearchResponse = z.infer<typeof AutoCompleteSearchResponseSchema>

export const TimeSchema = z
  .object({
    daysOfTheWeek: z
      .array(z.enum(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']))
      .meta({ description: 'The days of the week.' })
      .exactOptional(),
    fromDateTime: z
      .string()
      .meta({
        description:
          'Time of day the availability begins, in local time, format is ISO 8601 hh:mm:ss',
      })
      .exactOptional(),
    toDateTime: z
      .string()
      .meta({
        description:
          'Time of day the availability begins, in local time, format is ISO 8601 hh:mm:ss',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Time' })

export type Time = z.infer<typeof TimeSchema>

export const AvailabilitySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The description of the availability.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'A unique identifier at menu level for a given availability.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name for the availability.' }).exactOptional(),
    serviceTypes: z
      .array(z.enum(['collection', 'delivery']))
      .meta({
        description:
          'Values can be "collection" or "delivery" and are used to denote what types of service apply to the availability.',
      })
      .exactOptional(),
    times: z
      .array(TimeSchema)
      .meta({ description: 'An array of times when the availability is active.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Availability' })

export type Availability = z.infer<typeof AvailabilitySchema>

export const AvailableFulfilmentTimes409ErrorSchema = z
  .object({
    fault: z
      .strictObject({
        errors: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .meta({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                errorCode: z
                  .enum(['FULFILMENT_TIME_BANDS_INVALID', 'FULFILMENT_TIME_BANDS_NOT_FOUND'])
                  .meta({
                    description:
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                  }),
              })
              .meta({
                description: 'Details about the error that may assist you in resolving the issue.',
              }),
          )
          .meta({ description: 'List of errors that may assist you in resolving the issues.' }),
        faultId: z
          .string()
          .meta({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          }),
        traceId: z
          .string()
          .meta({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
          }),
      })
      .nullable()
      .meta({
        description:
          'A list of values that helps identify this response back to logs, so we can easily find faults.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An HTTP 409 error response' })
  .meta({ ref: 'AvailableFulfilmentTimes409Error' })

export type AvailableFulfilmentTimes409Error = z.infer<
  typeof AvailableFulfilmentTimes409ErrorSchema
>

export const AvailableTimeSlotsResponseSchema = z
  .strictObject({
    available: z
      .array(
        z
          .object({
            from: z
              .string()
              .regex(
                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
              )
              .meta({ description: 'The available offer start time' })
              .exactOptional(),
            to: z
              .string()
              .regex(
                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
              )
              .meta({ description: 'The available offer end time' })
              .exactOptional(),
          })
          .meta({ description: 'Pair of start and end time of available period to create offer' }),
      )
      .meta({ description: 'The collection of available time slots in restaurant local time' })
      .exactOptional(),
    overlappingOfferIds: z
      .array(z.string())
      .meta({ description: 'The collection of overlapped offer ids for same date' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        available: [
          { from: '12:00:00', to: '12:30:00' },
          { from: '12:30:00', to: '13:00:00' },
        ],
        overlappingOfferIds: ['1', '2'],
      },
    ],
  })
  .meta({ ref: 'AvailableTimeSlotsResponse' })

export type AvailableTimeSlotsResponse = z.infer<typeof AvailableTimeSlotsResponseSchema>

export const BadItemSchema = z
  .strictObject({
    name: z.string().nullable().meta({ description: 'Name of the item' }).exactOptional(),
    quantity: z.int32().meta({ description: 'Quantity of bad items' }).exactOptional(),
    totalCost: z.number().meta({ description: 'Total cost of all bad items' }).exactOptional(),
    unitPrice: z
      .number()
      .meta({ description: 'Price of a single item in local currency' })
      .exactOptional(),
  })
  .meta({ ref: 'BadItem' })

export type BadItem = z.infer<typeof BadItemSchema>

export const BadItemsGroupedByIssueSchema = z
  .strictObject({
    issue: z
      .enum(['Missing', 'Cold', 'Damaged'])
      .nullable()
      .meta({ description: 'Bad item issue type' })
      .exactOptional(),
    items: z
      .array(BadItemSchema)
      .nullable()
      .meta({ description: 'Group of items which have the same issue type' })
      .exactOptional(),
  })
  .meta({ ref: 'BadItemsGroupedByIssue' })

export type BadItemsGroupedByIssue = z.infer<typeof BadItemsGroupedByIssueSchema>

export const BadItemClaimStatusSchema = z
  .enum(['Pending', 'Viewed', 'RefundAccepted', 'RefundRefused'])
  .meta({ description: 'Current status of a bad item claim' })
  .meta({ ref: 'BadItemClaimStatus' })

export type BadItemClaimStatus = z.infer<typeof BadItemClaimStatusSchema>

export const BadItemClaimSchema = z
  .strictObject({
    id: z.string().nullable().meta({ description: 'Id of the claim' }).exactOptional(),
    issues: z
      .array(BadItemsGroupedByIssueSchema)
      .nullable()
      .meta({ description: 'Bad item issues' })
      .exactOptional(),
    refundRefusedReasonCode: z
      .string()
      .nullable()
      .meta({ description: 'If claim is refused, the reason for refusal' })
      .exactOptional(),
    status: BadItemClaimStatusSchema.meta({
      description: 'Current status of the claim',
    }).exactOptional(),
    totalCost: z
      .number()
      .meta({ description: 'Total cost of the claim in local currency' })
      .exactOptional(),
  })
  .meta({ ref: 'BadItemClaim' })

export type BadItemClaim = z.infer<typeof BadItemClaimSchema>

export const BadItemClaimUpdateSchema = z
  .strictObject({
    comment: z.string().nullable().meta({ description: 'Additional comment' }).exactOptional(),
    newStatus: BadItemClaimStatusSchema.meta({
      description: 'New status of claim',
    }).exactOptional(),
    refundRejectedReasonCode: z
      .enum([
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
      ])
      .meta({ description: 'If claim is refused, the reason for refusal' })
      .exactOptional(),
  })
  .meta({ ref: 'BadItemClaimUpdate' })

export type BadItemClaimUpdate = z.infer<typeof BadItemClaimUpdateSchema>

export const HelpActionSchema = z
  .object({
    action: z
      .string()
      .meta({ description: 'The specific action a button tap invokes.  Content depends on type.' })
      .exactOptional(),
    buttonEvent: z
      .object({
        action: z.string().meta({ description: 'Google Analytics action' }).exactOptional(),
        category: z.string().meta({ description: 'Google Analytics category' }).exactOptional(),
        label: z.string().meta({ description: 'Google Analytics label (if any)' }).exactOptional(),
        value: z.number().meta({ description: 'Google Analytics value (if any)' }).exactOptional(),
      })
      .meta({ description: 'The analytics event to send on tap' })
      .exactOptional(),
    buttonType: z
      .enum([
        'Primary',
        'Secondary',
        'TextOnly',
        'CloseButton',
        'Option',
        'OptionExtra',
        'FoodSafety',
      ])
      .meta({ description: 'Display type of button' })
      .exactOptional(),
    data: z
      .any()
      .meta({ description: 'Data to post back (for use with type: ChapiPost).' })
      .exactOptional(),
    department: z
      .string()
      .meta({ description: 'LiveChat department (for use with type: LiveChat)' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique but meaningful id for the action' }).exactOptional(),
    notes: z
      .string()
      .meta({ description: 'Notes to pass to LiveChat (for use with type: LiveChat)' })
      .exactOptional(),
    postText: z
      .array(z.string())
      .meta({ description: 'Paragraphs to display after button' })
      .exactOptional(),
    preText: z
      .array(z.string())
      .meta({ description: 'Paragraphs to display before button' })
      .exactOptional(),
    title: z.string().meta({ description: 'Caption for the button' }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of action a button tap invokes' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a possible action (i.e. button) on personalised help home page or as part of a flow',
  })
  .meta({ ref: 'HelpAction' })

export type HelpAction = z.infer<typeof HelpActionSchema>

export const ExperimentEventSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique but meaningful id for the experiment' })
      .exactOptional(),
    name: z.string().meta({ description: 'A name that describes the experiment' }).exactOptional(),
    parentId: z
      .string()
      .meta({ description: 'The parent experiment id of the current experiment' })
      .exactOptional(),
    platform: z
      .string()
      .meta({ description: 'The platform where the experiment comes from' })
      .exactOptional(),
    variantName: z
      .string()
      .meta({ description: 'The name of the variant the user is bucketed into' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The version of the running experiment' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a possible experiment event on personalised help attached to customisation or to a Help Action. This will be sent from the client as an ExperimentV2 Google Analytics event',
  })
  .meta({ ref: 'ExperimentEvent' })

export type ExperimentEvent = z.infer<typeof ExperimentEventSchema>

export const FlowStepBaseSchema = z
  .object({
    closeButton: HelpActionSchema.exactOptional(),
    experimentEvents: z
      .array(ExperimentEventSchema)
      .meta({ description: 'list of experiments running for this client' })
      .exactOptional(),
    screenEvent: z
      .object({
        dataLayer: z.looseObject({ screenName: z.string().exactOptional() }).exactOptional(),
      })
      .exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ description: 'Abstract base schema for flow steps.' })
  .meta({ ref: 'FlowStepBase' })

export type FlowStepBase = z.infer<typeof FlowStepBaseSchema>

export const BadItemIssueSelectionStepSchema = z
  .intersection(
    FlowStepBaseSchema,
    z.object({
      actions: z
        .array(HelpActionSchema)
        .meta({ description: 'Array of actions (i.e. buttons)' })
        .exactOptional(),
      body: z
        .array(z.string())
        .meta({ description: 'Array of paragraphs for body text' })
        .exactOptional(),
      foodSafetyAction: HelpActionSchema.meta({
        description: 'Action that opens Food Safety info',
      }).exactOptional(),
      header: z.string().meta({ description: 'Display header' }).exactOptional(),
      issueOptionActions: z
        .array(HelpActionSchema.meta({ description: 'Array of items to choose' }))
        .meta({ description: 'Array of actions that select the issue' })
        .exactOptional(),
      leaveReviewAction: HelpActionSchema.meta({
        description: 'Action to leave a review',
      }).exactOptional(),
    }),
  )
  .meta({
    description:
      'Flow step used for selecting the issue (e.g. missing / cold) when complaining about order items',
  })
  .meta({ ref: 'BadItemIssueSelectionStep' })

export type BadItemIssueSelectionStep = z.infer<typeof BadItemIssueSelectionStepSchema>

export const BadRequestMarketingResponseSchema = z
  .any()
  .meta({
    description: '400 Bad Request Returned',
    examples: [
      {
        errors: [{ description: 'Bad Request', errorCode: '400' }],
        faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
        message: 'Unable to process the request.',
      },
    ],
  })
  .meta({ ref: 'BadRequestMarketingResponse' })

export type BadRequestMarketingResponse = z.infer<typeof BadRequestMarketingResponseSchema>

export const BasketErrorTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'BasketErrorType' })

export type BasketErrorType = z.infer<typeof BasketErrorTypeSchema>

export const BasketErrorResponseSchema = z
  .object({
    ErrorType: BasketErrorTypeSchema.exactOptional(),
    InnerErrors: z
      .array(
        z.object({
          ErrorType: BasketErrorTypeSchema.exactOptional(),
          Message: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    Message: z.string().exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: 'BasketErrorResponse' })

export type BasketErrorResponse = z.infer<typeof BasketErrorResponseSchema>

export const BasketGeoLocationSchema = z
  .object({ Latitude: z.number().exactOptional(), Longitude: z.number().exactOptional() })
  .meta({ ref: 'BasketGeoLocation' })

export type BasketGeoLocation = z.infer<typeof BasketGeoLocationSchema>

export const BasketLocationSchema = z
  .object({
    GeoLocation: BasketGeoLocationSchema.nullable()
      .meta({ description: 'Not available across platform yet, but applied for future proofing.' })
      .exactOptional(),
    ZipCode: z.string().exactOptional(),
  })
  .meta({ ref: 'BasketLocation' })

export type BasketLocation = z.infer<typeof BasketLocationSchema>

export const ExperimentValueSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the experiment.' }),
    variant: z
      .string()
      .meta({
        description:
          'The value that the user has been bucketed into, also known as the variant. For\r\nexample in an A/B test, this would be "A" or "B".',
      }),
  })
  .meta({ description: 'Defines data related to an experiment.' })
  .meta({ ref: 'ExperimentValue' })

export type ExperimentValue = z.infer<typeof ExperimentValueSchema>

export const BasketProductsRequestSchema = z
  .object({
    productIds: z
      .array(z.string())
      .meta({ description: "An array of product ids that are in the user's basket." }),
    restaurantId: z
      .string()
      .meta({ description: 'The id of the restaurant that the recommendations are for.' }),
    userExperimentValues: z
      .array(ExperimentValueSchema)
      .meta({
        description:
          'An array of experiment name/variant values that the user is part of.\r\nIf none of these match the experiment names that the Cross Sell API\r\nknows about, an error will be thrown.',
      }),
  })
  .meta({
    description:
      "Describes a request for product recommendations based on products in a user's basket.",
  })
  .meta({ ref: 'BasketProductsRequest' })

export type BasketProductsRequest = z.infer<typeof BasketProductsRequestSchema>

export const BasketTotalsSchema = z
  .object({ SubTotal: z.number().exactOptional(), Total: z.number().exactOptional() })
  .meta({ ref: 'BasketTotals' })

export type BasketTotals = z.infer<typeof BasketTotalsSchema>

export const CategoryOfferSchema = z
  .object({
    CategoryId: z.string().exactOptional(),
    DiscountType: z.string().meta({ description: 'The type of discount' }).exactOptional(),
    DiscountValue: z.number().exactOptional(),
    OfferId: z
      .string()
      .nullable()
      .meta({ description: 'The unique identifier of underlying consumer offers, if applicable' })
      .exactOptional(),
    ProductId: z
      .string()
      .meta({ description: 'The unique identifier of product qualified for discount' })
      .exactOptional(),
  })
  .meta({ ref: 'CategoryOffer' })

export type CategoryOffer = z.infer<typeof CategoryOfferSchema>

export const ModifierSchema = z
  .object({
    MaximumAdditionalModifiers: z.number(),
    ModifierId: z.string().exactOptional(),
    Name: z.string().exactOptional(),
    Quantity: z.number().exactOptional(),
    TotalPrice: z.number().exactOptional(),
  })
  .meta({ ref: 'Modifier' })

export type Modifier = z.infer<typeof ModifierSchema>

export const ModifierGroupSchema = z
  .object({
    MinimumChoices: z.number(),
    ModifierGroupId: z.string().exactOptional(),
    Modifiers: z.array(ModifierSchema).exactOptional(),
  })
  .meta({ ref: 'ModifierGroup' })

export type ModifierGroup = z.infer<typeof ModifierGroupSchema>

export const RemovedIngredientSchema = z
  .object({ Details: z.string().exactOptional() })
  .meta({ ref: 'RemovedIngredient' })

export type RemovedIngredient = z.infer<typeof RemovedIngredientSchema>

export const DealProductSchema = z
  .object({
    ModifierGroups: z.array(ModifierGroupSchema).nullable().exactOptional(),
    Name: z.string().exactOptional(),
    ProductId: z.string().exactOptional(),
    Quantity: z.number().exactOptional(),
    RemovedIngredients: z.array(RemovedIngredientSchema).nullable().exactOptional(),
    TotalPrice: z.number().exactOptional(),
    Variation: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'DealProduct' })

export type DealProduct = z.infer<typeof DealProductSchema>

export const DealGroupSchema = z
  .object({
    DealGroupId: z.string().exactOptional(),
    Products: z.array(DealProductSchema).exactOptional(),
  })
  .meta({ ref: 'DealGroup' })

export type DealGroup = z.infer<typeof DealGroupSchema>

export const DealSchema = z
  .object({
    BasketProductIds: z.array(z.string()).exactOptional(),
    CategoryId: z.string().exactOptional(),
    DealGroups: z.array(DealGroupSchema).exactOptional(),
    Name: z.string().exactOptional(),
    ProductId: z.string().exactOptional(),
    Quantity: z.number().exactOptional(),
    TotalPrice: z.number().exactOptional(),
    Variation: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Deal' })

export type Deal = z.infer<typeof DealSchema>

export const PaymentDirectivesSchema = z
  .object({
    DisableCashPayment: z
      .boolean()
      .meta({ description: 'Indicates if cash payment option should be disabled' })
      .exactOptional(),
  })
  .meta({ description: 'The directives for payment component' })
  .meta({ ref: 'PaymentDirectives' })

export type PaymentDirectives = z.infer<typeof PaymentDirectivesSchema>

export const ProductSchema = z
  .object({
    BasketProductIds: z.array(z.string()).exactOptional(),
    CategoryId: z.string().exactOptional(),
    ModifierGroups: z.array(ModifierGroupSchema).nullable().exactOptional(),
    Name: z.string().exactOptional(),
    ProductId: z.string().exactOptional(),
    Quantity: z.number().exactOptional(),
    RemovedIngredients: z.array(RemovedIngredientSchema).nullable().exactOptional(),
    TotalPrice: z.number().exactOptional(),
    Variation: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Product' })

export type Product = z.infer<typeof ProductSchema>

export const InvalidProductSchema = z
  .object({ Name: z.string().exactOptional(), ProductId: z.string().exactOptional() })
  .meta({ ref: 'InvalidProduct' })

export type InvalidProduct = z.infer<typeof InvalidProductSchema>

export const ItemDiscountSchema = z
  .strictObject({
    discountPercentage: z
      .number()
      .meta({ description: 'The discount percentage applied.' })
      .exactOptional(),
    modifierGroups: z
      .array(ModifierGroupSchema)
      .nullable()
      .meta({ description: 'The collection of preselected modifier groups for the item.' })
      .exactOptional(),
    productId: z
      .string()
      .meta({ description: 'The unique identifier of the discounted product item.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ItemDiscount' })

export type ItemDiscount = z.infer<typeof ItemDiscountSchema>

export const ItemDiscountPromptSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of offer to show in prompt for customer' })
      .exactOptional(),
    header: z
      .string()
      .meta({ description: 'The header to show in prompt for customer' })
      .exactOptional(),
    itemDiscounts: z
      .array(ItemDiscountSchema)
      .meta({ description: 'The array of items with discounts' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title to show in prompt for customer' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ItemDiscountPrompt' })

export type ItemDiscountPrompt = z.infer<typeof ItemDiscountPromptSchema>

export const OfflineProductSchema = z
  .object({ Name: z.string().exactOptional(), ProductId: z.string().exactOptional() })
  .meta({ ref: 'OfflineProduct' })

export type OfflineProduct = z.infer<typeof OfflineProductSchema>

export const PromptsSchema = z
  .object({
    DiscountApplied: z.object({ Amount: z.number().exactOptional() }).nullable().exactOptional(),
    InvalidProducts: z.array(InvalidProductSchema).exactOptional(),
    ItemDiscounts: z
      .array(ItemDiscountPromptSchema)
      .meta({ description: 'Collection of item discount prompts to be shown customer' })
      .exactOptional(),
    Offers: z
      .array(
        z.object({
          DiscountValue: z.number().exactOptional(),
          OfferType: z.string().exactOptional(),
          QualifyingValue: z.number().exactOptional(),
          ToSpendValue: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    OfflineProducts: z.array(OfflineProductSchema).exactOptional(),
    RequiresOther: z.boolean().exactOptional(),
    SpendMore: z
      .object({
        MinimumOrderAmount: z.number().exactOptional(),
        ToSpend: z.number().exactOptional(),
      })
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'Prompts' })

export type Prompts = z.infer<typeof PromptsSchema>

export const RestaurantOfferSchema = z
  .object({
    ConsumerSegment: z
      .string()
      .meta({
        description: 'Consumer Segment to which offer applies',
        examples: ['NewToRestaurant'],
      }),
    DiscountApplied: z.number().meta({ description: 'The money value discount' }),
    DiscountCode: z
      .string()
      .nullable()
      .meta({
        description: 'The unique code of the discount, acts as a lock object at payment stage',
      })
      .exactOptional(),
    DiscountValue: z
      .number()
      .meta({
        description: 'The percentage value discount. Returned 0 when offer is not of Percent type',
      })
      .exactOptional(),
    OfferId: z.string().meta({ description: 'The unique identifier of the offer' }),
    OfferType: z.string().meta({ description: 'The type of the offer' }),
  })
  .meta({ ref: 'RestaurantOffer' })

export type RestaurantOffer = z.infer<typeof RestaurantOfferSchema>

export const BasketSummarySchema = z
  .object({
    BasketTotals: z.object({}).exactOptional(),
    CategoryOffers: z.array(CategoryOfferSchema).exactOptional(),
    Deals: z.array(DealSchema).exactOptional(),
    DeliveryCharge: z.number().exactOptional(),
    MaximumAdditionalOrderItems: z.number(),
    PaymentDirectives: PaymentDirectivesSchema.meta({
      description: 'The directives to payment component',
      examples: [{ DisableCashPayment: true }],
    }).exactOptional(),
    Products: z.array(ProductSchema).exactOptional(),
    Prompts: PromptsSchema.nullable().exactOptional(),
    RestaurantOffers: z
      .array(RestaurantOfferSchema)
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ ref: 'BasketSummary' })

export type BasketSummary = z.infer<typeof BasketSummarySchema>

export const BasketResponseSchema = z
  .object({
    BasketId: z.string().exactOptional(),
    BasketSummary: BasketSummarySchema.meta({
      description: 'Information for displaying the basket to the user.',
    }).exactOptional(),
    CreateDate: z
      .string()
      .nullable()
      .meta({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })
      .exactOptional(),
    IsOrderable: z.boolean().exactOptional(),
    MenuGroupId: z.string().exactOptional(),
    RestaurantSeoName: z
      .string()
      .nullable()
      .meta({
        description:
          'A unique per tenant identifier for a restaurant used for external operations.',
      })
      .exactOptional(),
    ServiceType: z.string().exactOptional(),
  })
  .meta({ description: 'The response object for all basket endpoints.' })
  .meta({ ref: 'BasketResponse' })

export type BasketResponse = z.infer<typeof BasketResponseSchema>

export const BenderErrorResponseSchema = z
  .object({
    error: z.string().meta({ description: 'Error Title' }).exactOptional(),
    message: z.string().meta({ description: 'Error Message Text' }).exactOptional(),
  })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: 'BenderErrorResponse' })

export type BenderErrorResponse = z.infer<typeof BenderErrorResponseSchema>

export const BenderFlexStateTypeSchema = z
  .enum(['CODE_RED', 'OPEN', 'SEEKING', 'CLOSED', 'Off'])
  .meta({
    description:
      '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
  })
  .meta({ ref: 'BenderFlexStateType' })

export type BenderFlexStateType = z.infer<typeof BenderFlexStateTypeSchema>

export const FlexStateTypeSchema = z
  .enum(['CODE_RED', 'OPEN', 'SEEKING'])
  .meta({ ref: 'FlexStateType' })

export type FlexStateType = z.infer<typeof FlexStateTypeSchema>

export const SettingsFlexStatesSchema = z
  .object({
    averageAssignableJobLoad: z
      .number()
      .nullable()
      .meta({ description: 'Average assignable Job load for given state type' })
      .exactOptional(),
    flexStateType: FlexStateTypeSchema.meta({
      description: 'Flex State Type Options',
    }).exactOptional(),
    triggerUsage: z
      .number()
      .meta({ description: 'Usage percentage for given state type' })
      .exactOptional(),
  })
  .meta({ ref: 'SettingsFlexStates' })

export type SettingsFlexStates = z.infer<typeof SettingsFlexStatesSchema>

export const BenderSettingsSchema = z
  .object({
    benderStatus: z.boolean().meta({ description: 'Bender On/Off Status' }).exactOptional(),
    deliveryZoneId: z
      .string()
      .meta({ description: 'Bender Settings Delivery Zone Id' })
      .exactOptional(),
    protectionThreshold: z
      .number()
      .meta({ description: 'Number of hours of Threshold protection' })
      .exactOptional(),
    settingsFlexStates: SettingsFlexStatesSchema.meta({
      description: 'Flex states information for given Delivery Zone Id',
    }).exactOptional(),
    targetUsage: z
      .number()
      .nullable()
      .meta({ description: 'Minimum target Usage Percentage' })
      .exactOptional(),
  })
  .meta({ description: 'The bender settings object for all endpoints.' })
  .meta({ ref: 'BenderSettings' })

export type BenderSettings = z.infer<typeof BenderSettingsSchema>

export const BenderSettingsListSchema = z
  .object({
    benderSettingsList: z
      .array(BenderSettingsSchema)
      .meta({ description: 'List of Bender Settings' })
      .exactOptional(),
  })
  .meta({ description: 'Bender Settings List' })
  .meta({ ref: 'BenderSettingsList' })

export type BenderSettingsList = z.infer<typeof BenderSettingsListSchema>

export const BonusTypeSchema = z
  .literal('TOP_UP_PROMOTION')
  .meta({
    description:
      "Types of bonuses that may be granted to the courier. <p>TOP_UP_PROMOTION - In order to calculate top up promotion skip has a database table containing required acceptance rate and top up value for each existing delivery zone, when the courier's order acceptance rate is greater than the required acceptance rate and the total value is lower than top up value for that given delivery zone, the courier will be granted the difference between the top up value and total order value, know as top up promotion.</p>",
  })
  .meta({ ref: 'BonusType' })

export type BonusType = z.infer<typeof BonusTypeSchema>

export const BonusSummarySchema = z
  .object({
    type: BonusTypeSchema.meta({
      description: 'Types of bonuses that may be granted to the courier.',
    }).exactOptional(),
    value: z.number().meta({ description: 'Bonus value' }).exactOptional(),
  })
  .meta({ description: 'The zone profile object for a given delivery zone.' })
  .meta({ ref: 'BonusSummary' })

export type BonusSummary = z.infer<typeof BonusSummarySchema>

export const BringOnlineRequestSchema = z
  .strictObject({
    comment: z
      .string()
      .nullable()
      .meta({ description: 'Any additional information' })
      .exactOptional(),
  })
  .meta({ ref: 'BringOnlineRequest' })

export type BringOnlineRequest = z.infer<typeof BringOnlineRequestSchema>

export const CallReceivedOrUpdatedModelSchema = z
  .object({
    callSid: z
      .string()
      .meta({ description: 'UID used by Twilio, identifying a phone call' })
      .exactOptional(),
    callStep: z.string().meta({ description: 'CallStep' }).exactOptional(),
    callerId: z.string().meta({ description: "Caller's phone number" }).exactOptional(),
    orderId: z.string().meta({ description: 'Legacy/friendly Order ID' }).exactOptional(),
    queryType: z.string().meta({ description: 'QueryType' }).exactOptional(),
    resolution: z.string().meta({ description: 'Resolution' }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'Contains the status of the order, if known' })
      .exactOptional(),
    tags: z
      .string()
      .meta({
        description:
          'Open-ended tag collection, for on-the-fly adjustment of data slicing; comma separated.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CallReceivedOrUpdatedModel' })

export type CallReceivedOrUpdatedModel = z.infer<typeof CallReceivedOrUpdatedModelSchema>

export const CallerInformationCallRequestSchema = z
  .object({
    accountSid: z
      .string()
      .meta({ description: 'The SID of the Twilio Account that created the Call resource' })
      .exactOptional(),
    apiVersion: z
      .string()
      .meta({ description: 'The Twilio API version used to start a new TwiML session' })
      .exactOptional(),
    callSid: z
      .string()
      .meta({ description: 'A unique identifier for the call, generated by Twilio' })
      .exactOptional(),
    callStatus: z
      .string()
      .meta({ description: 'A descriptive status for the call' })
      .exactOptional(),
    called: z.string().meta({ description: 'The caller identifier' }).exactOptional(),
    calledCountry: z
      .string()
      .meta({ description: 'The country of the called sender' })
      .exactOptional(),
    calledState: z.string().meta({ description: 'The state of the called sender' }).exactOptional(),
    caller: z
      .string()
      .meta({ description: 'The name or phone number of the caller' })
      .exactOptional(),
    callerCountry: z
      .string()
      .meta({ description: 'The country of the called sender' })
      .exactOptional(),
    digits: z
      .string()
      .meta({ description: 'The digits that caller entered on their keypad' })
      .exactOptional(),
    direction: z
      .string()
      .meta({ description: 'A string describing the direction of the call' })
      .exactOptional(),
    finishedOnKey: z
      .string()
      .meta({
        description: 'Gets or sets a value that caller pressed to submit their digits input',
      })
      .exactOptional(),
    from: z
      .string()
      .meta({ description: 'The phone number or client identifier to use as the caller id' })
      .exactOptional(),
    fromCountry: z
      .string()
      .meta({ description: 'The country of the called sender' })
      .exactOptional(),
    to: z
      .string()
      .meta({ description: 'The phone number, SIP address, or client identifier to call' })
      .exactOptional(),
    toCountry: z.string().meta({ description: 'The country of the recipient' }).exactOptional(),
  })
  .meta({ ref: 'CallerInformationCallRequest' })

export type CallerInformationCallRequest = z.infer<typeof CallerInformationCallRequestSchema>

export const CancelOrderResolutionSchema = z
  .object({
    ReasonCode: z
      .enum([
        'NewAddressNotWithinDeliveryArea',
        'UnableToReprepare',
        'DriverNoLongerAvailable',
        'AreaIsUnsafe',
        'CustomerDoesnotWantOrderAnymore',
      ])
      .meta({ description: 'The reason the order has been cancelled' })
      .exactOptional(),
  })
  .meta({ ref: 'CancelOrderResolution' })

export type CancelOrderResolution = z.infer<typeof CancelOrderResolutionSchema>

export const CancellationInitiatedBySchema = z
  .enum(['Unknown', 'Restaurant', 'Customer', 'System'])
  .meta({ description: 'Who initiated the cancellation' })
  .meta({ ref: 'CancellationInitiatedBy' })

export type CancellationInitiatedBy = z.infer<typeof CancellationInitiatedBySchema>

export const CancellationReasonSchema = z
  .strictObject({
    code: z
      .enum([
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
      ])
      .nullable()
      .meta({ description: 'Reason for order cancellation' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Any additional comments' })
      .exactOptional(),
  })
  .meta({ ref: 'CancellationReason' })

export type CancellationReason = z.infer<typeof CancellationReasonSchema>

export const CancellationRestaurantTransactionTypeSchema = z
  .enum(['Unknown', 'Compensation', 'Fee'])
  .meta({ description: 'The transaction type' })
  .meta({ ref: 'CancellationRestaurantTransactionType' })

export type CancellationRestaurantTransactionType = z.infer<
  typeof CancellationRestaurantTransactionTypeSchema
>

export const CancellationRestaurantTransactionSchema = z
  .strictObject({
    amount: z.number().meta({ description: 'The total amount of the transaction' }).exactOptional(),
    percentage: z
      .number()
      .meta({ description: 'The percentage of the order value of the transaction' })
      .exactOptional(),
    type: CancellationRestaurantTransactionTypeSchema.meta({
      description: 'The type of cancellation transaction',
    }).exactOptional(),
  })
  .meta({ ref: 'CancellationRestaurantTransaction' })

export type CancellationRestaurantTransaction = z.infer<
  typeof CancellationRestaurantTransactionSchema
>

export const CancellationInfoSchema = z
  .strictObject({
    canRequestCompensation: z
      .boolean()
      .meta({ description: 'Can the restaurant claim compensation for this cancellation' })
      .exactOptional(),
    hasRequestedCompensation: z
      .boolean()
      .meta({ description: 'Has the restaurant claimed compensation for this cancellation' })
      .exactOptional(),
    initiatedBy: CancellationInitiatedBySchema.meta({
      description: 'Whether cancellation has been initiated by restaurant or consumer',
    }).exactOptional(),
    reason: CancellationReasonSchema.nullable()
      .meta({ description: 'Reason for cancellation' })
      .exactOptional(),
    restaurantAware: z
      .boolean()
      .meta({ description: 'Is restaurant already aware of the cancellation' })
      .exactOptional(),
    restaurantTransaction: CancellationRestaurantTransactionSchema.nullable()
      .meta({
        description: 'Potential compensation or fee applied to the restaurant for the cancellation',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CancellationInfo' })

export type CancellationInfo = z.infer<typeof CancellationInfoSchema>

export const PolicyEligibilitySchema = z
  .strictObject({
    code: z
      .enum([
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
      ])
      .nullable()
      .meta({ description: 'Policy rule name' })
      .exactOptional(),
    passed: z.boolean().meta({ description: 'Passed or not' }).exactOptional(),
  })
  .meta({ ref: 'PolicyEligibility' })

export type PolicyEligibility = z.infer<typeof PolicyEligibilitySchema>

export const PolicyFeeSchema = z
  .strictObject({
    amount: z
      .number()
      .meta({ description: 'Amount to be returned in local currency' })
      .exactOptional(),
    justificationCode: z
      .enum([
        'CancellationOutsideWindow',
        'UnChargeableReason',
        'EmptyAcceptedAt',
        'CancellationInsideWindow',
      ])
      .nullable()
      .meta({ description: 'Justification code' })
      .exactOptional(),
    percentage: z.number().meta({ description: 'Percentage to be returned' }).exactOptional(),
  })
  .meta({ ref: 'PolicyFee' })

export type PolicyFee = z.infer<typeof PolicyFeeSchema>

export const PolicyOutcomeSchema = z
  .strictObject({
    decision: z
      .enum(['Offered', 'Declined'])
      .nullable()
      .meta({ description: 'Decision after policy run' })
      .exactOptional(),
    fee: PolicyFeeSchema.meta({ description: 'Fee details after the policy run' }).exactOptional(),
  })
  .meta({ ref: 'PolicyOutcome' })

export type PolicyOutcome = z.infer<typeof PolicyOutcomeSchema>

export const PolicyResultSchema = z
  .strictObject({
    eligibility: z
      .array(PolicyEligibilitySchema)
      .nullable()
      .meta({ description: 'Eligibility details' })
      .exactOptional(),
    outcome: PolicyOutcomeSchema.meta({ description: 'Result of the policy run' }).exactOptional(),
  })
  .meta({ ref: 'PolicyResult' })

export type PolicyResult = z.infer<typeof PolicyResultSchema>

export const CancellationResolutionSchema = z
  .strictObject({
    at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation date and time of the cancellation in ISO 8601 format' })
      .exactOptional(),
    by: z
      .enum(['Agent', 'Restaurant', 'System'])
      .nullable()
      .meta({ description: 'Role of cancellation requester' })
      .exactOptional(),
    feeApplied: z.number().meta({ description: 'Approved amount' }).exactOptional(),
    notes: z.string().nullable().meta({ description: 'Additional notes' }).exactOptional(),
    state: z
      .literal('Approved')
      .nullable()
      .meta({ description: 'State of the cancellation resolution' })
      .exactOptional(),
    userName: z
      .string()
      .nullable()
      .meta({ description: 'User name who created this cancellation' })
      .exactOptional(),
  })
  .meta({ ref: 'CancellationResolution' })

export type CancellationResolution = z.infer<typeof CancellationResolutionSchema>

export const CancellationQueryResponseSchema = z
  .strictObject({
    comments: z.string().nullable().meta({ description: 'Additional comments' }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Cancellation query creation date and time in ISO 8601 format' })
      .exactOptional(),
    orderId: z.string().nullable().meta({ description: 'The id of the order' }).exactOptional(),
    policyResult: PolicyResultSchema.meta({
      description: 'Result of the policy run',
    }).exactOptional(),
    reasonCode: z
      .enum([
        'rest_cancelled_customer_requested',
        'rest_cancelled_customer_absent',
        'rest_cancelled_out_of_stock',
        'rest_cancelled_drivers_unavailable',
        'rest_cancelled_fake_order',
        'rest_cancelled_too_busy',
        'rest_cancelled_other',
      ])
      .nullable()
      .meta({ description: 'Reason for order cancellation' })
      .exactOptional(),
    resolution: CancellationResolutionSchema.meta({
      description: 'Resolution of this cancellation querry',
    }).exactOptional(),
    state: z
      .enum(['New', 'Offered', 'Declined', 'Approved'])
      .nullable()
      .meta({ description: 'Cancellation query outcome' })
      .exactOptional(),
  })
  .meta({ ref: 'CancellationQueryResponse' })

export type CancellationQueryResponse = z.infer<typeof CancellationQueryResponseSchema>

export const CategoriesResponseSchema = z
  .array(
    z.object({
      Description: z.string().meta({ description: 'Category description.' }).exactOptional(),
      Id: z.string().meta({ description: 'Category identifier.' }).exactOptional(),
      Name: z.string().meta({ description: 'Category name.' }).exactOptional(),
    }),
  )
  .meta({ description: 'Categories of products for given restaurant.' })
  .meta({ ref: 'CategoriesResponse' })

export type CategoriesResponse = z.infer<typeof CategoriesResponseSchema>

export const CategoryBaseSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The description of the category.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'A unique identifier at menu level for a given category.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the category.' }).exactOptional(),
  })
  .meta({ examples: [{ description: '', id: '3', name: 'Starters' }] })
  .meta({ ref: 'CategoryBase' })

export type CategoryBase = z.infer<typeof CategoryBaseSchema>

export const CategorySchema = z
  .intersection(
    CategoryBaseSchema,
    z.object({
      itemIds: z
        .array(z.string())
        .meta({
          description:
            'The ids of the menu items that are within the category. Each id must be unique within the category.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    examples: [
      {
        description: '',
        id: '3',
        itemIds: ['65143901', '65143902', '65143903', '65143904', '65143905'],
        name: 'Starters',
      },
    ],
  })
  .meta({ ref: 'Category' })

export type Category = z.infer<typeof CategorySchema>

export const CategoryRequestSchema = z
  .object({
    Id: z.string().meta({ description: 'Id of the Category' }).exactOptional(),
    Name: z.string().meta({ description: 'Name of the Category' }).exactOptional(),
  })
  .meta({ examples: [{ Id: '21', Name: 'Pizzas' }] })
  .meta({ ref: 'CategoryRequest' })

export type CategoryRequest = z.infer<typeof CategoryRequestSchema>

export const CategoryResponseSchema = z
  .object({
    Id: z.string().meta({ description: 'Id of the Category' }).exactOptional(),
    Name: z.string().meta({ description: 'Name of the Category' }).exactOptional(),
  })
  .meta({ examples: [{ Id: '21', Name: 'Pizzas' }] })
  .meta({ ref: 'CategoryResponse' })

export type CategoryResponse = z.infer<typeof CategoryResponseSchema>

export const ChangeRestaurantContactsRequestSchema = z
  .object({
    ownerMobileNumber: z
      .string()
      .meta({ description: 'Restaurant owner mobile phone number in E.164 format.' })
      .exactOptional(),
    restaurantEmailAddress: z
      .string()
      .meta({ description: 'Restaurant email address' })
      .exactOptional(),
    restaurantPhoneNumber: z
      .string()
      .meta({ description: 'Restaurant phone number in E.164 format.' })
      .exactOptional(),
  })
  .meta({
    description: 'Request containing new restaurant and owner contact details',
    examples: [
      {
        ownerMobileNumber: '+14151231234',
        restaurantEmailAddress: 'super-kebab@gmail.com',
        restaurantPhoneNumber: '+14151231234',
      },
    ],
  })
  .meta({ ref: 'ChangeRestaurantContactsRequest' })

export type ChangeRestaurantContactsRequest = z.infer<typeof ChangeRestaurantContactsRequestSchema>

export const ChangeRestaurantLogoRequestSchema = z
  .object({
    fileKey: z
      .string()
      .meta({ description: 'Path to the file that was uploaded to the AWS S3 bucket' })
      .exactOptional(),
  })
  .meta({
    description: 'Request containing path to new logo file that was  uploaded to AWS S3 bucket',
    examples: [{ fileKey: 'ASIASJNB7IVSWQWRLQEQ_logo.jpeg' }],
  })
  .meta({ ref: 'ChangeRestaurantLogoRequest' })

export type ChangeRestaurantLogoRequest = z.infer<typeof ChangeRestaurantLogoRequestSchema>

export const ChangeRestaurantMenuItemsRequestSchema = z
  .object({
    containsAllergensInfomation: z
      .boolean()
      .meta({
        description: 'The value indicating whether request has changes of allergen information',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'The message with the details of what needs to be changed in the menu (item/section/category)',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request containing information about what to change in the restaurant menu (item/section/category)',
    examples: [
      {
        containsAllergensInfomation: true,
        message: 'Change name from "Meat burger" to "Vegan burger"',
      },
    ],
  })
  .meta({ ref: 'ChangeRestaurantMenuItemsRequest' })

export type ChangeRestaurantMenuItemsRequest = z.infer<
  typeof ChangeRestaurantMenuItemsRequestSchema
>

export const ChangeRestaurantMenuPricesRequestSchema = z
  .object({
    fileKeys: z
      .array(
        z
          .string()
          .meta({ description: 'Path to the file that was uploaded to the certain AWS S3 bucket' }),
      )
      .meta({
        description:
          'Array of paths to the updated menu files that Were uploaded to the AWS S3 bucket',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'The message with the details of what prices need to be changed' })
      .exactOptional(),
  })
  .meta({
    description: 'Request containing information about restaurant menu price changes',
    examples: [
      {
        fileKeys: ['3c81dq0k9bhj1bn_menu_1.pdf', '1rhj7qhr6fhjgbm_menu_2.pdf'],
        message: 'Change the price of "Meat burger" from 5$ to 7$',
      },
    ],
  })
  .meta({ ref: 'ChangeRestaurantMenuPricesRequest' })

export type ChangeRestaurantMenuPricesRequest = z.infer<
  typeof ChangeRestaurantMenuPricesRequestSchema
>

export const CommunicationChannelsSchema = z
  .enum(['email', 'sms', 'push'])
  .meta({ ref: 'CommunicationChannels' })

export type CommunicationChannels = z.infer<typeof CommunicationChannelsSchema>

export const ChannelSubscriptionsSchema = z
  .object({
    subscribedChannels: z
      .array(CommunicationChannelsSchema)
      .meta({ description: 'The list of channels that the consumer should only be subscribed to.' })
      .exactOptional(),
  })
  .meta({ ref: 'ChannelSubscriptions' })

export type ChannelSubscriptions = z.infer<typeof ChannelSubscriptionsSchema>

export const ChannelSubscriptionsWithDerivedFieldSchema = z
  .object({
    isDefault: z
      .boolean()
      .meta({
        description:
          'Are these channel subscriptions the default or have they been set elsewhere. This is a read-only derived field.',
      })
      .exactOptional(),
    subscribedChannels: z
      .array(CommunicationChannelsSchema)
      .meta({ description: 'The list of channels that are subscribed' })
      .exactOptional(),
  })
  .meta({ ref: 'ChannelSubscriptionsWithDerivedField' })

export type ChannelSubscriptionsWithDerivedField = z.infer<
  typeof ChannelSubscriptionsWithDerivedFieldSchema
>

export const CheckedInStateSchema = z
  .enum(['CHECKED_IN', 'NOT_CHECKED_IN'])
  .meta({ description: 'The state of a courier on a shift. A courier might be checked in or not.' })
  .meta({ ref: 'CheckedInState' })

export type CheckedInState = z.infer<typeof CheckedInStateSchema>

export const Checkout404ErrorSchema = z
  .object({
    fault: z
      .strictObject({
        errors: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .meta({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                errorCode: z
                  .enum(['TENANT_NOT_SUPPORTED', 'CHECKOUT_NOT_FOUND'])
                  .meta({
                    description:
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                  }),
              })
              .meta({
                description: 'Details about the error that may assist you in resolving the issue.',
              }),
          )
          .meta({ description: 'List of errors that may assist you in resolving the issues.' }),
        faultId: z
          .string()
          .meta({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          }),
        traceId: z
          .string()
          .meta({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
          }),
      })
      .nullable()
      .meta({
        description:
          'A list of values that helps identify this response back to logs, so we can easily find faults.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An HTTP 404 error response' })
  .meta({ ref: 'Checkout404Error' })

export type Checkout404Error = z.infer<typeof Checkout404ErrorSchema>

export const Checkout409ErrorSchema = z
  .object({
    fault: z
      .strictObject({
        errors: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .meta({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                errorCode: z
                  .literal('CHECKOUT_INVALID')
                  .meta({
                    description:
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                  }),
              })
              .meta({
                description: 'Details about the error that may assist you in resolving the issue.',
              }),
          )
          .meta({ description: 'List of errors that may assist you in resolving the issues.' }),
        faultId: z
          .string()
          .meta({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          }),
        traceId: z
          .string()
          .meta({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
          }),
      })
      .nullable()
      .meta({
        description:
          'A list of values that helps identify this response back to logs, so we can easily find faults .',
      })
      .exactOptional(),
  })
  .meta({ description: 'An HTTP 409 error response' })
  .meta({ ref: 'Checkout409Error' })

export type Checkout409Error = z.infer<typeof Checkout409ErrorSchema>

export const CheckoutActionSchema = z
  .object({
    data: z
      .record(z.string(), z.string())
      .meta({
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
    type: z
      .string()
      .meta({
        description:
          'Identifier for the type of action data for the payment method dependant on paymentOptionType.',
      }),
  })
  .meta({
    description:
      'Action data needed to make payment for payment method in use. This data is dependant on the Payment Service Provider and payment method. When used for checkout where fraud-check is required, device-id, payer email and payer identifier should be provided.',
  })
  .meta({ ref: 'CheckoutAction' })

export type CheckoutAction = z.infer<typeof CheckoutActionSchema>

export const CheckoutDefaultErrorSchema = z
  .object({
    fault: z
      .strictObject({
        errors: z
          .array(
            z.strictObject({
              description: z
                .string()
                .meta({
                  description:
                    'Specific details about the error that may assist you in resolving the issue.',
                }),
            }),
          )
          .meta({ description: 'List of errors that may assist you in resolving the issues.' }),
        faultId: z
          .string()
          .meta({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          }),
        traceId: z
          .string()
          .meta({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
          }),
      })
      .nullable()
      .meta({
        description:
          'A list of values that helps identify this response back to logs, so we can easily find faults.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A default HTTP error response' })
  .meta({ ref: 'CheckoutDefaultError' })

export type CheckoutDefaultError = z.infer<typeof CheckoutDefaultErrorSchema>

export const CheckoutGet400ErrorSchema = z
  .object({
    fault: z
      .strictObject({
        errors: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .meta({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                errorCode: z
                  .enum(['TENANT_INVALID', 'CHECKOUT_ID_INVALID'])
                  .meta({
                    description:
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                  }),
              })
              .meta({
                description: 'Details about the error that may assist you in resolving the issue.',
              }),
          )
          .meta({ description: 'List of errors that may assist you in resolving the issues.' }),
        faultId: z
          .string()
          .meta({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          }),
        traceId: z
          .string()
          .meta({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
          }),
      })
      .nullable()
      .meta({
        description:
          'A list of values that helps identify this response back to logs, so we can easily find faults.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An HTTP 400 error response' })
  .meta({ ref: 'CheckoutGet400Error' })

export type CheckoutGet400Error = z.infer<typeof CheckoutGet400ErrorSchema>

export const CheckoutIssueSchema = z
  .object({
    code: z
      .enum([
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
      ])
      .meta({ description: 'The issue code' }),
  })
  .meta({ ref: 'CheckoutIssue' })

export type CheckoutIssue = z.infer<typeof CheckoutIssueSchema>

export const CheckoutGetResponseSchema = z
  .object({
    customer: z
      .object({
        firstName: z
          .string()
          .min(1)
          .max(100)
          .nullable()
          .meta({ description: "Customer's first name. \n\nAlso known as Given Name(s).\n" })
          .exactOptional(),
        lastName: z
          .string()
          .min(0)
          .max(100)
          .nullable()
          .meta({ description: "Customer's last name (Optional).\n\nAlso known as Family Name.\n" })
          .exactOptional(),
        phoneNumber: z
          .string()
          .min(3)
          .max(16)
          .nullable()
          .meta({
            description:
              "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Details of the customer making the purchase.\n\nDetails of the customer will need to be submitted to the service. No default values will be set.\n',
      }),
    fulfilment: z
      .object({
        location: z
          .object({
            address: z
              .object({
                administrativeArea: z
                  .string()
                  .min(1)
                  .max(50)
                  .nullable()
                  .meta({
                    description:
                      'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                  })
                  .exactOptional(),
                lines: z
                  .array(
                    z
                      .string()
                      .min(1)
                      .max(100)
                      .meta({ description: 'Represents part of a street address.' }),
                  )
                  .min(0)
                  .max(4)
                  .meta({ description: 'One or more lines representing the street address.' })
                  .exactOptional(),
                locality: z
                  .string()
                  .min(1)
                  .max(50)
                  .nullable()
                  .meta({
                    description: 'The locality of this address.\n\nAlso known as Town or City.\n',
                  })
                  .exactOptional(),
                postalCode: z
                  .string()
                  .min(1)
                  .max(50)
                  .nullable()
                  .meta({ description: 'Postal code of this address.' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description: 'The postal address where the customer wants to receive the order.',
              })
              .exactOptional(),
            geolocation: z
              .object({
                latitude: z
                  .number()
                  .meta({ description: 'The latitude of the geographical location.' }),
                longitude: z
                  .number()
                  .meta({ description: 'The longitude of the geographical location.' }),
              })
              .nullable()
              .meta({
                description:
                  'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
          })
          .exactOptional(),
        time: z
          .object({
            asap: z
              .boolean()
              .meta({
                description:
                  'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
              }),
            scheduled: z
              .object({
                from: z
                  .string()
                  .meta({
                    description:
                      'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                  }),
                to: z
                  .string()
                  .meta({
                    description:
                      'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'Scheduled time the customer wants the order to be fulfilled.\n\nIf ASAP is selected and fulfillable, this will be set to the next available fulfilment time.\n',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Time the customer wants to receive the order i.e. when order is fulfilled.',
          })
          .exactOptional(),
      })
      .meta({ description: 'How and when the items will be received by the customer.' }),
    isFulfillable: z.boolean().meta({ description: 'Whether the proposed order can be placed.' }),
    issues: z
      .array(
        CheckoutIssueSchema.meta({
          description: 'Represents a single issue associated with the proposed order.',
        }),
      )
      .min(0)
      .max(18)
      .meta({
        description:
          'One or more issues associated the proposed order, that may impact whether it can be placed.',
      }),
    restaurant: z
      .object({
        availabilityId: z
          .string()
          .meta({
            description: 'Unique identifier to identify when item(s) are available for ordering.\n',
            deprecated: true,
          }),
        id: z.string().meta({ description: 'Unique identifier for the restaurant.' }),
      })
      .meta({ description: 'The restaurant selling the items to be purchased.' }),
    serviceType: z
      .enum(['delivery', 'collection'])
      .meta({ description: 'How the order will be dispatched.' }),
  })
  .meta({ description: 'Properties apply to all supported country codes, except where specified.' })
  .meta({ ref: 'CheckoutGetResponse' })

export type CheckoutGetResponse = z.infer<typeof CheckoutGetResponseSchema>

export const CheckoutIssueAdditionalItemsRequiredSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_AdditionalItemsRequired' })

export type CheckoutIssueAdditionalItemsRequired = z.infer<
  typeof CheckoutIssueAdditionalItemsRequiredSchema
>

export const CheckoutIssueAddressLinesRequiredSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_AddressLinesRequired' })

export type CheckoutIssueAddressLinesRequired = z.infer<
  typeof CheckoutIssueAddressLinesRequiredSchema
>

export const CheckoutIssueAdministrativeAreaRequiredSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_AdministrativeAreaRequired' })

export type CheckoutIssueAdministrativeAreaRequired = z.infer<
  typeof CheckoutIssueAdministrativeAreaRequiredSchema
>

export const CheckoutIssueAgeVerificationFailedSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_AgeVerificationFailed' })

export type CheckoutIssueAgeVerificationFailed = z.infer<
  typeof CheckoutIssueAgeVerificationFailedSchema
>

export const CheckoutIssueDateOfBirthRequiredSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_DateOfBirthRequired' })

export type CheckoutIssueDateOfBirthRequired = z.infer<
  typeof CheckoutIssueDateOfBirthRequiredSchema
>

export const CheckoutIssueFirstNameRequiredSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_FirstNameRequired' })

export type CheckoutIssueFirstNameRequired = z.infer<typeof CheckoutIssueFirstNameRequiredSchema>

export const CheckoutIssueFulfilmentTimeRequiredSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_FulfilmentTimeRequired' })

export type CheckoutIssueFulfilmentTimeRequired = z.infer<
  typeof CheckoutIssueFulfilmentTimeRequiredSchema
>

export const CheckoutIssueFulfilmentTimeUnavailableSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_FulfilmentTimeUnavailable' })

export type CheckoutIssueFulfilmentTimeUnavailable = z.infer<
  typeof CheckoutIssueFulfilmentTimeUnavailableSchema
>

export const CheckoutIssueGeolocationRequiredSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_GeolocationRequired' })

export type CheckoutIssueGeolocationRequired = z.infer<
  typeof CheckoutIssueGeolocationRequiredSchema
>

export const CheckoutIssueItemsUnorderableSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_ItemsUnorderable' })

export type CheckoutIssueItemsUnorderable = z.infer<typeof CheckoutIssueItemsUnorderableSchema>

export const CheckoutIssueLocalityRequiredSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_LocalityRequired' })

export type CheckoutIssueLocalityRequired = z.infer<typeof CheckoutIssueLocalityRequiredSchema>

export const CheckoutIssueLocationUndeliverableSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_LocationUndeliverable' })

export type CheckoutIssueLocationUndeliverable = z.infer<
  typeof CheckoutIssueLocationUndeliverableSchema
>

export const CheckoutIssueMinimumOrderValueNotMetSchema = z
  .intersection(
    CheckoutIssueSchema,
    z.strictObject({
      additionalSpendRequired: z
        .number()
        .meta({
          description:
            'The amount the customer needs to spend to meet minimum order value. This is in the smallest unit of local currency e.g. pence.',
        }),
      currency: z
        .string()
        .meta({
          description:
            'The currency in which the value amounts are returned represented in ISO 4217 format.',
        }),
      minimumOrderValue: z
        .number()
        .meta({
          description:
            'The minimum order value required to complete an order. This is in the smallest unit of local currency e.g. pence.',
        }),
    }),
  )
  .meta({ ref: 'CheckoutIssue_MinimumOrderValueNotMet' })

export type CheckoutIssueMinimumOrderValueNotMet = z.infer<
  typeof CheckoutIssueMinimumOrderValueNotMetSchema
>

export const CheckoutIssuePhoneNumberRequiredSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_PhoneNumberRequired' })

export type CheckoutIssuePhoneNumberRequired = z.infer<
  typeof CheckoutIssuePhoneNumberRequiredSchema
>

export const CheckoutIssuePostalCodeRequiredSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_PostalCodeRequired' })

export type CheckoutIssuePostalCodeRequired = z.infer<typeof CheckoutIssuePostalCodeRequiredSchema>

export const CheckoutIssueRestaurantNotTakingOrdersSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_RestaurantNotTakingOrders' })

export type CheckoutIssueRestaurantNotTakingOrders = z.infer<
  typeof CheckoutIssueRestaurantNotTakingOrdersSchema
>

export const CheckoutIssueServiceTypeUnavailableSchema = z
  .intersection(CheckoutIssueSchema, z.strictObject({}))
  .meta({ ref: 'CheckoutIssue_ServiceTypeUnavailable' })

export type CheckoutIssueServiceTypeUnavailable = z.infer<
  typeof CheckoutIssueServiceTypeUnavailableSchema
>

export const CheckoutRequestSchema = z
  .object({
    action: CheckoutActionSchema.meta({
      description:
        'Action data needed to make payment for payment method in use. This data is dependant on the Payment Service Provider and payment method. When used for checkout where fraud-check is required, device-id, payer email and payer identifier should be provided.',
    }).exactOptional(),
    paymentOptionId: z
      .string()
      .meta({
        description:
          'Token to use for saved card payment. Tokens retrieved from order payment options or basket payment options calls on Public API.',
      })
      .exactOptional(),
    paymentOptionType: z
      .enum([
        'AccountCredit',
        'AndroidPay',
        'ApplePay',
        'Card',
        'Cash',
        'GooglePay',
        'PayPal',
        'SavedCard',
        'VCO',
      ])
      .meta({ description: 'Identifier used to determine method of payment.' }),
    voucherCode: z
      .string()
      .meta({ description: 'Voucher code to apply to order.' })
      .exactOptional(),
  })
  .meta({ description: 'Details needed to make a payment.' })
  .meta({ ref: 'CheckoutRequest' })

export type CheckoutRequest = z.infer<typeof CheckoutRequestSchema>

export const CheckoutResponseSchema = z
  .object({
    orderId: z.string().meta({ description: 'The Id of the order.' }).exactOptional(),
    result: z
      .enum(['20000', '40000', '50000'])
      .meta({
        description:
          'The result of payment attempt. 2xxxx = successful payment. 4xxxxx = validation error, 5xxxx = server error',
      })
      .exactOptional(),
    tenant: z
      .string()
      .meta({ description: 'The tenant associated with the consumer.' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC timestamp of the date and time that the response was generated at.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The result of a payment attempt.' })
  .meta({ ref: 'CheckoutResponse' })

export type CheckoutResponse = z.infer<typeof CheckoutResponseSchema>

export const CheckoutUpdate400ErrorSchema = z
  .object({
    fault: z
      .strictObject({
        errors: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .meta({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                errorCode: z
                  .enum([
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
                  ])
                  .meta({
                    description:
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                  }),
              })
              .meta({
                description: 'Details about the error that may assist you in resolving the issue.',
              }),
          )
          .meta({ description: 'List of errors that may assist you in resolving the issues.' }),
        faultId: z
          .string()
          .meta({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          }),
        traceId: z
          .string()
          .meta({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
          }),
      })
      .nullable()
      .meta({
        description:
          'A list of values that helps identify this response back to logs, so we can easily find faults.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An HTTP 400 error response' })
  .meta({ ref: 'CheckoutUpdate400Error' })

export type CheckoutUpdate400Error = z.infer<typeof CheckoutUpdate400ErrorSchema>

export const CheckoutUpdateRequestSchema = z
  .object({
    customer: z
      .object({
        dateOfBirth: z
          .string()
          .nullable()
          .meta({
            description:
              "Customer's date of birth represented in ISO 8601 format. If a time is submitted, it will be ignored.\n\nRequired in Australia (AU) and New Zealand (NZ) only for fulfilling an order that contain items being purchased that require age verification.\n",
          })
          .exactOptional(),
        firstName: z
          .string()
          .min(1)
          .max(100)
          .nullable()
          .meta({ description: "Customer's first name. \n\nAlso known as Given Name(s).\n" })
          .exactOptional(),
        lastName: z
          .string()
          .min(0)
          .max(100)
          .nullable()
          .meta({
            description: "Customer's last name (Optional). \n\nAlso known as Family Name.\n",
          })
          .exactOptional(),
        phoneNumber: z
          .string()
          .min(3)
          .max(16)
          .nullable()
          .meta({
            description:
              "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Details of the customer making the purchase.' })
      .exactOptional(),
    fulfilment: z
      .object({
        location: z
          .object({
            address: z
              .object({
                administrativeArea: z
                  .string()
                  .min(1)
                  .max(50)
                  .nullable()
                  .meta({
                    description:
                      'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                  })
                  .exactOptional(),
                lines: z
                  .array(
                    z
                      .string()
                      .min(1)
                      .max(100)
                      .meta({ description: 'Represents part of a street address.' }),
                  )
                  .min(1)
                  .max(4)
                  .nullable()
                  .meta({ description: 'One or more lines representing the street address.' })
                  .exactOptional(),
                locality: z
                  .string()
                  .min(1)
                  .max(50)
                  .nullable()
                  .meta({
                    description: 'The locality of this address.\n\nAlso known as Town or City.\n',
                  })
                  .exactOptional(),
                postalCode: z
                  .string()
                  .min(1)
                  .max(50)
                  .nullable()
                  .meta({ description: 'Postal code of this address.' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description: 'The postal address where the customer wants to receive the order.',
              })
              .exactOptional(),
            geolocation: z
              .object({
                latitude: z
                  .number()
                  .meta({ description: 'The latitude of the geographical location.' }),
                longitude: z
                  .number()
                  .meta({ description: 'The longitude of the geographical location.' }),
              })
              .nullable()
              .meta({
                description:
                  'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
          })
          .exactOptional(),
        time: z
          .object({
            asap: z
              .boolean()
              .meta({
                description:
                  'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
              })
              .exactOptional(),
            scheduled: z
              .object({
                from: z
                  .string()
                  .meta({
                    description:
                      'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                  }),
                to: z
                  .string()
                  .meta({
                    description:
                      'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'Scheduled time the customer wants the order to be fulfilled.\n\nThe scheduled time will be ignored if ASAP is selected.\n',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Time the customer wants to receive the order i.e. when order is fulfilled.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'How and when the items will be received by the customer.' })
      .exactOptional(),
    notes: z
      .array(
        z
          .object({
            note: z.string().min(0).max(250).meta({ description: 'The contents of the note.' }),
            type: z.literal('delivery').meta({ description: 'The type of note.' }),
          })
          .meta({ description: 'Instructions about the order that the customer wants to submit.' }),
      )
      .min(0)
      .max(1)
      .nullable()
      .meta({ description: 'Instructions about the order that the customer wants to submit.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Properties apply to all supported country codes, except where specified.\n\nWe do not support a PATCH request on the root path and a 400 status code will be returned.\n',
  })
  .meta({ ref: 'CheckoutUpdateRequest' })

export type CheckoutUpdateRequest = z.infer<typeof CheckoutUpdateRequestSchema>

export const CheckoutUpdateResponseSchema = z
  .object({
    isFulfillable: z.boolean().meta({ description: 'Whether the proposed order can be placed.' }),
    issues: z
      .array(
        CheckoutIssueSchema.meta({
          description: 'Represents a single issue associated with the proposed order.',
        }),
      )
      .min(0)
      .max(18)
      .meta({
        description:
          'One or more issues associated the proposed order, that may impact whether it can be placed.',
      }),
  })
  .meta({ ref: 'CheckoutUpdateResponse' })

export type CheckoutUpdateResponse = z.infer<typeof CheckoutUpdateResponseSchema>

export const ClaimResolutionSchema = z
  .object({
    decision: z
      .enum(['Accepted', 'PartiallyAccepted', 'Rejected'])
      .meta({
        description:
          'Indicates whether the claim is accepted, partially accepted or rejected - claim is partially accepted if at least one of the claimed items is accepted',
      })
      .exactOptional(),
    resolvedChannel: z
      .string()
      .meta({ description: 'Channel which was used to resolved the claim' })
      .exactOptional(),
    resolvedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when decision on the claim was submitted' })
      .exactOptional(),
    totalClaimedAccepted: z
      .number()
      .meta({
        description:
          'Total claimed money accepted by the restaurant in smallest unit of relevant currency',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description: 'Representation of the decision made about a claim',
    examples: [
      {
        decision: 'Accepted',
        resolvedChannel: 'PartnerCentre',
        resolvedDate: '2020-05-28T06:40:48.1053368+00:00',
        totalClaimedAccepted: 1900,
      },
    ],
  })
  .meta({ ref: 'ClaimResolution' })

export type ClaimResolution = z.infer<typeof ClaimResolutionSchema>

export const ItemSchema = z
  .object({
    additionalContext: z
      .string()
      .nullable()
      .meta({ description: 'Comment giving additional context' })
      .exactOptional(),
    decision: z
      .enum(['NotDecided', 'Accepted', 'Rejected'])
      .meta({
        description:
          'Indicates whether decision on the claimed item was made and what was that decision',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Item identifier' }).exactOptional(),
    name: z.string().meta({ description: 'Item name' }).exactOptional(),
    quantity: z.number().meta({ description: 'Quantity of items' }).exactOptional(),
    totalClaimed: z
      .number()
      .meta({ description: 'Total claimed money in smallest unit of relevant currency' })
      .exactOptional(),
    unitPrice: z
      .number()
      .meta({ description: 'Price of a single unit in smallest unit of relevant currency' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const ItemDecisionSchema = z
  .object({
    decision: z
      .enum(['Accepted', 'Rejected'])
      .meta({ description: 'Decision made about the item' })
      .exactOptional(),
    id: z.string().meta({ description: 'Item identifier' }).exactOptional(),
  })
  .meta({
    description: 'Decision on the item',
    examples: [
      {
        decision: 'Accepted',
        id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
      },
    ],
  })
  .meta({ ref: 'ItemDecision' })

export type ItemDecision = z.infer<typeof ItemDecisionSchema>

export const JustificationSchema = z
  .object({
    comments: z
      .string()
      .nullable()
      .meta({
        description:
          'Comment from the restaurant owner in case they rejected at least one of the items and want to type their own rejection reason',
      })
      .exactOptional(),
    reason: z
      .enum([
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
      ])
      .meta({ description: 'One of the predefined reasons' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description: 'The reason of the claim rejection and optional comments from the restaurant',
    examples: [{ comments: 'The food was packed properly', reason: 'Other' }],
  })
  .meta({ ref: 'Justification' })

export type Justification = z.infer<typeof JustificationSchema>

export const OrderClaimRestaurantResponseSchema = z
  .object({
    decision: z
      .enum(['Accepted', 'Rejected', 'PartiallyAccepted'])
      .meta({ description: 'Decision on the claim' })
      .exactOptional(),
    items: z
      .array(ItemDecisionSchema)
      .nullable()
      .meta({ description: 'Decisions on the items of a claim' })
      .exactOptional(),
    justification: JustificationSchema.meta({
      description: 'Reasons why of the decision for the claim',
    }).exactOptional(),
  })
  .nullable()
  .meta({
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
  })
  .meta({ ref: 'OrderClaimRestaurantResponse' })

export type OrderClaimRestaurantResponse = z.infer<typeof OrderClaimRestaurantResponseSchema>

export const OrderClaimSchema = z
  .object({
    affectedItems: z
      .array(ItemSchema)
      .nullable()
      .meta({ description: 'Information about the claimed items' })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Name of currency in ISO 4217 format' })
      .exactOptional(),
    expirationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date when the claim will be accepted automatically in case the owner of the restaurant ignores it',
      })
      .exactOptional(),
    friendlyOrderReference: z
      .string()
      .meta({ description: 'Just Eat friendly order reference' })
      .exactOptional(),
    id: z.string().meta({ description: 'Claim identifier' }).exactOptional(),
    issueType: z
      .enum(['Missing', 'Damaged', 'Cold', 'LateOrder', 'FoodNotArrived'])
      .meta({ description: 'Type of claim' })
      .exactOptional(),
    orderId: z.string().meta({ description: 'Just Eat order identifier' }).exactOptional(),
    resolution: ClaimResolutionSchema.meta({
      description: 'Representation of the claim resolution',
    }).exactOptional(),
    restaurantResponse: OrderClaimRestaurantResponseSchema.meta({
      description: 'Restaurant response on the claim',
    }).exactOptional(),
    state: z
      .enum(['Open', 'Closed'])
      .meta({ description: 'Indicates whether a decision about the claim was made' })
      .exactOptional(),
    submittedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when the claim was submitted' })
      .exactOptional(),
    totalClaimed: z
      .number()
      .meta({ description: 'Total claimed money in smallest unit of relevant currency' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'OrderClaim' })

export type OrderClaim = z.infer<typeof OrderClaimSchema>

export const ClaimResponseSchema = OrderClaimSchema.meta({
  description: 'Response containing a single claim',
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
}).meta({ ref: 'ClaimResponse' })

export type ClaimResponse = z.infer<typeof ClaimResponseSchema>

export const ClaimsResponseSchema = z
  .object({
    claims: z.array(OrderClaimSchema).meta({ description: 'Array with claims' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ClaimsResponse' })

export type ClaimsResponse = z.infer<typeof ClaimsResponseSchema>

export const ClientOrderStateSchema = z
  .enum([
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
  .meta({ description: 'The state of the client order' })
  .meta({ ref: 'ClientOrderState' })

export type ClientOrderState = z.infer<typeof ClientOrderStateSchema>

export const CodeTypeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: '' })
  .meta({ ref: 'CodeType' })

export type CodeType = z.infer<typeof CodeTypeSchema>

export const CollectionActionTypeSchema = z
  .enum(['REPLACE', 'APPEND', 'PREPEND', 'REMOVE'])
  .meta({ ref: 'CollectionActionType' })

export type CollectionActionType = z.infer<typeof CollectionActionTypeSchema>

export const CommunicationPreferencesSchema = z
  .object({
    marketing: ChannelSubscriptionsWithDerivedFieldSchema.meta({
      description: 'The marketing communication preferences.',
    }).exactOptional(),
  })
  .meta({ ref: 'CommunicationPreferences' })

export type CommunicationPreferences = z.infer<typeof CommunicationPreferencesSchema>

export const CommunicationTypesSchema = z.literal('marketing').meta({ ref: 'CommunicationTypes' })

export type CommunicationTypes = z.infer<typeof CommunicationTypesSchema>

export const CompensationReasonCodeSchema = z
  .enum(['Unknown', 'NotSet', 'BeingPrepared', 'OnItsWay', 'Delivered'])
  .meta({ description: 'Compensation reason code' })
  .meta({ ref: 'CompensationReasonCode' })

export type CompensationReasonCode = z.infer<typeof CompensationReasonCodeSchema>

export const CompensationReasonSchema = z
  .strictObject({
    code: CompensationReasonCodeSchema.meta({
      description: 'Compensation reason code',
    }).exactOptional(),
    comments: z.string().nullable().meta({ description: 'Additional comments' }).exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Additional description' })
      .exactOptional(),
  })
  .meta({ ref: 'CompensationReason' })

export type CompensationReason = z.infer<typeof CompensationReasonSchema>

export const MarketingErrorSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description:
          'Specific details about the error that may assist the you in resolving the issue',
      })
      .exactOptional(),
    errorCode: z
      .string()
      .meta({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      })
      .exactOptional(),
  })
  .meta({ ref: 'MarketingError' })

export type MarketingError = z.infer<typeof MarketingErrorSchema>

export const MarketingErrorResponseSchema = z
  .strictObject({
    errors: z
      .array(MarketingErrorSchema)
      .nullable()
      .meta({ description: 'Underlying errors associated with the error' })
      .exactOptional(),
    faultId: z
      .string()
      .meta({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Specific details about the error that may assist the you in resolving the issue',
      })
      .exactOptional(),
  })
  .meta({ ref: 'MarketingErrorResponse' })

export type MarketingErrorResponse = z.infer<typeof MarketingErrorResponseSchema>

export const ConflictMarketingResponseSchema = MarketingErrorResponseSchema.meta({
  description: '409 Conflict Returned',
  examples: [
    {
      faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
      message: 'A marketing campaign already exists with this configuration',
    },
  ],
}).meta({ ref: 'ConflictMarketingResponse' })

export type ConflictMarketingResponse = z.infer<typeof ConflictMarketingResponseSchema>

export const ConnectTokenRequestSchema = z
  .object({
    acr_values: z
      .string()
      .meta({
        description:
          'Allows passing in additional authentication related information for the `password` grant type - the following  are special proprietary `acr_values`:\n- `idp:name_of_idp` bypasses the login/home realm screen and forwards the user directly to the selected identity provider (if allowed per client configuration)\n- `tenant:name_of_tenant` can be used to pass a tenant name to the token endpoint',
      })
      .exactOptional(),
    client_id: z.string().meta({ description: 'client identifier' }),
    client_secret: z
      .string()
      .meta({
        description:
          'The client secret - either in the post body, or as a basic authentication header.',
      })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description: 'The authorization code (required for `authorization_code` grant type)',
      })
      .exactOptional(),
    code_verifier: z.string().meta({ description: 'PKCE proof key' }).exactOptional(),
    device_code: z
      .string()
      .meta({
        description:
          'The device code (required for `urn:ietf:params:oauth:grant-type:device_code` grant type)',
      })
      .exactOptional(),
    grant_type: z
      .enum([
        'authorization_code',
        'client_credentials',
        'password',
        'refresh_token',
        'urn:ietf:params:oauth:grant-type:device_code',
      ])
      .meta({
        description:
          'The grant type which determines the type of flow. A custom value is also allowed.',
      }),
    password: z
      .string()
      .meta({ description: 'Resource owner password (required for `password` grant type)' })
      .exactOptional(),
    redirect_uri: z
      .string()
      .meta({ description: 'Required for the `authorization_code` grant type' })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({ description: 'The refresh token (required for `refresh_token` grant type)' })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          'One or more registered scopes. If not specified, a token for all explicitly  allowed scopes will be issued.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Resource owner username (required for `password` grant type)' })
      .exactOptional(),
  })
  .meta({ ref: 'ConnectTokenRequest' })

export type ConnectTokenRequest = z.infer<typeof ConnectTokenRequestSchema>

export const ConnectTokenResponseSchema = z
  .object({
    access_token: z
      .string()
      .meta({
        description:
          'The access token. This is a JSON web token (JWT) encoded as Base64 URL-encoding. This is returned if the `response_type` included `token`.',
      })
      .exactOptional(),
    expires_in: z
      .int()
      .meta({ description: 'The number of seconds until the access token expires.' })
      .exactOptional(),
    id_token: z
      .string()
      .meta({
        description:
          'An ID token. This is a JSON web token (JWT) encoded as Base64 URL-encoding. \nThis is returned if the `response_type` included `id_token`.',
      })
      .exactOptional(),
    scope: z.string().meta({ description: 'The original scopes you provided.' }).exactOptional(),
    token_type: z
      .string()
      .meta({
        description:
          'This is always `bearer`, and is returned only  when `token` is specified as a `response_type`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ConnectTokenResponse' })

export type ConnectTokenResponse = z.infer<typeof ConnectTokenResponseSchema>

export const ConsumerMarketingPreferenceSchema = z
  .array(
    z.object({
      channelName: z
        .enum(['Email', 'Push', 'Sms'])
        .meta({ description: 'The channel name.' })
        .exactOptional(),
      dateUpdated: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date of the marketing preference change' })
        .exactOptional(),
      isSubscribed: z
        .boolean()
        .meta({ description: 'Should the channel be subscribed to?' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'consumerMarketingPreference' })

export type ConsumerMarketingPreference = z.infer<typeof ConsumerMarketingPreferenceSchema>

export const ConsumerCreateSchema = z
  .object({
    emailAddress: z.email().max(160).meta({ description: "The consumer's email address" }),
    firstName: z.string().max(160).meta({ description: "The consumer's first name" }),
    lastName: z.string().max(160).meta({ description: "The consumer's last name" }),
    marketingPreferences: ConsumerMarketingPreferenceSchema.meta({
      description: 'The selected marketing preferences for the consumer',
    }).exactOptional(),
    password: z
      .string()
      .min(4)
      .max(160)
      .meta({ description: "The consumer's password" })
      .exactOptional(),
    registrationSource: z
      .enum(['Native', 'Guest'])
      .default('Native')
      .meta({
        description:
          'The registration source of the consumer. Australia and New Zealand only support Guest',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        emailAddress: 'consumer@just-eat.com',
        firstName: 'Bob',
        lastName: 'Smith',
        password: 'Pa55word',
        registrationSource: 'Native',
      },
    ],
  })
  .meta({ ref: 'ConsumerCreate' })

export type ConsumerCreate = z.infer<typeof ConsumerCreateSchema>

export const ConsumerCreateResponseSchema = z
  .object({
    token: z.string().meta({ description: 'The One Time Access Code (OTAC)' }),
    type: z
      .literal('otac')
      .meta({
        description:
          'The type of token. At the moment, this will only ever be a One Time Access Code (OTAC)\n',
      }),
  })
  .meta({ examples: [{ token: 'SKgaDl0wZxnwjNgLxBnU646PDTquWLHOyPuyzidIZIg=', type: 'otac' }] })
  .meta({ ref: 'ConsumerCreateResponse' })

export type ConsumerCreateResponse = z.infer<typeof ConsumerCreateResponseSchema>

export const ConsumerErrorResponseSchema = z
  .object({ code: z.int32().exactOptional(), codeText: z.string().exactOptional() })
  .meta({ ref: 'ConsumerErrorResponse' })

export type ConsumerErrorResponse = z.infer<typeof ConsumerErrorResponseSchema>

export const ConsumerSegmentSchema = z
  .enum(['All', 'NewToRestaurant'])
  .meta({ ref: 'ConsumerSegment' })

export type ConsumerSegment = z.infer<typeof ConsumerSegmentSchema>

export const ConsumerOfferTypeSchema = z
  .enum(['Percent', 'FreeItem', 'Bogof', 'StampCard'])
  .meta({ ref: 'ConsumerOfferType' })

export type ConsumerOfferType = z.infer<typeof ConsumerOfferTypeSchema>

export const ConsumerOffersPrioritySchema = z
  .strictObject({
    type: z
      .enum(['Exclusive', 'Stackable', 'Universal'])
      .meta({
        description:
          'All offers are evaluated based on type and priority value in descending order.\nUniversal offers are always executed. Exclusive offers are evaluated after Universal offers, the first Exclusive offer triggered will return effects\nIf an Exclusive offer is triggered, the Stackable offers will be skipped.',
      }),
    value: z
      .number()
      .meta({
        description:
          'The offers are evaluated based on priority in descending order. The first triggered will return effects',
      }),
  })
  .meta({ examples: [{ type: 'Stackable', value: 1 }] })
  .meta({ ref: 'ConsumerOffersPriority' })

export type ConsumerOffersPriority = z.infer<typeof ConsumerOffersPrioritySchema>

export const ConsumerOffersProductCategorySchema = z
  .strictObject({
    categoryId: z.string().meta({ description: 'The unique identifier of the product category.' }),
    categoryName: z
      .string()
      .meta({ description: 'The name of the product category.' })
      .exactOptional(),
    preferableModifierIds: z
      .array(z.string())
      .nullable()
      .meta({ description: 'The collection of preselected modifiers for the items in category.' })
      .exactOptional(),
  })
  .meta({ examples: [{ categoryId: 'Pizza1234', categoryName: 'Pizza' }] })
  .meta({ ref: 'ConsumerOffersProductCategory' })

export type ConsumerOffersProductCategory = z.infer<typeof ConsumerOffersProductCategorySchema>

export const ConsumerOffersProductSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The unique identifier of the product.' }),
    preferableModifierIds: z
      .array(z.string())
      .nullable()
      .meta({ description: 'The collection of preselected modifiers for the item.' })
      .exactOptional(),
    showModifiersSelectionDialog: z
      .boolean()
      .meta({
        description: 'Determinate if modifiers selection dialogue will be shown to customer.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ id: '6 Chicken Nuggets', preferableModifierIds: ['ketchupModifierId'] }] })
  .meta({ ref: 'ConsumerOffersProduct' })

export type ConsumerOffersProduct = z.infer<typeof ConsumerOffersProductSchema>

export const ConsumerOfferQualifyingConditionsSchema = z
  .strictObject({
    minimumOrderValue: z
      .number()
      .nullable()
      .meta({
        description:
          'The minimum order value required to be eligible for the Offer in smallest unit of relevant currency.',
      })
      .exactOptional(),
    qualifyingProductCategories: z
      .array(ConsumerOffersProductCategorySchema)
      .min(1)
      .nullable()
      .meta({
        description:
          'One of the products from category needed to be included in the basket to make offer applicable',
      })
      .exactOptional(),
    qualifyingProducts: z
      .array(ConsumerOffersProductSchema)
      .min(1)
      .nullable()
      .meta({
        description:
          'One of those products needed to be included in the basket to make offer applicable',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        minimumOrderValue: 1000,
        qualifyingProductCategories: [{ categoryId: 'Sides111' }],
        qualifyingProducts: [{ id: 'FrenchFriesBig1' }],
      },
    ],
  })
  .meta({ ref: 'ConsumerOfferQualifyingConditions' })

export type ConsumerOfferQualifyingConditions = z.infer<
  typeof ConsumerOfferQualifyingConditionsSchema
>

export const ConsumerOfferSchema = z
  .strictObject({
    campaignId: z
      .string()
      .nullable()
      .meta({ description: 'The unique identifier of the offer campaign.' })
      .exactOptional(),
    consumerSegment: ConsumerSegmentSchema.meta({
      description: 'Consumer Segment to which offer applies',
    }),
    offerId: z.string().meta({ description: 'The unique identifier of the offer.' }),
    offerType: ConsumerOfferTypeSchema.meta({ description: 'The type of the offer.' }),
    priority: ConsumerOffersPrioritySchema.meta({
      description:
        'The offers priority dictates the order and combination approach when multiple offers are executed together.',
    }),
    qualifyingConditions: ConsumerOfferQualifyingConditionsSchema.nullable()
      .meta({ description: 'Conditions that must be met in order to get the offer.' })
      .exactOptional(),
    restaurantId: z
      .string()
      .meta({ description: 'The unique identifier of the restaurant providing the offers.' }),
  })
  .meta({ ref: 'ConsumerOffer' })

export type ConsumerOffer = z.infer<typeof ConsumerOfferSchema>

export const ConsumerOfferNotificationSchema = z
  .object({
    campaignId: z
      .string()
      .nullable()
      .meta({ description: 'The unique identifier of the offer campaign.' })
      .exactOptional(),
    consumerSegment: ConsumerSegmentSchema.meta({
      description: 'Consumer Segment to which offer applies',
    }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the offer.' })
      .exactOptional(),
    offerId: z.string().meta({ description: 'The unique identifier of the offer.' }),
    offerType: ConsumerOfferTypeSchema.meta({ description: 'The type of the offer.' }),
    restaurantId: z
      .string()
      .meta({ description: 'The unique identifier of the restaurant providing the offers.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'ConsumerOfferNotification' })

export type ConsumerOfferNotification = z.infer<typeof ConsumerOfferNotificationSchema>

export const ConsumerOfferPromptSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of offer to show in prompt for customer' })
      .exactOptional(),
    header: z
      .string()
      .nullable()
      .meta({ description: 'The header to show in prompt for customer' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title to show in prompt for customer' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        description: 'We�ll apply the discount at checkout',
        header: 'Free item',
        title: 'Nice! You get this free with your order',
      },
    ],
  })
  .meta({ ref: 'ConsumerOfferPrompt' })

export type ConsumerOfferPrompt = z.infer<typeof ConsumerOfferPromptSchema>

export const ConsumerOfferStampCardDiscountSchema = z
  .strictObject({
    discountCode: z
      .string()
      .meta({
        description: 'The unique code of the discount, acts as a lock object at payment stage',
      }),
    discountValue: z
      .number()
      .meta({ description: 'The discount value in smallest unit of relevant currency.' }),
  })
  .meta({ ref: 'ConsumerOfferStampCardDiscount' })

export type ConsumerOfferStampCardDiscount = z.infer<typeof ConsumerOfferStampCardDiscountSchema>

export const ConsumerOfferBogofSchema = z
  .intersection(
    ConsumerOfferSchema,
    z.strictObject({
      productCategories: z
        .array(ConsumerOffersProductCategorySchema)
        .min(1)
        .nullable()
        .meta({
          description:
            'One of the products from category needed to be included in the basket to make offer applicable.\nThe second occurrence of such product gets 100% discount',
        })
        .exactOptional(),
      products: z
        .array(ConsumerOffersProductSchema)
        .min(1)
        .meta({
          description:
            'One of those products needed to be included in the basket to make offer applicable.\nThe second occurrence of such product gets 100% discount',
        }),
      prompt: ConsumerOfferPromptSchema.meta({ description: 'A prompt displayed to consumer' }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'ConsumerOffer_Bogof' })

export type ConsumerOfferBogof = z.infer<typeof ConsumerOfferBogofSchema>

export const ConsumerOfferFreeItemSchema = z
  .intersection(
    ConsumerOfferSchema,
    z.strictObject({
      freeProduct: ConsumerOffersProductSchema.meta({
        description:
          'The product that gets 100% discount applied [Deprecated - use freeProducts instead]',
        deprecated: true,
      }),
      freeProducts: z
        .array(ConsumerOffersProductSchema)
        .min(1)
        .meta({ description: 'One or more of those products gets 100% discount applied' })
        .exactOptional(),
      maximumRedemptions: z
        .number()
        .min(1)
        .meta({ description: 'The maximum number of discounted items for this offer' })
        .exactOptional(),
      prompt: ConsumerOfferPromptSchema.meta({ description: 'A prompt displayed to consumer' }),
      qualifyingProducts: z
        .array(ConsumerOffersProductSchema)
        .min(1)
        .meta({
          description:
            'One of those products needed to be included in the collection of products to make offer applicable [Deprecated - use `qualifyingConditions` instead]',
          deprecated: true,
        }),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'ConsumerOffer_FreeItem' })

export type ConsumerOfferFreeItem = z.infer<typeof ConsumerOfferFreeItemSchema>

export const ConsumerOfferPercentSchema = z
  .intersection(
    ConsumerOfferSchema,
    z.strictObject({
      amount: z.number().meta({ description: 'The percentage value discount' }),
      qualifyingValue: z
        .number()
        .nullable()
        .meta({
          description:
            'The minimum order value required to be eligible for the Offer in smallest unit of relevant currency. [Deprecated - use `qualifyingConditions` instead]',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ examples: [{ amount: 10, qualifyingConditions: { minimumOrderValue: 1500 } }] })
  .meta({ ref: 'ConsumerOffer_Percent' })

export type ConsumerOfferPercent = z.infer<typeof ConsumerOfferPercentSchema>

export const ConsumerOfferStampCardSchema = z
  .intersection(
    ConsumerOfferSchema,
    z.strictObject({
      discounts: z
        .array(ConsumerOfferStampCardDiscountSchema)
        .meta({ description: 'The list of completed stamp card discounts' }),
    }),
  )
  .meta({ ref: 'ConsumerOffer_StampCard' })

export type ConsumerOfferStampCard = z.infer<typeof ConsumerOfferStampCardSchema>

export const ConsumerOffersBasketItemSchema = z
  .strictObject({
    productId: z
      .string()
      .nullable()
      .meta({ description: 'The `ProductId` of basket item.' })
      .exactOptional(),
    quantity: z
      .int32()
      .nullable()
      .meta({ description: 'The quantity of basket item.' })
      .exactOptional(),
  })
  .meta({ examples: [{ productId: 'BRGR123', quantity: 1 }] })
  .meta({ ref: 'ConsumerOffersBasketItem' })

export type ConsumerOffersBasketItem = z.infer<typeof ConsumerOffersBasketItemSchema>

export const ConsumerOffersBasketSchema = z
  .strictObject({
    basketItems: z
      .array(ConsumerOffersBasketItemSchema)
      .nullable()
      .meta({ description: 'The collection of the basket items.' })
      .exactOptional(),
  })
  .meta({ ref: 'ConsumerOffersBasket' })

export type ConsumerOffersBasket = z.infer<typeof ConsumerOffersBasketSchema>

export const ConsumerOffersNotificationsRequestSchema = z
  .strictObject({
    applicableDateTimeUtc: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "Overrides the current time for determining whether offers are active.\nEnables offers to be returned that have become\ninactive after the order was added to a consumer's basket.",
        examples: ['2021-01-20T19:35:13.643Z'],
      })
      .exactOptional(),
    restaurantIds: z
      .array(z.string())
      .min(11)
      .max(150)
      .meta({
        description:
          'The identifiers of the restaurants. Allows offers to be returned for many restaurants.',
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'ConsumerOffersNotificationsRequest' })

export type ConsumerOffersNotificationsRequest = z.infer<
  typeof ConsumerOffersNotificationsRequestSchema
>

export const ConsumerOffersNotificationsResponseSchema = z
  .object({
    offerNotifications: z
      .array(ConsumerOfferNotificationSchema)
      .meta({
        description:
          'Provide consumer offer notifications for given restaurants, containing offer description but not exact details like discount etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Holder of Consumer Offer Notifications' })
  .meta({ ref: 'ConsumerOffersNotificationsResponse' })

export type ConsumerOffersNotificationsResponse = z.infer<
  typeof ConsumerOffersNotificationsResponseSchema
>

export const ConsumerOffersRequestSchema = z
  .strictObject({
    applicableDateTimeUtc: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Overrides the current time for determining whether offers are active.\nEnables offers to be returned that for the time in future (e.g. Pre-order)',
        examples: ['2021-01-20T19:35:13.643Z'],
      })
      .exactOptional(),
    consumerId: z.string().nullable().meta({ description: 'Global Consumer Id' }).exactOptional(),
    consumerOffersBasket: ConsumerOffersBasketSchema.meta({
      description: 'The consumer basket content',
    }),
    restaurantId: z.string().min(1).meta({ description: 'The identifier of the restaurant.' }),
  })
  .meta({
    examples: [
      {
        applicableDateTimeUtc: '2020-04-20T16:20:00.000Z',
        consumerOffersBasket: { basketItems: [{ productId: 'BRGR123', quantity: 1 }] },
        restaurantId: 'asd12345',
      },
    ],
  })
  .meta({ ref: 'ConsumerOffersRequest' })

export type ConsumerOffersRequest = z.infer<typeof ConsumerOffersRequestSchema>

export const ConsumerOffersResponseSchema = z
  .object({
    offers: z
      .array(
        z.xor([
          z.intersection(
            ConsumerOfferFreeItemSchema,
            z.object({ offerType: z.literal('FreeItem') }),
          ),
          z.intersection(ConsumerOfferPercentSchema, z.object({ offerType: z.literal('Percent') })),
          z.intersection(
            ConsumerOfferStampCardSchema,
            z.object({ offerType: z.literal('StampCard') }),
          ),
          z.intersection(ConsumerOfferBogofSchema, z.object({ offerType: z.literal('Bogof') })),
        ]),
      )
      .meta({
        description:
          'Provide applicable consumer offers based on provided `restaurantId` and basket content.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConsumerOffersResponse' })

export type ConsumerOffersResponse = z.infer<typeof ConsumerOffersResponseSchema>

export const ConsumerOrderGeopositionSchema = z
  .object({
    latitude: z.number().meta({ description: 'The latitude.' }).exactOptional(),
    longitude: z.number().meta({ description: 'The longitude.' }).exactOptional(),
  })
  .meta({ description: 'A geoposition.' })
  .meta({ ref: 'ConsumerOrderGeoposition' })

export type ConsumerOrderGeoposition = z.infer<typeof ConsumerOrderGeopositionSchema>

export const ConsumerOrderAddressSchema = z
  .object({
    addressLines: z
      .array(z.string())
      .meta({ description: 'The lines of the address.' })
      .exactOptional(),
    city: z.string().meta({ description: 'The city or town.' }).exactOptional(),
    countryCode: z
      .string()
      .meta({ description: 'The ISO 3166-1 alpha-2 country code.' })
      .exactOptional(),
    locality: z
      .string()
      .meta({ description: 'The locality, such as a district or suburb, if any.' })
      .exactOptional(),
    location: ConsumerOrderGeopositionSchema.exactOptional(),
    postalCode: z.string().meta({ description: 'The postal code.' }).exactOptional(),
    region: z
      .string()
      .meta({ description: 'The region, such as a county, province or state.' })
      .exactOptional(),
  })
  .meta({ description: 'A postal address.' })
  .meta({ ref: 'ConsumerOrderAddress' })

export type ConsumerOrderAddress = z.infer<typeof ConsumerOrderAddressSchema>

export const ConsumerOrderApplicationInfoSchema = z
  .object({
    clientIdentifier: z
      .string()
      .meta({
        description:
          'The client identifier associated with the order, if any, such as a device Id or IP address.',
      })
      .exactOptional(),
    feature: z
      .string()
      .meta({ description: 'The name of the Just Eat feature that placed the order.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the application that placed the order.' })
      .exactOptional(),
    userAgent: z
      .string()
      .meta({ description: 'The User Agent of the client that placed the order.' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The version of the application that placed the order.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about an application used to place an order.' })
  .meta({ ref: 'ConsumerOrderApplicationInfo' })

export type ConsumerOrderApplicationInfo = z.infer<typeof ConsumerOrderApplicationInfoSchema>

export const ConsumerOrderBulkDiscountSchema = z
  .object({
    amount: z.number().meta({ description: 'The amount of the bulk discount.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the bulk discount.' }).exactOptional(),
    productTypeId: z
      .string()
      .meta({ description: 'The Id of the product type the discount applies to.' })
      .exactOptional(),
  })
  .meta({ description: 'A bulk discount.' })
  .meta({ ref: 'ConsumerOrderBulkDiscount' })

export type ConsumerOrderBulkDiscount = z.infer<typeof ConsumerOrderBulkDiscountSchema>

export const ConsumerOrderDiscountSchema = z
  .object({
    amount: z.number().meta({ description: 'The amount of the discount.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the discount.' }).exactOptional(),
  })
  .meta({ description: 'A discount.' })
  .meta({ ref: 'ConsumerOrderDiscount' })

export type ConsumerOrderDiscount = z.infer<typeof ConsumerOrderDiscountSchema>

export const ConsumerOrderMealAccessorySchema = z
  .object({
    accessoryId: z.string().meta({ description: 'The accessory Id.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the accessory.' }).exactOptional(),
    quantity: z.int32().meta({ description: 'The quantity of the accessory.' }).exactOptional(),
    unitPrice: z.number().meta({ description: 'The unit price of the accessory.' }).exactOptional(),
  })
  .meta({ description: 'An accessory for a meal.' })
  .meta({ ref: 'ConsumerOrderMealAccessory' })

export type ConsumerOrderMealAccessory = z.infer<typeof ConsumerOrderMealAccessorySchema>

export const ConsumerOrderMealPartSchema = z
  .object({
    groupId: z.string().meta({ description: 'The group Id.' }).exactOptional(),
    mealPartId: z.string().meta({ description: 'The meal part Id.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the meal part.' }).exactOptional(),
    optionalAccessories: z
      .array(ConsumerOrderMealAccessorySchema)
      .meta({ description: 'The optional meal part accessories, if any.' })
      .exactOptional(),
    requiredAccessories: z
      .array(ConsumerOrderMealAccessorySchema)
      .meta({ description: 'The required meal part accessories, if any.' })
      .exactOptional(),
    synonym: z.string().meta({ description: 'The synonym of the meal part.' }).exactOptional(),
  })
  .meta({ description: 'A part of a meal.' })
  .meta({ ref: 'ConsumerOrderMealPart' })

export type ConsumerOrderMealPart = z.infer<typeof ConsumerOrderMealPartSchema>

export const ConsumerOrderBasketItemSchema = z
  .object({
    bulkDiscounts: z
      .array(ConsumerOrderBulkDiscountSchema)
      .meta({ description: 'The bulk discounts, if any.' })
      .exactOptional(),
    combinedPrice: z
      .number()
      .meta({
        description: 'The combined price for the item, including any accessories and/or discounts.',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'The description for the item.' }).exactOptional(),
    discounts: z
      .array(ConsumerOrderDiscountSchema)
      .meta({ description: 'The discounts, if any.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the item.' }).exactOptional(),
    optionalAccessories: z
      .array(ConsumerOrderMealAccessorySchema)
      .meta({ description: 'The optional meal part accessories, if any.' })
      .exactOptional(),
    parts: z
      .array(ConsumerOrderMealPartSchema)
      .meta({ description: 'The parts of the meal, if any.' })
      .exactOptional(),
    productId: z.string().meta({ description: 'The product Id.' }).exactOptional(),
    requiredAccessories: z
      .array(ConsumerOrderMealAccessorySchema)
      .meta({ description: 'The required meal part accessories, if any.' })
      .exactOptional(),
    synonym: z.string().meta({ description: 'The synonym of the item.' }).exactOptional(),
    unitPrice: z.number().meta({ description: 'The unit price for the item.' }).exactOptional(),
  })
  .meta({ description: 'An item in a basket.' })
  .meta({ ref: 'ConsumerOrderBasketItem' })

export type ConsumerOrderBasketItem = z.infer<typeof ConsumerOrderBasketItemSchema>

export const ConsumerOrderOfferSchema = z
  .object({
    id: z.string().meta({ description: 'The offer Id.' }).exactOptional(),
    offerAmount: z.number().meta({ description: 'The value of the offer.' }).exactOptional(),
    offerType: z.string().meta({ description: 'The type of the offer.' }).exactOptional(),
    qualifyingValue: z
      .number()
      .meta({ description: 'The qualifying value for the offer.' })
      .exactOptional(),
  })
  .meta({ description: 'An offer applied to a basket.' })
  .meta({ ref: 'ConsumerOrderOffer' })

export type ConsumerOrderOffer = z.infer<typeof ConsumerOrderOfferSchema>

type ConsumerOrderBasketSummaryItemType = {
  accessories?: z.infer<typeof ConsumerOrderMealAccessorySchema>[]
  id?: string
  items?: ConsumerOrderBasketSummaryItemType[]
  name?: string
  price?: number
  quantity?: number
  synonym?: string
  unitPrice?: number
}

export const ConsumerOrderBasketSummaryItemSchema: z.ZodType<ConsumerOrderBasketSummaryItemType> = z
  .object({
    accessories: z
      .array(ConsumerOrderMealAccessorySchema)
      .meta({ description: 'The accessories in the basket summary item.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The Id of the item, such as a product Id or meal part Id.' })
      .exactOptional(),
    items: z
      .array(z.lazy(() => ConsumerOrderBasketSummaryItemSchema))
      .meta({ description: 'The items in the basket summary item.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the item.' }).exactOptional(),
    price: z
      .number()
      .meta({ description: 'The price of the item for the associated quantity.' })
      .exactOptional(),
    quantity: z.int32().meta({ description: 'The quantity of the item.' }).exactOptional(),
    synonym: z.string().meta({ description: 'The synonym of the item.' }).exactOptional(),
    unitPrice: z.number().meta({ description: 'The unit price of the item.' }).exactOptional(),
  })
  .meta({ description: 'A summarised item in a basket.' })
  .meta({ ref: 'ConsumerOrderBasketSummaryItem' })

export type ConsumerOrderBasketSummaryItem = z.infer<typeof ConsumerOrderBasketSummaryItemSchema>

export const ConsumerOrderBasketSummarySchema = z
  .object({
    items: z
      .array(ConsumerOrderBasketSummaryItemSchema)
      .meta({ description: 'The items in the basket summary.' })
      .exactOptional(),
  })
  .meta({ description: 'A summary of the items in the basket for an order.' })
  .meta({ ref: 'ConsumerOrderBasketSummary' })

export type ConsumerOrderBasketSummary = z.infer<typeof ConsumerOrderBasketSummarySchema>

export const ConsumerOrderTipItemSchema = z
  .object({
    amount: z.number().meta({ description: 'The cash value of the tip.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the type of the tip.' }).exactOptional(),
    value: z
      .number()
      .meta({ description: 'The value of the tip relative to its type, such as the percentage.' })
      .exactOptional(),
  })
  .meta({ description: 'A tip.' })
  .meta({ ref: 'ConsumerOrderTipItem' })

export type ConsumerOrderTipItem = z.infer<typeof ConsumerOrderTipItemSchema>

export const ConsumerOrderBasketInfoSchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The ISO-4217 currency code associated with the basket.' })
      .exactOptional(),
    discounts: z
      .record(z.string(), z.number())
      .meta({ description: 'The discounts applied to the basket, if any.' })
      .exactOptional(),
    fees: z
      .record(z.string(), z.number())
      .meta({ description: 'The fees applied to the basket, if any.' })
      .exactOptional(),
    items: z
      .array(ConsumerOrderBasketItemSchema)
      .meta({ description: 'The items in the basket.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Arbitrary metadata about the basket.' })
      .exactOptional(),
    offers: z
      .array(ConsumerOrderOfferSchema)
      .meta({ description: 'The offer discounts applied to the basket.' })
      .exactOptional(),
    subtotal: z
      .number()
      .meta({ description: 'The subtotal for the basket before any discounts or fees.' })
      .exactOptional(),
    summary: ConsumerOrderBasketSummarySchema.exactOptional(),
    tips: z
      .record(z.string(), ConsumerOrderTipItemSchema)
      .meta({ description: 'The tips associated with the basket.' })
      .exactOptional(),
    total: z.number().meta({ description: 'The total value of the basket.' }).exactOptional(),
  })
  .meta({ description: 'Information about the items in the basket for an order.' })
  .meta({ ref: 'ConsumerOrderBasketInfo' })

export type ConsumerOrderBasketInfo = z.infer<typeof ConsumerOrderBasketInfoSchema>

export const ConsumerOrderConsumerInfoSchema = z
  .object({
    contactNumber: z
      .string()
      .meta({ description: "The consumer's contact number." })
      .exactOptional(),
    deliveryAddress: ConsumerOrderAddressSchema.exactOptional(),
    email: z.string().meta({ description: "The consumer's email address." }).exactOptional(),
    id: z.string().meta({ description: 'The consumer Id.' }).exactOptional(),
    name: z.string().meta({ description: "The consumer's name." }).exactOptional(),
    timeZone: z
      .string()
      .meta({ description: 'The IANA time zone Id the consumer is located in.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about a consumer.' })
  .meta({ ref: 'ConsumerOrderConsumerInfo' })

export type ConsumerOrderConsumerInfo = z.infer<typeof ConsumerOrderConsumerInfoSchema>

export const ConsumerOrderConsumerReviewSchema = z
  .object({
    comments: z
      .string()
      .meta({ description: 'Any comments left by the consumer in the review.' })
      .exactOptional(),
    scores: z
      .record(z.string(), z.number())
      .meta({
        description: 'The scores given for the scored attributes of the review by the consumer.',
      })
      .exactOptional(),
  })
  .meta({ description: "A consumer's review of an order." })
  .meta({ ref: 'ConsumerOrderConsumerReview' })

export type ConsumerOrderConsumerReview = z.infer<typeof ConsumerOrderConsumerReviewSchema>

export const ConsumerOrderCuisineInfoSchema = z
  .object({
    id: z.string().meta({ description: 'The Id of the cuisine.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the cuisine.' }).exactOptional(),
    rank: z.int32().meta({ description: 'The ranking for the cuisine.' }).exactOptional(),
  })
  .meta({ description: 'Information about a restaurant cuisine.' })
  .meta({ ref: 'ConsumerOrderCuisineInfo' })

export type ConsumerOrderCuisineInfo = z.infer<typeof ConsumerOrderCuisineInfoSchema>

export const ConsumerOrderDateTimeRangeSchema = z
  .object({
    end: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end of the range.' })
      .exactOptional(),
    start: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start of the range.' })
      .exactOptional(),
  })
  .meta({ description: 'A range of date and time values.' })
  .meta({ ref: 'ConsumerOrderDateTimeRange' })

export type ConsumerOrderDateTimeRange = z.infer<typeof ConsumerOrderDateTimeRangeSchema>

export const ConsumerOrderLinkSchema = z
  .object({
    href: z.string().meta({ description: 'The URL of the link.' }).exactOptional(),
    templated: z
      .boolean()
      .meta({ description: 'A value indicating whether the URL is templated.' })
      .exactOptional(),
  })
  .meta({ description: 'A link to an API resource.' })
  .meta({ ref: 'ConsumerOrderLink' })

export type ConsumerOrderLink = z.infer<typeof ConsumerOrderLinkSchema>

export const ConsumerOrderErrorResponseSchema = z
  .object({
    _links: z
      .record(z.string(), ConsumerOrderLinkSchema)
      .meta({ description: 'The links information, if any.' })
      .exactOptional(),
    detail: z.object({}).meta({ description: 'The optional error detail.' }).exactOptional(),
    errorCode: z.string().meta({ description: 'The API error code, if any.' }).exactOptional(),
    errorId: z.string().meta({ description: 'The error Id.' }).exactOptional(),
    fingerprint: z
      .string()
      .meta({ description: 'The error fingerprint, if available.' })
      .exactOptional(),
    message: z.string().meta({ description: 'The error message.' }).exactOptional(),
    requestId: z.string().meta({ description: 'The request Id, if available.' }).exactOptional(),
    statusCode: z.int32().meta({ description: 'The HTTP status code.' }).exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of the error.' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The version of the API that generated the error.' })
      .exactOptional(),
  })
  .meta({ description: 'An error response.' })
  .meta({ ref: 'ConsumerOrderErrorResponse' })

export type ConsumerOrderErrorResponse = z.infer<typeof ConsumerOrderErrorResponseSchema>

export const ConsumerOrderImageSchema = z
  .object({
    height: z
      .int32()
      .nullable()
      .meta({ description: 'The optional height of the image, in pixels.' })
      .exactOptional(),
    imageType: z
      .string()
      .meta({ description: 'The type of the image, such as a logo.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'The URI of the image.' }).exactOptional(),
    width: z
      .int32()
      .nullable()
      .meta({ description: 'The optional width of the image, in pixels.' })
      .exactOptional(),
  })
  .meta({ description: 'An image.' })
  .meta({ ref: 'ConsumerOrderImage' })

export type ConsumerOrderImage = z.infer<typeof ConsumerOrderImageSchema>

export const ConsumerOrderOrderInfoSchema = z
  .object({
    canReorder: z
      .boolean()
      .meta({ description: 'A value indicating whether the order can be re-ordered.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the order was created.' })
      .exactOptional(),
    isAsap: z
      .boolean()
      .meta({
        description:
          'A value indicating whether the order should be fulfilled as soon as possible.',
      })
      .exactOptional(),
    isForDelivery: z
      .boolean()
      .meta({ description: 'A value indicating whether the order is for delivery.' })
      .exactOptional(),
    notes: z
      .record(z.string(), z.string())
      .meta({ description: 'Any notes associated with the order given by the consumer.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional information about an order.' })
  .meta({ ref: 'ConsumerOrderOrderInfo' })

export type ConsumerOrderOrderInfo = z.infer<typeof ConsumerOrderOrderInfoSchema>

export const ConsumerOrderPaymentItemSchema = z
  .object({
    cardType: z
      .string()
      .meta({ description: 'The card type, such as VISA, if used.' })
      .exactOptional(),
    deferredFee: z
      .number()
      .meta({ description: 'The deferred fee value, if any.' })
      .exactOptional(),
    fee: z.number().meta({ description: 'The payment fee, if any.' }).exactOptional(),
    lastCardDigits: z
      .string()
      .meta({ description: 'The last digits of a payment card, if used.' })
      .exactOptional(),
    paymentMethod: z
      .enum(['None', 'Cash', 'Card', 'AccountCredit', 'Voucher', 'PayPal', 'Interac', 'ApplePay'])
      .meta({ description: 'The payment method, such as cash or card.' })
      .exactOptional(),
    pspName: z
      .string()
      .meta({ description: 'The name of the Payment Service Provider, if any.' })
      .exactOptional(),
    transactionReference: z
      .string()
      .meta({ description: 'The transaction reference, if any.' })
      .exactOptional(),
    value: z.number().meta({ description: 'The payment value.' }).exactOptional(),
    voucherCode: z.string().meta({ description: 'The voucher code used, if any.' }).exactOptional(),
  })
  .meta({ description: 'An individual payment.' })
  .meta({ ref: 'ConsumerOrderPaymentItem' })

export type ConsumerOrderPaymentItem = z.infer<typeof ConsumerOrderPaymentItemSchema>

export const ConsumerOrderTaxItemSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the tax.' }).exactOptional(),
    rate: z.number().meta({ description: 'The tax rate.' }).exactOptional(),
    value: z.number().meta({ description: 'The value of the tax due.' }).exactOptional(),
  })
  .meta({ description: 'A tax item.' })
  .meta({ ref: 'ConsumerOrderTaxItem' })

export type ConsumerOrderTaxItem = z.infer<typeof ConsumerOrderTaxItemSchema>

export const ConsumerOrderTotalsSchema = z
  .object({
    accountCredits: z
      .number()
      .meta({ description: 'The total amount of account credit(s) applied to the order.' })
      .exactOptional(),
    complimentary: z
      .number()
      .meta({ description: 'The total amount of promotional credit(s) applied to the order.' })
      .exactOptional(),
    discounts: z
      .number()
      .meta({ description: 'The total amount of discount(s) applied to the order.' })
      .exactOptional(),
    fees: z
      .number()
      .meta({ description: 'The total amount of fees applied to the order.' })
      .exactOptional(),
    subtotal: z.number().meta({ description: 'The subtotal for the order.' }).exactOptional(),
    taxes: z
      .number()
      .meta({ description: 'The total amount of taxes applied to the order.' })
      .exactOptional(),
    tips: z
      .number()
      .meta({ description: 'The total amount of tips applied to the order.' })
      .exactOptional(),
    totalPaid: z
      .number()
      .meta({
        description:
          'The total paid for the order, after taking into account credit, vouchers etc.',
      })
      .exactOptional(),
    totalToPay: z.number().meta({ description: 'The total to pay for the order.' }).exactOptional(),
    vouchers: z
      .number()
      .meta({ description: 'The total amount of any voucher(s) applied to the order.' })
      .exactOptional(),
  })
  .meta({ description: 'A class containing payment totals.' })
  .meta({ ref: 'ConsumerOrderTotals' })

export type ConsumerOrderTotals = z.infer<typeof ConsumerOrderTotalsSchema>

export const ConsumerOrderPaymentInfoSchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The ISO-4217 currency code associated with the payment.' })
      .exactOptional(),
    fees: z
      .record(z.string(), z.number())
      .meta({ description: 'The amount of fees applied to the order.' })
      .exactOptional(),
    paidAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time the order was paid for, if known.' })
      .exactOptional(),
    payments: z
      .array(ConsumerOrderPaymentItemSchema)
      .meta({ description: 'The individual payment(s).' })
      .exactOptional(),
    taxes: z
      .record(z.string(), ConsumerOrderTaxItemSchema)
      .meta({ description: 'The taxes applied to the order.' })
      .exactOptional(),
    totals: ConsumerOrderTotalsSchema.exactOptional(),
  })
  .meta({ description: 'Information about a payment.' })
  .meta({ ref: 'ConsumerOrderPaymentInfo' })

export type ConsumerOrderPaymentInfo = z.infer<typeof ConsumerOrderPaymentInfoSchema>

export const ConsumerOrderRestaurantCapabilitySchema = z
  .object({
    isCapable: z
      .boolean()
      .meta({
        description:
          'A value indicating whether the restaurant is capable of fulfilling the capability.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Arbitrary metadata about the capability.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the capability.' }).exactOptional(),
  })
  .meta({ description: 'A capability of a restaurant.' })
  .meta({ ref: 'ConsumerOrderRestaurantCapability' })

export type ConsumerOrderRestaurantCapability = z.infer<
  typeof ConsumerOrderRestaurantCapabilitySchema
>

export const ConsumerOrderRestaurantInfoSchema = z
  .object({
    capabilities: z
      .record(z.string(), ConsumerOrderRestaurantCapabilitySchema)
      .meta({ description: 'The capabilities of the restaurant.' })
      .exactOptional(),
    contactNumber: z
      .string()
      .meta({ description: 'The contact telephone number for the restaurant.' })
      .exactOptional(),
    cuisines: z
      .array(ConsumerOrderCuisineInfoSchema)
      .meta({ description: 'The cuisines associated with the restaurant.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name of the restaurant.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The Id of the restaurant.' }).exactOptional(),
    images: z
      .record(z.string(), ConsumerOrderImageSchema)
      .meta({ description: 'The images associated with the restaurant.' })
      .exactOptional(),
    isClosed: z
      .boolean()
      .meta({ description: 'A value indicating whether the restaurant is currently closed.' })
      .exactOptional(),
    isOffline: z
      .boolean()
      .meta({ description: 'A value indicating whether the restaurant is currently offline.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Arbitrary metadata about the restaurant.' })
      .exactOptional(),
    nextClosesAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time the restaurant next closes, if open.' })
      .exactOptional(),
    nextOpensAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time the restaurant next opens, if closed.' })
      .exactOptional(),
    postalAddress: ConsumerOrderAddressSchema.exactOptional(),
    seoName: z.string().meta({ description: 'The SEO name of the restaurant.' }).exactOptional(),
    timeZone: z
      .string()
      .meta({ description: 'IANA time zone Id the restaurant is located in.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about a restaurant.' })
  .meta({ ref: 'ConsumerOrderRestaurantInfo' })

export type ConsumerOrderRestaurantInfo = z.infer<typeof ConsumerOrderRestaurantInfoSchema>

export const ConsumerOrderReviewInfoSchema = z
  .object({
    averageScore: z
      .number()
      .nullable()
      .meta({ description: 'The average score for the attributes of the review.' })
      .exactOptional(),
    canReview: z
      .boolean()
      .meta({ description: 'A value indicating whether the order can be reviewed.' })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: 'Any comments left by the consumer in the review.' })
      .exactOptional(),
    isReviewed: z
      .boolean()
      .meta({ description: 'A value indicating whether the order has been reviewed.' })
      .exactOptional(),
    maximumScore: z
      .number()
      .meta({ description: 'The maximum score that can be given to an attribute of the review.' })
      .exactOptional(),
    ratingCode: z.string().meta({ description: 'The rating code for the review.' }).exactOptional(),
    scores: z
      .record(z.string(), z.number())
      .meta({ description: 'The scores given for the scored attributes of the review.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the review for an order.' })
  .meta({ ref: 'ConsumerOrderReviewInfo' })

export type ConsumerOrderReviewInfo = z.infer<typeof ConsumerOrderReviewInfoSchema>

export const ConsumerOrderStatusHistoryItemSchema = z
  .object({
    confidence: z
      .string()
      .meta({ description: 'The confidence level of the status.' })
      .exactOptional(),
    dueDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The due date at the date and time associated with the timestamp, if any.',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          "The reason for the order's status, if known.\nIf your client does not understand this reason, assume that it has no value.",
      })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp associated with this order status.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The order status at the date and time associated with the timestamp.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the status of an order at a specific point in time.' })
  .meta({ ref: 'ConsumerOrderStatusHistoryItem' })

export type ConsumerOrderStatusHistoryItem = z.infer<typeof ConsumerOrderStatusHistoryItemSchema>

export const ConsumerOrderStatusNotificationsInfoSchema = z
  .object({
    channelKey: z
      .string()
      .meta({ description: 'The key for the status updates notification channel, if any.' })
      .exactOptional(),
    channelName: z
      .string()
      .meta({ description: 'The name of the status updates notification channel.' })
      .exactOptional(),
    providerName: z
      .string()
      .meta({
        description: 'The name of the status updates notification provider, such as PubNub.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Status updates notification information for an order.' })
  .meta({ ref: 'ConsumerOrderStatusNotificationsInfo' })

export type ConsumerOrderStatusNotificationsInfo = z.infer<
  typeof ConsumerOrderStatusNotificationsInfoSchema
>

export const ConsumerOrderTrackingInfoSchema = z
  .object({
    channelKey: z
      .string()
      .meta({ description: 'The key for the tracking channel, if any.' })
      .exactOptional(),
    channelName: z
      .string()
      .meta({ description: 'The name of the tracking channel.' })
      .exactOptional(),
    providerName: z
      .string()
      .meta({ description: 'The name of the tracking provider, such as PubNub.' })
      .exactOptional(),
  })
  .meta({ description: 'Tracking information for an order.' })
  .meta({ ref: 'ConsumerOrderTrackingInfo' })

export type ConsumerOrderTrackingInfo = z.infer<typeof ConsumerOrderTrackingInfoSchema>

export const ConsumerOrderUpcomingStatusItemSchema = z
  .object({
    sortOrder: z
      .int32()
      .meta({ description: 'The sort order of the upcoming status.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The upcoming status for the order.' }).exactOptional(),
  })
  .meta({ description: 'Information about an upcoming status an order is expected to reach.' })
  .meta({ ref: 'ConsumerOrderUpcomingStatusItem' })

export type ConsumerOrderUpcomingStatusItem = z.infer<typeof ConsumerOrderUpcomingStatusItemSchema>

export const ConsumerOrderStatusInfoSchema = z
  .object({
    confidence: z
      .string()
      .meta({ description: "The confidence level of the order's status." })
      .exactOptional(),
    currentDueDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The current due date of the order, if any.' })
      .exactOptional(),
    delay: z.string().meta({ description: 'How delayed the order is.' }).exactOptional(),
    estimatedCompletion: ConsumerOrderDateTimeRangeSchema.exactOptional(),
    expectPreorderNotificationAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time the restaurant is expected to accept a preorder, if any.',
      })
      .exactOptional(),
    finishedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time the order was finished, if completed successfully.' })
      .exactOptional(),
    history: z
      .array(ConsumerOrderStatusHistoryItemSchema)
      .meta({ description: "The history of the order's statuses, if available." })
      .exactOptional(),
    initialDueDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The initial due date of the order, if any.' })
      .exactOptional(),
    isActive: z
      .boolean()
      .meta({
        description: 'A value indicating whether the status of the order may change further.',
      })
      .exactOptional(),
    isDelayed: z
      .boolean()
      .meta({ description: 'A value indicating whether the order is delayed.' })
      .exactOptional(),
    isDueDateDynamic: z
      .boolean()
      .meta({
        description:
          'A value indicating whether the current due date was determined\ndynamically, for example from the current location of a delivery driver.',
      })
      .exactOptional(),
    isRecent: z
      .boolean()
      .meta({ description: 'A value indicating whether the order is a recent order.' })
      .exactOptional(),
    notifications: ConsumerOrderStatusNotificationsInfoSchema.exactOptional(),
    statusReason: z
      .string()
      .meta({
        description:
          'The reason for the status of the order, if known.\nIf your client does not understand this status reason, assume that it has no value.',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({ description: 'IANA time zone Id associated with the order.' })
      .exactOptional(),
    tracking: ConsumerOrderTrackingInfoSchema.exactOptional(),
    upcoming: z
      .array(ConsumerOrderUpcomingStatusItemSchema)
      .meta({ description: 'The expected upcoming order statuses for the order, if known.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The current status of the order.' }).exactOptional(),
  })
  .meta({ description: 'Information about the status of an order.' })
  .meta({ ref: 'ConsumerOrderStatusInfo' })

export type ConsumerOrderStatusInfo = z.infer<typeof ConsumerOrderStatusInfoSchema>

export const ConsumerOrderOrderSchema = z
  .object({
    _links: z
      .record(z.string(), ConsumerOrderLinkSchema)
      .meta({ description: 'The links information, if any.' })
      .exactOptional(),
    application: ConsumerOrderApplicationInfoSchema.exactOptional(),
    basket: ConsumerOrderBasketInfoSchema.exactOptional(),
    consumer: ConsumerOrderConsumerInfoSchema.exactOptional(),
    friendlyId: z.string().meta({ description: 'The friendly order Id.' }).exactOptional(),
    id: z.string().meta({ description: 'The Id of the order.' }).exactOptional(),
    information: ConsumerOrderOrderInfoSchema.exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Arbitrary metadata about the order.' })
      .exactOptional(),
    payment: ConsumerOrderPaymentInfoSchema.exactOptional(),
    restaurant: ConsumerOrderRestaurantInfoSchema.exactOptional(),
    review: ConsumerOrderReviewInfoSchema.exactOptional(),
    status: ConsumerOrderStatusInfoSchema.exactOptional(),
    tenant: z
      .string()
      .meta({ description: 'The tenant associated with the order.' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC timestamp of the date and time that the response was generated at.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An order.' })
  .meta({ ref: 'ConsumerOrderOrder' })

export type ConsumerOrderOrder = z.infer<typeof ConsumerOrderOrderSchema>

export const ConsumerOrderPaginationInfoSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current number of results.' })
      .exactOptional(),
    links: z
      .record(z.string(), ConsumerOrderLinkSchema)
      .meta({ description: 'The pagination links.' })
      .exactOptional(),
    token: z
      .string()
      .meta({ description: 'The pagination token for the next page of results, if any.' })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'The total number of results, if known.' })
      .exactOptional(),
  })
  .meta({ description: 'Pagination information for a request.' })
  .meta({ ref: 'ConsumerOrderPaginationInfo' })

export type ConsumerOrderPaginationInfo = z.infer<typeof ConsumerOrderPaginationInfoSchema>

export const ConsumerOrderOrderHistorySchema = z
  .object({
    _links: z
      .record(z.string(), ConsumerOrderLinkSchema)
      .meta({ description: 'The links information, if any.' })
      .exactOptional(),
    _pagination: ConsumerOrderPaginationInfoSchema.exactOptional(),
    consumerId: z.string().meta({ description: 'The Id of the consumer.' }).exactOptional(),
    orders: z
      .array(ConsumerOrderOrderSchema)
      .meta({ description: "The consumer's orders." })
      .exactOptional(),
    tenant: z
      .string()
      .meta({ description: 'The tenant associated with the consumer.' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC timestamp of the date and time that the response was generated at.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The order history of a consumer.' })
  .meta({ ref: 'ConsumerOrderOrderHistory' })

export type ConsumerOrderOrderHistory = z.infer<typeof ConsumerOrderOrderHistorySchema>

export const ConsumerOrderOrderStatusSchema = z
  .object({
    consumerId: z
      .string()
      .meta({ description: 'The Id of consumer associated with the order.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The Id of the order.' }).exactOptional(),
    isForDelivery: z
      .boolean()
      .meta({ description: 'A value indicating whether the order is for delivery.' })
      .exactOptional(),
    restaurantName: z
      .string()
      .meta({ description: 'The name of the restaurant associated with the order.' })
      .exactOptional(),
    status: ConsumerOrderStatusInfoSchema.exactOptional(),
    tenant: z
      .string()
      .meta({ description: 'The tenant associated with the order.' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC timestamp of the date and time that the response was generated at.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The status of an order.' })
  .meta({ ref: 'ConsumerOrderOrderStatus' })

export type ConsumerOrderOrderStatus = z.infer<typeof ConsumerOrderOrderStatusSchema>

export const ConsumerOrderReorderResponseSchema = z
  .strictObject({
    basketId: z.string().meta({ description: 'The basket Id.' }).exactOptional(),
    menuId: z.string().meta({ description: 'The menu Id.' }).exactOptional(),
    restaurantId: z.string().meta({ description: 'The restaurant Id.' }).exactOptional(),
    restaurantSeoName: z.string().meta({ description: 'The restaurant SEO name.' }).exactOptional(),
    serviceType: z
      .string()
      .meta({ description: 'The service type, such as collection or delivery.' })
      .exactOptional(),
    tenant: z.string().meta({ description: 'The tenant.' }).exactOptional(),
    unavailableProductIds: z
      .array(z.string())
      .meta({ description: 'The unavailable product Ids.' })
      .exactOptional(),
  })
  .meta({ description: 'A reorder response.' })
  .meta({ ref: 'ConsumerOrderReorderResponse' })

export type ConsumerOrderReorderResponse = z.infer<typeof ConsumerOrderReorderResponseSchema>

export const ConsumerOrdersPlacementLinkSchema = z
  .strictObject({
    href: z.string().meta({ description: 'The URL of the link.' }).exactOptional(),
    templated: z
      .boolean()
      .meta({ description: 'A value indicating whether the URL is templated.' })
      .exactOptional(),
  })
  .meta({ description: 'A link to an API resource.' })
  .meta({ ref: 'ConsumerOrdersPlacementLink' })

export type ConsumerOrdersPlacementLink = z.infer<typeof ConsumerOrdersPlacementLinkSchema>

export const ConsumerOrdersPlacementErrorResponseSchema = z
  .strictObject({
    _links: z
      .record(z.string(), ConsumerOrdersPlacementLinkSchema)
      .meta({ description: 'The links information, if any.' })
      .exactOptional(),
    detail: z.any().nullable().meta({ description: 'The optional error detail.' }).exactOptional(),
    errorCode: z.string().meta({ description: 'The API error code.' }).exactOptional(),
    errorId: z.string().meta({ description: 'The API error Id.' }).exactOptional(),
    fingerprint: z
      .string()
      .nullable()
      .meta({ description: 'The error fingerprint, if available.' })
      .exactOptional(),
    message: z.string().nullable().meta({ description: 'The error message.' }).exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'The request Id, if available.' })
      .exactOptional(),
    statusCode: z.int32().meta({ description: 'The HTTP status code.' }).exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of the error.' })
      .exactOptional(),
    version: z
      .string()
      .nullable()
      .meta({ description: 'The version of the API that generated the error.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConsumerOrdersPlacementErrorResponse' })

export type ConsumerOrdersPlacementErrorResponse = z.infer<
  typeof ConsumerOrdersPlacementErrorResponseSchema
>

export const ConsumerOrdersPlacementReferralStateSchema = z
  .enum(['None', 'ReferredByWeb'])
  .meta({ description: 'Order referral source' })
  .meta({ ref: 'ConsumerOrdersPlacementReferralState' })

export type ConsumerOrdersPlacementReferralState = z.infer<
  typeof ConsumerOrdersPlacementReferralStateSchema
>

export const ConsumerOrdersPlacementRequestV1Schema = z
  .strictObject({
    applicationId: z
      .int32()
      .meta({ description: 'The Id of application that is placing the order.' }),
    applicationName: z
      .string()
      .nullable()
      .meta({ description: 'The name of application that is placing the order.' })
      .exactOptional(),
    applicationVersion: z
      .string()
      .meta({ description: 'The version of application that is placing the order.' }),
    basketId: z.string().meta({ description: 'The basket Id.' }),
    customerNotes: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'Dictionary of the customer notes to add to the order. The keys of the dictionary are the notes capabilities that the restaurant has.',
      })
      .exactOptional(),
    deviceId: z
      .string()
      .meta({ description: 'The identifier/ip of the device that is placing the order.' }),
    deviceName: z
      .string()
      .meta({ description: 'The name of the device that is placing the order.' }),
    referralState: ConsumerOrdersPlacementReferralStateSchema.meta({
      description: 'Order referral source',
    }).exactOptional(),
    removedIngredientsEnabled: z
      .boolean()
      .meta({ description: 'A value indicating whether the basket contains removed ingredients.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConsumerOrdersPlacementRequestV1' })

export type ConsumerOrdersPlacementRequestV1 = z.infer<
  typeof ConsumerOrdersPlacementRequestV1Schema
>

export const ConsumerOrdersPlacementRequestV2Schema = z
  .strictObject({
    basketId: z.string().meta({ description: 'The basket Id.' }),
    customerNotes: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'Dictionary of the customer notes to add to the order. The keys of the dictionary are the notes capabilities that the restaurant has.',
      })
      .exactOptional(),
    referralState: ConsumerOrdersPlacementReferralStateSchema.meta({
      description: 'Order referral source',
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConsumerOrdersPlacementRequestV2' })

export type ConsumerOrdersPlacementRequestV2 = z.infer<
  typeof ConsumerOrdersPlacementRequestV2Schema
>

export const ConsumerOrdersPlacementResponseSchema = z
  .strictObject({
    friendlyOrderId: z.string().meta({ description: 'The friendly order Id.' }).exactOptional(),
    orderId: z.string().meta({ description: 'The id of the order.' }).exactOptional(),
  })
  .meta({ description: 'An order placement response.' })
  .meta({ ref: 'ConsumerOrdersPlacementResponse' })

export type ConsumerOrdersPlacementResponse = z.infer<typeof ConsumerOrdersPlacementResponseSchema>

export const ConsumerStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: '' })
  .meta({ ref: 'ConsumerStatus' })

export type ConsumerStatus = z.infer<typeof ConsumerStatusSchema>

export const CourierFeedbackRequestSchema = z
  .object({
    additionalComment: z
      .string()
      .max(210)
      .nullable()
      .meta({ description: 'An additional free form comment accompanying the feedback' })
      .exactOptional(),
    isPositiveFeedback: z
      .boolean()
      .meta({ description: 'A flag to determine if the feedback is overall positive' }),
    reasons: z
      .array(z.string())
      .meta({ description: 'A list of reasons describing the feedback' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        additionalComment: 'Went above and beyond',
        isPositiveFeedback: true,
        reasons: ['had thermal bag', 'friendly'],
      },
    ],
  })
  .meta({ ref: 'CourierFeedbackRequest' })

export type CourierFeedbackRequest = z.infer<typeof CourierFeedbackRequestSchema>

export const CourierStatusSchema = z
  .enum([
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
  .meta({
    description:
      'The courier application status. A courier could have one of these status associated with their application, here is a brief example of each status. <p>`ON-BOARDING` - Courier is actively trying to be on-boarded and will progress through the courier on-boarding program</p><p>`STALLED` - Courier has not proceeded with a step inside the courier on-boarding program for 14 days and will not to proceed further</p><p>`SURPLUS` - Zone has been closed for On-boarding; courier cannot proceed until zone on-boarding re-opens</p><p>`ACTIVE` - Courier has interacted with the app within the last two weeks and will be automatically scheduled based on their availability, receive notifications and may complete orders</p><p>`INACTIVE` - Courier has not interacted with the app for at least two weeks, and will not be scheduled for shifts. May interact with the app to convert their status to active, and be eligible for shifts and deliveries</p><p>`RELIABILITY_ISSUES` - No longer in use, historically account was suspended due to frequent flakes or rejected orders</p><p>`VEHICLE_ISSUES` - Account suspended due to reported vehicle problems, but may reactivate by contacting courier support</p><p>`INCIDENT_ISSUES` - Account suspended indefinitely due to significant concern (used exclusively by Incidents team)</p><p>`OTHER_ACCOUNT_ISSUES` - General account suspension, usually in connection with problems not categorised under regular courier status</p><p>`EXPIRED_DOCUMENTS` - General account suspension, typically for expired right to work documentation</p><p>`REJECTED` - Applicant did not meet minimum requirements for access to the network</p><p>`WITHDRAWN` - Applicant decided not to proceed with onboarding</p><p>`BANNED` - Courier’s access to the network was revoked following escalation</p><p>`LEFT_NETWORK` - Courier voluntarily left the network</p>',
  })
  .meta({ ref: 'CourierStatus' })

export type CourierStatus = z.infer<typeof CourierStatusSchema>

export const JobStatusSchema = z
  .enum([
    'UNASSIGNED',
    'ASSIGNED_PENDING_ACCEPTED',
    'ASSIGNED',
    'ACCEPTED',
    'PARKING',
    'ARRIVED',
    'ENTERED',
    'COMPLETED',
  ])
  .meta({ description: 'All possible job status during a delivery process.' })
  .meta({ ref: 'JobStatus' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const OrderCancelledSchema = z
  .object({
    cancellationTime: z
      .number()
      .meta({ description: 'Current timestamp for the cancelled order.', examples: [1593444834] })
      .exactOptional(),
    collectJobStatus: JobStatusSchema.meta({
      description: 'The collect job status for the cancelled order.',
    }).exactOptional(),
    courierId: z
      .string()
      .meta({
        description: 'Courier identifier for the cancelled order.',
        examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
      })
      .exactOptional(),
    deliveryId: z
      .string()
      .meta({
        description: 'Deliver identifier for the cancelled order.',
        examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
      })
      .exactOptional(),
    isAlcoholDelivery: z
      .boolean()
      .meta({ description: 'The cancelled order contains alcoholic products when true.' })
      .exactOptional(),
    isCashPayment: z
      .boolean()
      .meta({ description: 'The cancelled order was cash payment when true.' })
      .exactOptional(),
    orderNumber: z
      .string()
      .meta({ description: 'Order number for the cancelled order.', examples: ['10113445'] })
      .exactOptional(),
    restaurantName: z
      .string()
      .meta({ description: 'Restaurant name for the cancelled order.', examples: ['MacDonalds'] })
      .exactOptional(),
  })
  .meta({ description: 'The order cancelled object holds the details of a cancelled order.' })
  .meta({ ref: 'OrderCancelled' })

export type OrderCancelled = z.infer<typeof OrderCancelledSchema>

export const DoNotUseStatusSchema = z
  .enum(['IN_USE', 'NOT_IN_USE', 'UNRESPONSIVE', 'PAUSE_ORDERS', 'CANCELLATION'])
  .meta({ description: 'The usability status of a courier' })
  .meta({ ref: 'DoNotUseStatus' })

export type DoNotUseStatus = z.infer<typeof DoNotUseStatusSchema>

export const SyncFlexStateTypeSchema = z
  .enum(['CODE_RED', 'OPEN', 'SEEKING', 'CLOSED'])
  .meta({
    description:
      '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
  })
  .meta({ ref: 'SyncFlexStateType' })

export type SyncFlexStateType = z.infer<typeof SyncFlexStateTypeSchema>

export const CourierZoneFlexStateSchema = z
  .object({
    deliveryZoneId: z
      .string()
      .meta({
        description: 'Delivery zone identifier for flex state.',
        examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
      })
      .exactOptional(),
    deliveryZoneName: z
      .string()
      .meta({ description: 'Delivery zone name for flex state.', examples: ['Winnipeg SW'] })
      .exactOptional(),
    flexAvailable: z
      .boolean()
      .meta({ description: 'Flex states are enabled when true' })
      .exactOptional(),
    flexStateType: SyncFlexStateTypeSchema.meta({
      description:
        '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
    }).exactOptional(),
  })
  .meta({
    description:
      'The courier zone flex state object, contains the flex state type and the flex availability status for a given delivery zone.',
  })
  .meta({ ref: 'CourierZoneFlexState' })

export type CourierZoneFlexState = z.infer<typeof CourierZoneFlexStateSchema>

export const FeesSchema = z
  .object({
    bonuses: z
      .array(BonusSummarySchema)
      .length(1)
      .meta({
        description:
          'List of bonuses that may be granted to the courier under specific situations.',
      })
      .exactOptional(),
    deliveryFee: z
      .number()
      .meta({ description: 'Delivery fee paid by the customer', examples: [500] })
      .exactOptional(),
    driveScoreSubsidy: z
      .number()
      .meta({ description: 'Drive score subsidy paid to courier', examples: [200] })
      .exactOptional(),
    jobPay: z
      .number()
      .meta({
        description:
          'Job pay is the sum of the pay components subsidy, drive score subsidy and delivery fee.',
        examples: [100],
      })
      .exactOptional(),
    reimbursements: z
      .number()
      .meta({
        description:
          'Reimbursements paid to courier. This might occur in the event of an order cancellation, order other refundable reasons.',
        examples: [100],
      })
      .exactOptional(),
    subsidy: z
      .number()
      .meta({ description: 'Skip subsidy paid to courier', examples: [90] })
      .exactOptional(),
    tip: z
      .number()
      .meta({
        description: 'Tip the courier might get from customers when an order is placed',
        examples: [180],
      })
      .exactOptional(),
  })
  .meta({ description: 'The calculated courier payment components.' })
  .meta({ ref: 'Fees' })

export type Fees = z.infer<typeof FeesSchema>

export const JobTypeSchema = z
  .enum(['COLLECT', 'DELIVER'])
  .meta({
    description:
      'The job type classifies the type of job assigned to the courier. When an order is placed by the customer, two jobs are created for the courier, a collect job and a deliver job, basically the courier have to complete both jobs, first the collect job, which is the one where the order is collected from the restaurant and the deliver job as the job of delivering the order to the customer.',
  })
  .meta({ ref: 'JobType' })

export type JobType = z.infer<typeof JobTypeSchema>

export const SyncPaymentTypeSchema = z
  .enum(['PAID', 'UNPAID'])
  .meta({ description: 'The order payment status.' })
  .meta({ ref: 'SyncPaymentType' })

export type SyncPaymentType = z.infer<typeof SyncPaymentTypeSchema>

export const JobDetailsSchema = z
  .object({
    alcoholDelivery: z
      .boolean()
      .meta({ description: 'The order contains alcoholic products when true.' })
      .exactOptional(),
    amount: z
      .number()
      .meta({
        description:
          "The courier's balance regarding the job. When cash orders happen usually the courier pays out of his pocket, that would add credit to him until he's paid in full.",
        examples: [0],
      })
      .exactOptional(),
    courierId: z
      .string()
      .meta({
        description: 'Courier identifier for the job details',
        examples: ['61376a78-12e1-4f11-bba2-2097a65s2d75'],
      })
      .exactOptional(),
    deliveryId: z
      .string()
      .meta({
        description: 'Delivery identifier for the job.',
        examples: ['61376a78-12e1-4f11-bba2-2097a65s2d75'],
      })
      .exactOptional(),
    destination: AddressSchema.meta({
      description: 'The job address complete information.',
    }).exactOptional(),
    distance: z
      .number()
      .meta({ description: 'The distance between the courier location and the job destination.' })
      .exactOptional(),
    fees: FeesSchema.meta({
      description: 'The calculated components of the courier payment for the job.',
    }).exactOptional(),
    groceryDelivery: z
      .boolean()
      .meta({ description: 'The order contains grocery delivery when true.' })
      .exactOptional(),
    jobType: JobTypeSchema.meta({
      description:
        'The job type classifies the type of job assigned to the courier. When an order is placed by the customer, two jobs are created for the courier, a collect job and a deliver job, basically the courier have to complete both jobs, first the collect job, which is the one where the order is collected from the restaurant, finally the deliver job as the job of delivering the order to the customer.',
    }).exactOptional(),
    orderNumber: z
      .string()
      .meta({
        description: 'Incrementing number generated for each particular order.',
        examples: ['10113045'],
      })
      .exactOptional(),
    paymentType: SyncPaymentTypeSchema.meta({
      description: 'The order payment status associated with the job.',
    }).exactOptional(),
    restaurantName: z
      .string()
      .meta({ description: "Restaurant's name.", examples: ['MacDonalds'] })
      .exactOptional(),
    status: JobStatusSchema.meta({
      description: 'All the possible job status that might occur during a delivery process.',
    }).exactOptional(),
    time: z
      .number()
      .meta({ description: 'Job creation time stamp.', examples: [1593444834] })
      .exactOptional(),
  })
  .meta({ description: 'The details of a job which may be assigned to a courier for delivery.' })
  .meta({ ref: 'JobDetails' })

export type JobDetails = z.infer<typeof JobDetailsSchema>

export const OrderAcceptanceTimesSchema = z
  .object({
    currentSystemTimestamp: z
      .number()
      .meta({
        description: 'The time the delivery offer was made to the courier.',
        examples: [1593444834],
      })
      .exactOptional(),
    expirationTimestamp: z
      .number()
      .meta({
        description:
          'The time when the offer to the courier will expire. Usually the courier has 60 seconds to accept a new offer.',
        examples: [1593444834],
      })
      .exactOptional(),
    viewedTimestamp: z
      .number()
      .meta({
        description: 'The time the delivery offer was viewed by the courier',
        examples: [1593444834],
      })
      .exactOptional(),
  })
  .meta({ description: 'The acceptance times used to present the offer to the courier.' })
  .meta({ ref: 'OrderAcceptanceTimes' })

export type OrderAcceptanceTimes = z.infer<typeof OrderAcceptanceTimesSchema>

export const ShiftTypeSchema = z
  .enum(['REGULAR', 'ON_CALL', 'OVERFLOW', 'ALCOHOL_ELIGIBLE', 'UNKNOWN'])
  .meta({ description: 'The types of shifts available for the couriers.' })
  .meta({ ref: 'ShiftType' })

export type ShiftType = z.infer<typeof ShiftTypeSchema>

export const VehicleSchema = z
  .enum(['CAR', 'BICYCLE', 'TRICYCLE', 'VAN', 'TRUCK'])
  .meta({ description: 'All The types of vehicle available.' })
  .meta({ ref: 'Vehicle' })

export type Vehicle = z.infer<typeof VehicleSchema>

export const ShiftSchema = z
  .object({
    deliveryZoneId: z
      .string()
      .meta({
        description: 'Delivery zone id the shift was created for.',
        examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
      })
      .exactOptional(),
    endDate: z
      .number()
      .meta({ description: 'Timestamp for when the shift was ended.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Shift identifier.',
        examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
      })
      .exactOptional(),
    shiftType: ShiftTypeSchema.meta({
      description: 'Type of shift the courier is on',
    }).exactOptional(),
    startDate: z
      .number()
      .meta({ description: 'Timestamp for when the shift was started.' })
      .exactOptional(),
    vehicle: VehicleSchema.meta({ description: 'Type of vehicle on shift' }).exactOptional(),
  })
  .meta({
    description: 'The shift object associated with a courier on a courier sync payload update.',
  })
  .meta({ ref: 'Shift' })

export type Shift = z.infer<typeof ShiftSchema>

export const TopUpPromotionSchema = z
  .object({
    currentAcceptanceRate: z
      .number()
      .meta({
        description: 'The current order acceptance rate calculated for the courier.',
        examples: [9500],
      })
      .exactOptional(),
    requiredAcceptanceRate: z
      .number()
      .meta({
        description:
          'The required acceptance rate the courier should have to be eligible for top up bonus subsidy.',
        examples: [8000],
      })
      .exactOptional(),
    showAcceptanceRate: z
      .boolean()
      .meta({ description: 'Enables showing the courier acceptance rate when true' })
      .exactOptional(),
  })
  .meta({ description: 'The zone profile object for a given delivery zone.' })
  .meta({ ref: 'TopUpPromotion' })

export type TopUpPromotion = z.infer<typeof TopUpPromotionSchema>

export const CourierSyncSchema = z
  .object({
    cancelledOrderSummaries: z
      .array(OrderCancelledSchema)
      .length(1)
      .meta({
        description: 'List with a summary of all the cancelled orders associated with the courier.',
      })
      .exactOptional(),
    checkedInState: CheckedInStateSchema.meta({
      description: 'The state of a courier on a shift. A courier might be checked in or not.',
    }).exactOptional(),
    doNotUseStatus: DoNotUseStatusSchema.meta({
      description: 'The courier usability status.',
    }).exactOptional(),
    earlyCheckoutAvailable: z
      .boolean()
      .meta({
        description: 'The possibility of an early checkout of the shift is available when true.',
      })
      .exactOptional(),
    firstName: z
      .string()
      .meta({
        description:
          'First name of the courier in which the updated sync payload was requested for.',
        examples: ['John'],
      })
      .exactOptional(),
    flexStateForAssignedZones: z
      .array(CourierZoneFlexStateSchema)
      .length(2)
      .meta({
        description:
          'List of flex state types for each delivery zone the courier is currently on a delivery process or have already delivered orders.',
      })
      .exactOptional(),
    isLiveFlexStatesAvailable: z
      .boolean()
      .meta({ description: 'The live flex states are enabled when true.' })
      .exactOptional(),
    jobs: z
      .array(JobDetailsSchema)
      .length(2)
      .meta({ description: 'The list of jobs assigned to the courier.' })
      .exactOptional(),
    lastName: z
      .string()
      .meta({
        description:
          'Last name of the courier in which the updated sync payload was requested for.',
        examples: ['Doe'],
      })
      .exactOptional(),
    localSaveSeconds: z
      .number()
      .meta({
        description:
          'Static value with the amount of seconds the application is supposed to save a fresh courier location. The logic implemented expects the application to save a new location when the elapsed seconds is greater equal than local send seconds.',
        examples: [5],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Name of the courier in which the updated sync payload was requested for.',
        examples: ['John Doe'],
      })
      .exactOptional(),
    orderAcceptanceTimes: OrderAcceptanceTimesSchema.meta({
      description: 'The acceptance times used to present the offer to the courier.',
    }).exactOptional(),
    remainingJobs: z
      .number()
      .meta({ description: 'Amount of remaining jobs assignable to the courier.', examples: [2] })
      .exactOptional(),
    serverGateMeters: z
      .number()
      .meta({
        description:
          'Static value with the distance in meters the application is supposed to send a fresh location to the server. The logic implemented expects the application to send a new location to the server when the distance to the previous location is greater equal than server gate meters.',
        examples: [0],
      })
      .exactOptional(),
    serverSendSeconds: z
      .number()
      .meta({
        description:
          'Static value with the amount of seconds the application is supposed to send a fresh location to the server. The logic implemented expects the application to send a new location to the server when the elapsed seconds is greater equal than server send seconds.',
        examples: [60],
      })
      .exactOptional(),
    shift: ShiftSchema.meta({
      description: 'The shift details in which the courier is signed up for.',
    }).exactOptional(),
    status: CourierStatusSchema.meta({
      description: 'The courier application status.',
    }).exactOptional(),
    timestamp: z
      .number()
      .meta({
        description: 'Current timestamp for the courier sync updated payload.',
        examples: [1593444834],
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description: 'Time zone in which the courier shift was started.',
        examples: ['GMT-6'],
      })
      .exactOptional(),
    topUpPromotion: TopUpPromotionSchema.meta({
      description: 'Calculated top up promotion settings for the courier.',
    }).exactOptional(),
    totalDeliveries: z
      .number()
      .meta({ description: 'Number of deliveries completed by the courier.', examples: [11] })
      .exactOptional(),
  })
  .meta({
    description:
      'The courier sync payload holds the updated values for deliveries, personal information, location and shifts associated with a particular courier.',
  })
  .meta({ ref: 'CourierSync' })

export type CourierSync = z.infer<typeof CourierSyncSchema>

export const CreateAttemptedDeliveryQuerySchema = z
  .object({
    ReasonCode: z
      .enum(['ProblemWithAddress', 'NoAnswer'])
      .meta({ description: 'The reason the attempted delivery event was created' })
      .exactOptional(),
  })
  .meta({ examples: [{ ReasonCode: 'ProblemWithAddress' }] })
  .meta({ ref: 'CreateAttemptedDeliveryQuery' })

export type CreateAttemptedDeliveryQuery = z.infer<typeof CreateAttemptedDeliveryQuerySchema>

export const CreateCancellationQuerySchema = z
  .strictObject({
    comments: z.string().nullable().meta({ description: 'Additional comments' }).exactOptional(),
    reasonCode: z
      .enum([
        'rest_cancelled_customer_requested',
        'rest_cancelled_customer_absent',
        'rest_cancelled_out_of_stock',
        'rest_cancelled_drivers_unavailable',
        'rest_cancelled_fake_order',
        'rest_cancelled_too_busy',
        'rest_cancelled_other',
      ])
      .nullable()
      .meta({ description: 'Reason for order cancellation' })
      .exactOptional(),
  })
  .meta({ ref: 'CreateCancellationQuery' })

export type CreateCancellationQuery = z.infer<typeof CreateCancellationQuerySchema>

export const CreateModifierSchema = z
  .object({ ModifierId: z.string().exactOptional(), Quantity: z.number().exactOptional() })
  .meta({ ref: 'CreateModifier' })

export type CreateModifier = z.infer<typeof CreateModifierSchema>

export const CreateModifierGroupSchema = z
  .object({
    ModifierGroupId: z.string().exactOptional(),
    Modifiers: z.array(CreateModifierSchema).exactOptional(),
  })
  .meta({ ref: 'CreateModifierGroup' })

export type CreateModifierGroup = z.infer<typeof CreateModifierGroupSchema>

export const CreateRemovedIngredientSchema = z
  .object({ Details: z.string().exactOptional() })
  .meta({ ref: 'CreateRemovedIngredient' })

export type CreateRemovedIngredient = z.infer<typeof CreateRemovedIngredientSchema>

export const CreateProductSchema = z
  .object({
    Date: z.string().meta({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' }).exactOptional(),
    ModifierGroups: z.array(CreateModifierGroupSchema).nullable().exactOptional(),
    ProductId: z.string().exactOptional(),
    Quantity: z.number().exactOptional(),
    RemovedIngredients: z.array(CreateRemovedIngredientSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'CreateProduct' })

export type CreateProduct = z.infer<typeof CreateProductSchema>

export const CreateDealGroupSchema = z
  .object({
    DealGroupId: z.string().exactOptional(),
    Products: z.array(CreateProductSchema).exactOptional(),
  })
  .meta({ ref: 'CreateDealGroup' })

export type CreateDealGroup = z.infer<typeof CreateDealGroupSchema>

export const CreateDealSchema = z
  .object({
    Date: z.string().meta({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' }).exactOptional(),
    DealGroups: z.array(CreateDealGroupSchema).exactOptional(),
    ProductId: z.string().exactOptional(),
    Quantity: z.number().exactOptional(),
  })
  .meta({ ref: 'CreateDeal' })

export type CreateDeal = z.infer<typeof CreateDealSchema>

export const CreateGeoLocationSchema = z
  .object({ Latitude: z.number().exactOptional(), Longitude: z.number().exactOptional() })
  .meta({ ref: 'CreateGeoLocation' })

export type CreateGeoLocation = z.infer<typeof CreateGeoLocationSchema>

export const CreateLocationSchema = z
  .object({
    GeoLocation: CreateGeoLocationSchema.nullable()
      .meta({ description: 'Not available across platform yet, but applied for future proofing.' })
      .exactOptional(),
    ZipCode: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateLocation' })

export type CreateLocation = z.infer<typeof CreateLocationSchema>

export const VariationModifierResponseSchema = z
  .object({
    AdditionalPrice: z.number().meta({ description: 'The additional price' }).exactOptional(),
    ModifierGroupId: z.string().meta({ description: 'Id of the modifier group' }).exactOptional(),
    Selected: z
      .boolean()
      .meta({ description: 'Whether this modifier is permitted on this variation' })
      .exactOptional(),
    VariationId: z.string().meta({ description: 'Id of the variation' }).exactOptional(),
    VariationName: z.string().meta({ description: 'Name of the variation' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        AdditionPrice: 12.34,
        ModifierGroupId: '2',
        Selected: true,
        VariationId: '3',
        VariationName: 'Large',
      },
    ],
  })
  .meta({ ref: 'VariationModifierResponse' })

export type VariationModifierResponse = z.infer<typeof VariationModifierResponseSchema>

export const UpdateModifierRequestSchema = z
  .object({
    AdditionPrice: z.number().meta({ description: 'Additional price' }).exactOptional(),
    Id: z.string().meta({ description: 'Id' }).exactOptional(),
    Name: z.string().meta({ description: 'Name' }).exactOptional(),
    Variations: z
      .array(VariationModifierResponseSchema)
      .meta({ description: 'Variations permitted' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateModifierRequest' })

export type UpdateModifierRequest = z.infer<typeof UpdateModifierRequestSchema>

export const UpdateModifierGroupRequestSchema = z
  .object({
    Id: z.string().meta({ description: 'Id' }).exactOptional(),
    Modifiers: z
      .array(UpdateModifierRequestSchema)
      .meta({ description: 'Modifiers within this group' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Name' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateModifierGroupRequest' })

export type UpdateModifierGroupRequest = z.infer<typeof UpdateModifierGroupRequestSchema>

export const UpdateMenuItemVariationRequestSchema = z
  .object({
    Id: z.string().meta({ description: 'Id' }).exactOptional(),
    Name: z.string().meta({ description: 'Name' }).exactOptional(),
    Price: z.number().meta({ description: 'Price' }).exactOptional(),
  })
  .meta({ examples: [{ Id: '12', Name: 'Extra-mega-large', Price: 50 }] })
  .meta({ ref: 'UpdateMenuItemVariationRequest' })

export type UpdateMenuItemVariationRequest = z.infer<typeof UpdateMenuItemVariationRequestSchema>

export const CreateMenuItemRequestSchema = z
  .object({
    Category: CategoryRequestSchema.meta({
      description: 'Category of the Menu Item',
    }).exactOptional(),
    Description: z.string().meta({ description: 'Description of the Menu Item' }).exactOptional(),
    HasAllergens: z
      .boolean()
      .meta({ description: 'Whether the menu item has any allergens' })
      .exactOptional(),
    Labels: z.array(z.string()).meta({ description: 'Labels of the Menu Item' }).exactOptional(),
    Name: z.string().meta({ description: 'Name of the Menu Item' }),
    OptionGroups: z
      .array(UpdateModifierGroupRequestSchema)
      .meta({ description: 'A list of options groups of the Menu Item' })
      .exactOptional(),
    PreferenceGroups: z
      .array(UpdateModifierGroupRequestSchema)
      .meta({ description: 'A list of preference groups of the Menu Item' })
      .exactOptional(),
    ReceiptNumber: z
      .string()
      .meta({ description: 'The Receipt number or kitchen number of the Menu Item' })
      .exactOptional(),
    Variations: z
      .array(UpdateMenuItemVariationRequestSchema)
      .meta({ description: 'Any variations of the Menu Item' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateMenuItemRequest' })

export type CreateMenuItemRequest = z.infer<typeof CreateMenuItemRequestSchema>

export const CreateMessageModelSchema = z
  .object({
    city: z
      .string()
      .nullable()
      .meta({
        description: 'City this order is located in.',
        examples: ['london'],
        deprecated: true,
      })
      .exactOptional(),
    countryCode: z
      .string()
      .nullable()
      .meta({
        description: '2 letter ISO code for the country this ticket is about.',
        examples: ['gb'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Description, main body, of the message to send.',
        examples: ['Scoober Test'],
      }),
    reason: z
      .string()
      .meta({
        description: 'Scoober contact reason for this ticket.',
        examples: ['front_line_reason_food_quality_cold_crushed_spilled'],
      }),
    restaurantId: z
      .string()
      .nullable()
      .meta({ description: 'Restaurant Id of the order.', examples: ['1234567'] })
      .exactOptional(),
    scooberJobId: z
      .string()
      .nullable()
      .meta({ description: 'Scoober job ID, if known.', examples: ['en'] })
      .exactOptional(),
    status: z.string().meta({ description: 'Status of the Zendesk ticket.', examples: ['new'] }),
    subject: z
      .string()
      .meta({ description: 'Subject of the message to send.', examples: ['Scoober Test'] }),
    ticketId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Zendesk ticket ID this message is about.', examples: [1234] }),
  })
  .meta({ description: 'Information needed to create a message for the Scoober ops team' })
  .meta({ ref: 'CreateMessageModel' })

export type CreateMessageModel = z.infer<typeof CreateMessageModelSchema>

export const CreateOffersRequestSchema = z
  .object({
    daysOfWeek: z
      .array(z.enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Days of week to run the offer' })
      .exactOptional(),
    endDate: z.iso
      .date()
      .nullable()
      .meta({ description: 'The date when offer ends' })
      .exactOptional(),
    endTime: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .nullable()
      .meta({ description: 'Timestamp when offer ends during the day' })
      .exactOptional(),
    freeProducts: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ description: 'The unique identifier of the product.' })
            .exactOptional(),
          modifiers: z
            .array(
              z.object({
                modifierId: z
                  .string()
                  .meta({ description: 'The unique identifier of the modifier.' })
                  .exactOptional(),
                quantity: z
                  .int32()
                  .meta({ description: 'The required quantity of the modifier.' })
                  .exactOptional(),
              }),
            )
            .nullable()
            .meta({ description: 'The collection of preselected modifiers for the item.' })
            .exactOptional(),
        }),
      )
      .nullable()
      .meta({ description: 'The product that gets 100% discount applied' })
      .exactOptional(),
    offerDescription: z
      .string()
      .nullable()
      .meta({ description: 'The description of the offer.' })
      .exactOptional(),
    offerTemplateId: z
      .int32()
      .meta({ description: 'Internal id of offer template' })
      .exactOptional(),
    qualifyingProductIds: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'One of those products needed to be included in the collection of products to make offer applicable',
      })
      .exactOptional(),
    qualifyingValue: z
      .object({
        currency: z
          .string()
          .meta({ description: 'Currency code in ISO 4217 format' })
          .exactOptional(),
        value: z.int32().meta({ description: 'Smallest unit of local currency' }).exactOptional(),
      })
      .nullable()
      .meta({ description: 'Minimum qualifying value for offer to be applied' })
      .exactOptional(),
    startDate: z.iso
      .date()
      .nullable()
      .meta({ description: 'The date when offer starts' })
      .exactOptional(),
    startTime: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .nullable()
      .meta({ description: 'Timestamp when offer starts during the day' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateOffersRequest' })

export type CreateOffersRequest = z.infer<typeof CreateOffersRequestSchema>

export const CreateOrderDetailsSchema = z
  .object({ Location: CreateLocationSchema.exactOptional() })
  .meta({ ref: 'CreateOrderDetails' })

export type CreateOrderDetails = z.infer<typeof CreateOrderDetailsSchema>

export const CreateRequestSchema = z
  .object({
    Deals: z
      .array(CreateDealSchema.meta({ description: 'Individual deal to added to new basket.' }))
      .nullable()
      .meta({ description: 'All deals to added to new basket.' })
      .exactOptional(),
    MenuGroupId: z.string().exactOptional(),
    OrderDetails: CreateOrderDetailsSchema.meta({
      description: 'Information needed to allow an order to be placed on a basket.',
    }).exactOptional(),
    Products: z
      .array(
        CreateProductSchema.meta({ description: 'Individual product to added to new basket.' }),
      )
      .nullable()
      .meta({ description: 'All products to added to new basket.' })
      .exactOptional(),
    RestaurantSeoName: z
      .string()
      .nullable()
      .meta({
        description:
          'A unique per tenant identifier for a restaurant used for external operations.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request object for creating a basket.' })
  .meta({ ref: 'CreateRequest' })

export type CreateRequest = z.infer<typeof CreateRequestSchema>

export const CreateRestaurantCompensationQuerySchema = z
  .object({
    Comments: z
      .string()
      .meta({ description: 'Any other comments to add to the request' })
      .exactOptional(),
    ReasonCode: z
      .enum(['NotSet', 'BeingPrepared', 'OnItsWay', 'Delivered', 'Unknown'])
      .meta({ description: 'The reason why compensation is due' })
      .exactOptional(),
  })
  .meta({ examples: [{ Comments: 'Driver had just left the restaurant', ReasonCode: 'OnItsWay' }] })
  .meta({ ref: 'CreateRestaurantCompensationQuery' })

export type CreateRestaurantCompensationQuery = z.infer<
  typeof CreateRestaurantCompensationQuerySchema
>

export const CreateSupportTicketRequestSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'The message with the support details' })
      .exactOptional(),
    subject: z.string().meta({ description: 'Subject of the ticket' }).exactOptional(),
    type: z.string().meta({ description: 'Type the ticket belongs to' }).exactOptional(),
  })
  .meta({
    description: 'Request containing support ticket information',
    examples: [
      {
        message: 'Change weekly budget',
        subject: 'Top Placement - Interest',
        type: 'top_placement__interest',
      },
    ],
  })
  .meta({ ref: 'CreateSupportTicketRequest' })

export type CreateSupportTicketRequest = z.infer<typeof CreateSupportTicketRequestSchema>

export const CreateTicketModelSchema = z
  .object({
    city: z
      .string()
      .nullable()
      .meta({
        description: 'City of the delivery in question of this ticket.',
        examples: ['london'],
      })
      .exactOptional(),
    country: z
      .string()
      .nullable()
      .meta({
        description:
          '2 letter ISO code of the country this pertains to. Will be inferred from queried API.',
        examples: ['gb'],
      })
      .exactOptional(),
    courier: z
      .string()
      .nullable()
      .meta({ description: 'Courier who created this query.', examples: ['scoober'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description (main body) of the ticket.', examples: ['Scoober Test'] }),
    externalId: z
      .string()
      .meta({
        description:
          'We will note this as incident/ticket/query ID used by the calling party and include it for their future reference.',
        examples: ['slack:1'],
      }),
    language: z
      .string()
      .nullable()
      .meta({
        description:
          '2 letter ISO code of the language for the ticket. Will be inferred from queried API.',
        examples: ['en'],
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description: 'Scoober reason code for the creation of this ticket.',
        examples: ['delivery__spilled_food'],
      }),
    requesterEmail: z
      .string()
      .nullable()
      .meta({
        description: 'Ticket requester e-mail address.',
        examples: ['requester@scoober.com'],
      })
      .exactOptional(),
    requesterName: z
      .string()
      .nullable()
      .meta({ description: 'Ticket requester name.', examples: ['scoober'] })
      .exactOptional(),
    responseUrl: z
      .string()
      .meta({
        description: 'Where should we respond to with progress on this request?',
        examples: ['https://zenbox-api.bob.external.tkwy-staging.io/ticket/response'],
      }),
    scooberJobId: z
      .string()
      .nullable()
      .meta({ description: 'Scoober job ID for this order.', examples: ['1234'] })
      .exactOptional(),
    senderType: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Scoober transmits a sender type value.', examples: [['internal']] })
      .exactOptional(),
    status: z
      .string()
      .nullable()
      .meta({
        description:
          'Ticket status to set on creation of this ticket. Possible values: New, pending, solved.',
        examples: ['new'],
      })
      .exactOptional(),
    subject: z.string().meta({ description: 'Subject of the ticket.', examples: ['Scoober Test'] }),
  })
  .meta({
    description:
      'Information needed to create a ticket on the Just Eat Zendesk instance for a Scoober delivery support incident',
  })
  .meta({ ref: 'CreateTicketModel' })

export type CreateTicketModel = z.infer<typeof CreateTicketModelSchema>

export const CurrentUserResponseSchema = z
  .object({
    accountType: z
      .enum(['Registered', 'Guest'])
      .meta({ description: 'The account type of the consumer.' })
      .exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({ description: "The consumer's email address." })
      .exactOptional(),
    firstName: z
      .string()
      .nullable()
      .meta({ description: "The consumer's first name." })
      .exactOptional(),
    globalUserId: z
      .string()
      .nullable()
      .meta({ description: 'Global identifier for consumer and tenant.' })
      .exactOptional(),
    lastName: z
      .string()
      .nullable()
      .meta({ description: "The consumer's last name." })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        accountType: 'Registered',
        email: 'example@just-eat.com',
        firstName: 'Bob',
        globalUserId: '8It2lEaJjG82nJtxO00Iab0CoF0=',
        lastName: 'Smith',
      },
    ],
  })
  .meta({ ref: 'CurrentUserResponse' })

export type CurrentUserResponse = z.infer<typeof CurrentUserResponseSchema>

export const CustomerOrderDetailsErrorTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'CustomerOrderDetailsErrorType' })

export type CustomerOrderDetailsErrorType = z.infer<typeof CustomerOrderDetailsErrorTypeSchema>

export const CustomerOrderDetailsErrorResponseSchema = z
  .object({
    ErrorType: CustomerOrderDetailsErrorTypeSchema.meta({
      description: 'Value of the error thrown',
    }).exactOptional(),
    Exceptions: z
      .array(z.string())
      .meta({ description: 'List of exceptions thrown during the request' })
      .exactOptional(),
    Message: z
      .string()
      .meta({ description: 'Detailed message on the error thrown' })
      .exactOptional(),
  })
  .meta({
    description: 'The error object returned when an operation fails',
    examples: [
      {
        ErrorType: 'OrderTimeNotFound',
        Exceptions: [],
        Message: 'Order Time not found for Basket example-basket-id',
      },
    ],
  })
  .meta({ ref: 'CustomerOrderDetailsErrorResponse' })

export type CustomerOrderDetailsErrorResponse = z.infer<
  typeof CustomerOrderDetailsErrorResponseSchema
>

export const CustomisationResponseSchema = z
  .object({
    config: z
      .object({
        liveChatEnabled: z
          .boolean()
          .meta({ description: 'Should we enable Live Chat' })
          .exactOptional(),
        personalisedHelpEnabled: z
          .boolean()
          .meta({ description: 'Should we show Personalised Help' })
          .exactOptional(),
      })
      .exactOptional(),
    experimentEvents: z
      .array(ExperimentEventSchema)
      .meta({ description: 'list of experiments running for this client' })
      .exactOptional(),
    helpSessionId: z
      .string()
      .meta({ description: 'Unique id for this help session' })
      .exactOptional(),
    personalisation: z
      .object({
        callRestaurantAction: HelpActionSchema.exactOptional(),
        dataLayer: z
          .any()
          .meta({ description: 'Key/values to be passed to analytics' })
          .exactOptional(),
        orderActions: z
          .array(HelpActionSchema)
          .meta({ description: 'Actions pertaining to the order' })
          .exactOptional(),
        topLevelActions: z
          .array(HelpActionSchema)
          .meta({ description: 'Top-level actions not necessarily pertaining to the order' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CustomisationResponse' })

export type CustomisationResponse = z.infer<typeof CustomisationResponseSchema>

export const CustomisationResponseWebSchema = z
  .object({
    config: z
      .object({
        liveChatEnabled: z
          .boolean()
          .meta({ description: 'Should we enable Live Chat' })
          .exactOptional(),
        personalisedHelpEnabled: z
          .boolean()
          .meta({ description: 'Should we show Personalised Help' })
          .exactOptional(),
      })
      .meta({ description: 'General config / feature toggles' })
      .exactOptional(),
    helpSessionId: z
      .string()
      .meta({ description: 'Unique id for this help session' })
      .exactOptional(),
    order: z
      .object({
        friendlyReference: z
          .string()
          .meta({ description: 'Friendly order id.  Usually numeric' })
          .exactOptional(),
        id: z.string().meta({ description: 'Alphanumeric order id' }).exactOptional(),
        status: z
          .object({
            dateText: z
              .string()
              .meta({ description: 'The date / time to display to the customer' })
              .exactOptional(),
            isActive: z.boolean().meta({ description: 'Is this an active order?' }).exactOptional(),
            isFinishedWithNegativeOutcome: z
              .boolean()
              .meta({ description: 'Is this order in a final, unhappy (e.g. Cancelled) state?' })
              .exactOptional(),
            isFinishedWithPositiveOutcome: z
              .boolean()
              .meta({ description: 'Is this order in a final, happy, state?' })
              .exactOptional(),
            isForDelivery: z
              .boolean()
              .meta({ description: 'Is this a delivery order (as opposed to collection)?' })
              .exactOptional(),
            preAcceptance: z
              .boolean()
              .meta({ description: 'Is this order still awaiting acceptance from a restaurant?' })
              .exactOptional(),
            preamble: z
              .string()
              .meta({ description: "Friendly 'preamble' text to display to the customer" })
              .exactOptional(),
            statusText: z
              .string()
              .meta({ description: 'Friendly text to display to the customer' })
              .exactOptional(),
            value: z
              .string()
              .meta({ description: 'The consumer status of the order' })
              .exactOptional(),
          })
          .meta({ description: 'Information related to the status of the order' })
          .exactOptional(),
      })
      .meta({ description: "The customer's most recent or specified order" })
      .exactOptional(),
    personalisation: z
      .object({
        callRestaurantAction: HelpActionSchema.meta({
          description: 'Action to call the restaurant, if possible at this time',
        }).exactOptional(),
        dataLayer: z
          .any()
          .meta({ description: 'Key/values to be passed to analytics' })
          .exactOptional(),
        orderActions: z
          .array(HelpActionSchema)
          .meta({ description: 'Actions pertaining to the order' })
          .exactOptional(),
        topLevelActions: z
          .array(HelpActionSchema)
          .meta({ description: 'Top-level actions not necessarily pertaining to the order' })
          .exactOptional(),
      })
      .meta({ description: 'The actions that are relevant to this customer / order' })
      .exactOptional(),
    restaurant: z
      .object({
        name: z.string().meta({ description: 'Name of the restaurant' }).exactOptional(),
        telephone: z
          .string()
          .meta({ description: "Restaurant's telephone number" })
          .exactOptional(),
        thumbnail: z
          .string()
          .meta({ description: "URI for the restaurant's thumbnail image" })
          .exactOptional(),
      })
      .meta({ description: 'The restaurant of the most recent or specified order' })
      .exactOptional(),
    user: z
      .object({
        isLoggedIn: z
          .boolean()
          .meta({ description: 'Is the user currently logged in?' })
          .exactOptional(),
        name: z.string().meta({ description: "The user's name" }).exactOptional(),
      })
      .meta({ description: 'The current user' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CustomisationResponseWeb' })

export type CustomisationResponseWeb = z.infer<typeof CustomisationResponseWebSchema>

export const DayOfWeekSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
  ])
  .meta({ description: '' })
  .meta({ ref: 'DayOfWeek' })

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const DealItemVariationSchema = z
  .object({
    additionPrice: z
      .number()
      .meta({
        description:
          'Selecting this modifier will increase the base price of the variation by this amount in the minor unit of the currency.',
      })
      .exactOptional(),
    dealItemVariationId: z
      .string()
      .meta({ description: 'A referenced variation id that can be a part of a deal group.' })
      .exactOptional(),
    maxChoices: z
      .int32()
      .meta({
        description:
          'The maximum number of times this deal item variation can be chosen within a given deal group.',
      })
      .exactOptional(),
    minChoices: z
      .int32()
      .meta({
        description:
          'The minimum number of times this deal item variation can be chosen within a given deal group.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [{ additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 }],
  })
  .meta({ ref: 'DealItemVariation' })

export type DealItemVariation = z.infer<typeof DealItemVariationSchema>

export const DeliveryDriverInfoSchema = z
  .strictObject({
    arrivalTimeAtRestaurant: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The ISO-8601 datetime arrival time of the driver' })
      .exactOptional(),
    deliveryState: z
      .enum(['Accepted', 'TransmissionFailed'])
      .nullable()
      .meta({ description: 'Current state of the delivery' })
      .exactOptional(),
    driverContactNumber: z
      .string()
      .nullable()
      .meta({ description: "The driver's contact telephone number" })
      .exactOptional(),
    driverName: z
      .string()
      .nullable()
      .meta({ description: "The driver's first name" })
      .exactOptional(),
    dynamicArrivalEstimate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The ISO-8601 datetime dynamic estimated arrival of the driver' })
      .exactOptional(),
    estimatedArrivalTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The ISO-8601 datetime estimated arrival of the driver' })
      .exactOptional(),
  })
  .meta({ ref: 'DeliveryDriverInfo' })

export type DeliveryDriverInfo = z.infer<typeof DeliveryDriverInfoSchema>

export const DeliveryFeeSchema = z
  .object({
    deliveryCharge: z
      .object({
        currency: z
          .string()
          .meta({ description: 'Currency code in ISO 4217 format' })
          .exactOptional(),
        value: z.int32().meta({ description: 'Smallest unit of local currency' }).exactOptional(),
      })
      .meta({ description: 'base delivery charge for a given zone' })
      .exactOptional(),
    freeDelivery: z
      .object({
        currency: z
          .string()
          .meta({ description: 'Currency code in ISO 4217 format' })
          .exactOptional(),
        value: z.int32().meta({ description: 'Smallest unit of local currency' }).exactOptional(),
      })
      .meta({ description: 'Free delivery over order price' })
      .exactOptional(),
    minimumOrder: z
      .object({
        currency: z
          .string()
          .meta({ description: 'Currency code in ISO 4217 format' })
          .exactOptional(),
        value: z.int32().meta({ description: 'Smallest unit of local currency' }).exactOptional(),
      })
      .meta({ description: 'Minimum order value' })
      .exactOptional(),
    smallOrderCharge: z
      .object({
        currency: z
          .string()
          .meta({ description: 'Currency code in ISO 4217 format' })
          .exactOptional(),
        value: z.int32().meta({ description: 'Smallest unit of local currency' }).exactOptional(),
      })
      .meta({
        description: 'delivery charge for orders that has order value less then `minimumOrder`',
      })
      .exactOptional(),
    zoneId: z.string().meta({ description: 'Id of assigned zone' }).exactOptional(),
    zoneName: z.string().meta({ description: 'Name of assigned zone' }).exactOptional(),
  })
  .meta({ ref: 'DeliveryFee' })

export type DeliveryFee = z.infer<typeof DeliveryFeeSchema>

export const DeliveryZoneSchema = z
  .object({
    deliveryMinutes: z
      .int32()
      .meta({ description: 'geographical zone generated by SKIP, based on delivery minutes.' })
      .exactOptional(),
    unboundedZone: z
      .object({
        coordinates: z
          .array(
            z.object({
              coordinates: z
                .array(
                  z.object({
                    latitude: z
                      .number()
                      .meta({ description: 'geographical point latitude' })
                      .exactOptional(),
                    longitude: z
                      .number()
                      .meta({ description: 'geographical point longitude' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'geographical coordinates of linear ring' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'geographical polygon https://tools.ietf.org/html/rfc7946#section-3.1.4. It might consist from multiple linear rings',
          })
          .exactOptional(),
      })
      .meta({ description: 'json representation of delivery zone' })
      .exactOptional(),
    zoneId: z.string().meta({ description: 'id of the zone' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DeliveryZone' })

export type DeliveryZone = z.infer<typeof DeliveryZoneSchema>

export const VoucherTypeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Type of voucher' })
  .meta({ ref: 'VoucherType' })

export type VoucherType = z.infer<typeof VoucherTypeSchema>

export const DiscountSchema = z
  .strictObject({
    Amount: z.number().meta({ description: 'The amount of discount' }).exactOptional(),
    VoucherType: VoucherTypeSchema.meta({ description: 'The type of discount' }).exactOptional(),
  })
  .meta({ ref: 'Discount' })

export type Discount = z.infer<typeof DiscountSchema>

export const DiscoveryResponseAvailabilitySchema = z
  .object({
    availableFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Date and time the restaurant is available from. Format - 'yyyy-dd-MMTHH:mm:ssZ'",
      })
      .exactOptional(),
  })
  .meta({ ref: 'DiscoveryResponseAvailability' })

export type DiscoveryResponseAvailability = z.infer<typeof DiscoveryResponseAvailabilitySchema>

export const DiscoveryResponseAvailabilitiesSchema = z
  .object({
    canPreOrder: z
      .boolean()
      .meta({ description: 'If the restaurant is in a pre order state' })
      .exactOptional(),
    isOpen: z
      .boolean()
      .meta({
        description:
          'If the restaurant is in an open state. This also assumes it is accepting orders',
      })
      .exactOptional(),
    nextAvailability: DiscoveryResponseAvailabilitySchema.meta({
      description: 'When the restaurant is next available',
    }).exactOptional(),
    serviceType: z
      .enum(['Unknown', 'Delivery', 'Collection'])
      .meta({ description: 'The type of service the restaurant availability is' })
      .exactOptional(),
  })
  .meta({ ref: 'DiscoveryResponseAvailabilities' })

export type DiscoveryResponseAvailabilities = z.infer<typeof DiscoveryResponseAvailabilitiesSchema>

export const DiscoveryResponseCuisineSchema = z
  .object({
    name: z.string().meta({ description: 'Display name of the cuisine' }).exactOptional(),
    seoName: z
      .string()
      .meta({ description: 'Sanitized name of the cuisine, compatible with URLs' })
      .exactOptional(),
  })
  .meta({ ref: 'DiscoveryResponseCuisine' })

export type DiscoveryResponseCuisine = z.infer<typeof DiscoveryResponseCuisineSchema>

export const DiscoveryResponseItemSchema = z
  .object({
    availabilities: z
      .array(DiscoveryResponseAvailabilitiesSchema)
      .meta({ description: 'Availabilities of the restaurant' })
      .exactOptional(),
    cuisines: z
      .array(DiscoveryResponseCuisineSchema)
      .meta({ description: 'Cuisines of the restaurant' })
      .exactOptional(),
    name: z.string().meta({ description: 'Display name of the restaurant' }).exactOptional(),
    restaurantId: z.string().meta({ description: 'Id of the restaurant' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DiscoveryResponseItem' })

export type DiscoveryResponseItem = z.infer<typeof DiscoveryResponseItemSchema>

export const DiscoveryResponseSchema = z
  .object({
    searchResults: z
      .array(DiscoveryResponseItemSchema)
      .meta({ description: 'Restaurants serving the requested area' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DiscoveryResponse' })

export type DiscoveryResponse = z.infer<typeof DiscoveryResponseSchema>

export const DueTimeChangeSchema = z
  .strictObject({
    newTimeDue: z.iso
      .datetime({ offset: true })
      .meta({ description: 'New DateTime of the order due in ISO 8601 format' })
      .exactOptional(),
  })
  .meta({ ref: 'DueTimeChange' })

export type DueTimeChange = z.infer<typeof DueTimeChangeSchema>

export const EposStateSchema = z
  .enum(['None', 'Failed', 'FailedAcknowledged', 'FailedDismissed'])
  .meta({ description: 'Current state of sending Order to EPOS system' })
  .meta({ ref: 'EposState' })

export type EposState = z.infer<typeof EposStateSchema>

export const ExperimentContextSchema = z
  .object({
    Client: z
      .enum(['Web', 'Android', 'iOS', 'Mobile', 'All', 'Test'])
      .meta({ description: 'Type of client making the request.' })
      .exactOptional(),
    ClientVersion: z
      .string()
      .meta({ description: 'The version of the experiment client.' })
      .exactOptional(),
    Culture: z.string().meta({ description: 'Culture of the request.' }).exactOptional(),
    IsBetaClient: z.boolean().meta({ description: 'Client is a beta instance.' }).exactOptional(),
    UserAgent: z.string().meta({ description: 'Browser user agent.' }).exactOptional(),
    UserBucket: z
      .uuid()
      .meta({
        description: 'Representation of how the user has been partitioned into experiments.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ExperimentContext' })

export type ExperimentContext = z.infer<typeof ExperimentContextSchema>

export const ExperimentErrorResponseSchema = z
  .object({ Message: z.string().exactOptional() })
  .meta({ description: 'The error object returned when an operation fails' })
  .meta({ ref: 'ExperimentErrorResponse' })

export type ExperimentErrorResponse = z.infer<typeof ExperimentErrorResponseSchema>

export const ExperimentResultResponseSchema = z
  .object({
    AssociatedTicket: z
      .string()
      .meta({ description: 'Associated jira experiment ticket.' })
      .exactOptional(),
    Name: z.string().meta({ description: 'The experiment name.' }).exactOptional(),
    ParentTicket: z
      .string()
      .meta({ description: 'Parent jira experiment ticket.' })
      .exactOptional(),
    Partition: z.string().meta({ description: 'Experiment partition.' }).exactOptional(),
    Version: z.int32().meta({ description: 'Version number of the experiment.' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        AssociatedTicket: 'EX-1234',
        Name: 'webexperiment',
        ParentTicket: 'EX-123',
        Partition: 'variant1',
        Version: 2,
      },
    ],
  })
  .meta({ ref: 'ExperimentResultResponse' })

export type ExperimentResultResponse = z.infer<typeof ExperimentResultResponseSchema>

export const ExperimentResultsResponseSchema = z
  .object({
    Active: z
      .record(z.string(), ExperimentResultResponseSchema)
      .meta({ description: 'The active (enabled) experiments.', readOnly: true })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ExperimentResultsResponse' })

export type ExperimentResultsResponse = z.infer<typeof ExperimentResultsResponseSchema>

export const ExternalSearchResponseSchema = z
  .object({
    Restaurants: z
      .array(
        z.object({
          Address: z
            .object({
              City: z.string().exactOptional(),
              FirstLine: z.string().exactOptional(),
              Latitude: z.number().exactOptional(),
              Longitude: z.number().exactOptional(),
              Postcode: z.string().exactOptional(),
            })
            .exactOptional(),
          DeliveryEtaMinutes: z
            .object({
              Approximate: z.number().exactOptional(),
              RangeLower: z.number().exactOptional(),
              RangeUpper: z.number().exactOptional(),
            })
            .exactOptional(),
          DriveDistance: z.number().exactOptional(),
          DriveInfoCalculated: z.boolean().exactOptional(),
          Id: z.number().exactOptional(),
          IsOpenNow: z.boolean().exactOptional(),
          IsOpenNowForDelivery: z.boolean().exactOptional(),
          Name: z.string().exactOptional(),
          UniqueName: z.string().exactOptional(),
          Url: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ExternalSearchResponse' })

export type ExternalSearchResponse = z.infer<typeof ExternalSearchResponseSchema>

export const ServiceTypeFeeConfigurationSchema = z
  .object({
    amount: z
      .number()
      .meta({
        description:
          'The value to apply to the basket for this Fee in the smallest unit of currency',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Distinct values which are configured for a particular service type',
    examples: [{ amount: 5 }],
  })
  .meta({ ref: 'ServiceTypeFeeConfiguration' })

export type ServiceTypeFeeConfiguration = z.infer<typeof ServiceTypeFeeConfigurationSchema>

export const FeeSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'A description of what the Fee is' })
      .exactOptional(),
    serviceTypes: z
      .object({
        collection: ServiceTypeFeeConfigurationSchema.meta({
          description: 'Configuration of the fee for the collection service type',
        }).exactOptional(),
        default: ServiceTypeFeeConfigurationSchema.meta({
          description:
            'Configuration of the fee for any service type which is not explicitly configured',
        }).exactOptional(),
        delivery: ServiceTypeFeeConfigurationSchema.meta({
          description: 'Configuration of the fee for the delivery service type',
        }).exactOptional(),
      })
      .meta({
        description:
          'Contains Service type specific fee values. If set, default can be used to apply a fee to as yet unspecified service types',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Fee' })

export type Fee = z.infer<typeof FeeSchema>

export const TextAndActionsStepSchema = z
  .intersection(
    FlowStepBaseSchema,
    z.object({
      actions: z
        .array(HelpActionSchema)
        .meta({ description: 'Array of actions (i.e. buttons)' })
        .exactOptional(),
      body: z
        .array(z.string())
        .meta({ description: 'Array of paragraphs for body text' })
        .exactOptional(),
      header: z.string().meta({ description: 'Display header' }).exactOptional(),
    }),
  )
  .meta({ description: "'Default' flow step, consisting of text and next-step actions" })
  .meta({ ref: 'TextAndActionsStep' })

export type TextAndActionsStep = z.infer<typeof TextAndActionsStepSchema>

export const ItemSelectionStepSchema = z
  .intersection(
    FlowStepBaseSchema,
    z.object({
      actions: z
        .array(HelpActionSchema)
        .meta({ description: 'Array of actions (i.e. buttons)' })
        .exactOptional(),
      body: z
        .array(z.string())
        .meta({ description: 'Array of paragraphs for body text' })
        .exactOptional(),
      header: z.string().meta({ description: 'Display header' }).exactOptional(),
      items: z
        .array(
          z.object({
            id: z.string().meta({ description: 'Unique id of item' }).exactOptional(),
            name: z.string().meta({ description: 'Name of item' }).exactOptional(),
            price: z.string().meta({ description: 'Formatted price of item' }).exactOptional(),
          }),
        )
        .meta({ description: 'Array of items in order to choose from' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Flow step used for selecting problematic items' })
  .meta({ ref: 'ItemSelectionStep' })

export type ItemSelectionStep = z.infer<typeof ItemSelectionStepSchema>

export const RequestCsatStepSchema = z
  .intersection(
    FlowStepBaseSchema,
    z.object({
      quitFlowAction: HelpActionSchema.meta({
        description: 'Action to close flow without giving CSAT',
      }).exactOptional(),
    }),
  )
  .meta({ description: 'Flow step used for asking if customer was satisfied with flow' })
  .meta({ ref: 'RequestCsatStep' })

export type RequestCsatStep = z.infer<typeof RequestCsatStepSchema>

export const LateOrderUpdateReceivedStepSchema = z
  .intersection(
    FlowStepBaseSchema,
    z.object({
      actions: z
        .array(HelpActionSchema)
        .meta({ description: 'Array of actions (i.e. buttons)' })
        .exactOptional(),
      header: z.string().meta({ description: 'Display header' }).exactOptional(),
      message: z.string().meta({ description: 'Message from restaurant' }).exactOptional(),
      messageHeader: z
        .string()
        .meta({ description: 'Header for the message from restaurant' })
        .exactOptional(),
      newDueDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'New expected due date' })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      "Flow step used to display the restaurant's response to a customer's Late Order update request",
  })
  .meta({ ref: 'LateOrderUpdateReceivedStep' })

export type LateOrderUpdateReceivedStep = z.infer<typeof LateOrderUpdateReceivedStepSchema>

export const FlowStepSchema = z
  .xor([
    TextAndActionsStepSchema,
    ItemSelectionStepSchema,
    BadItemIssueSelectionStepSchema,
    RequestCsatStepSchema,
    LateOrderUpdateReceivedStepSchema,
  ])
  .meta({ description: 'The possible steps that can be returned as part of flows' })
  .meta({ ref: 'FlowStep' })

export type FlowStep = z.infer<typeof FlowStepSchema>

export const FlowResponseSchema = z
  .object({
    modals: z
      .record(z.string(), FlowStepSchema)
      .meta({ description: 'Dictionary of strings to `FlowStepResponses`' })
      .exactOptional(),
    stepResponse: z
      .object({
        data: FlowStepSchema.exactOptional(),
        type: z
          .enum([
            'TextAndActions',
            'ItemSelection',
            'BadItemIssueSelection',
            'RequestCsat',
            'LateOrderUpdateReceived',
          ])
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'FlowResponse' })

export type FlowResponse = z.infer<typeof FlowResponseSchema>

export const GeneratePresignedFIleUploadUrlRequestSchema = z
  .object({
    fileName: z
      .string()
      .meta({ description: 'The name of file that will be uploaded to the AWS S3 bucket' })
      .exactOptional(),
    fileSizeInBytes: z
      .number()
      .meta({
        description: 'The size of file that will be uploaded to the AWS S3 bucket, in bytes',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request that contains information about file that will be uploaded to an AWS S3 bucket',
    examples: [{ fileName: 'menu.pdf', fileSizeInBytes: 4574745 }],
  })
  .meta({ ref: 'GeneratePresignedFIleUploadUrlRequest' })

export type GeneratePresignedFIleUploadUrlRequest = z.infer<
  typeof GeneratePresignedFIleUploadUrlRequestSchema
>

export const GeneratePresignedFIleUploadUrlResponseSchema = z
  .object({
    fields: z
      .object({
        'Content-Type': z
          .string()
          .meta({ description: 'Content-Type of uploaded file' })
          .exactOptional(),
        Policy: z
          .string()
          .meta({
            description:
              'The Base64 encoded security policy that describes what is permitted in the request',
          })
          .exactOptional(),
        'X-Amz-Algorithm': z
          .string()
          .meta({ description: 'The signing algorithm that you used to calculate the signature.' })
          .exactOptional(),
        'X-Amz-Credential': z
          .string()
          .meta({
            description:
              'a string of the following form `<aws-access-key-id>/<date>/<aws-region>/<aws-service>/aws4_request`',
          })
          .exactOptional(),
        'X-Amz-Date': z
          .string()
          .meta({ description: 'The date value specified in the ISO8601 formatted string.' })
          .exactOptional(),
        'X-Amz-Security-Token': z
          .string()
          .meta({ description: 'AWS account token' })
          .exactOptional(),
        'X-Amz-Signature': z
          .string()
          .meta({ description: 'The HMACSHA256 hash of the security policy' })
          .exactOptional(),
        bucket: z
          .string()
          .meta({ description: 'Name of the bucket in which file will be uploaded' })
          .exactOptional(),
        key: z
          .string()
          .meta({ description: 'File name that will be obtained after uploading' })
          .exactOptional(),
      })
      .meta({ description: 'Request metadata to make upload to S3 bucket' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The URL of the bucket in which file will be uploaded' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'GeneratePresignedFIleUploadUrlResponse' })

export type GeneratePresignedFIleUploadUrlResponse = z.infer<
  typeof GeneratePresignedFIleUploadUrlResponseSchema
>

export const GeoLocationSchema = z
  .strictObject({
    accuracy: z.number().meta({ description: 'How accurate the location is' }).exactOptional(),
    heading: z.number().meta({ description: 'The direction of travel' }).exactOptional(),
    latitude: z
      .number()
      .nullable()
      .meta({ description: 'The latitude component of the location' })
      .exactOptional(),
    longitude: z
      .number()
      .nullable()
      .meta({ description: 'The longitude component of the location' })
      .exactOptional(),
    speed: z.number().meta({ description: 'The speed of travel' }).exactOptional(),
  })
  .meta({ ref: 'GeoLocation' })

export type GeoLocation = z.infer<typeof GeoLocationSchema>

export const GeometrySchema = z
  .object({
    coordinates: z
      .array(z.number())
      .length(2)
      .meta({ description: 'first element of the array represents longitude, second latitude' })
      .exactOptional(),
    type: z.string().meta({ description: 'type of primitive' }).exactOptional(),
  })
  .meta({
    description: 'Geometry information for consumers location',
    examples: [{ coordinates: [-0.10358, 51.51469], type: 'Point' }],
  })
  .meta({ ref: 'Geometry' })

export type Geometry = z.infer<typeof GeometrySchema>

export const GetAvailableFulfilmentTimesResponseSchema = z
  .object({
    asapAvailable: z
      .boolean()
      .meta({ description: 'If the option to fulfil an order as soon as possible is available.' }),
    times: z
      .array(
        z
          .object({
            from: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Start time represented in ISO 8601 UTC (Zulu Time).' }),
            to: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'End time represented in ISO 8601 UTC (Zulu Time).\n\nThis time can be equal to the from time.\n',
              }),
          })
          .meta({ description: 'A time band for when an order can be fulfilled.' }),
      )
      .min(0)
      .max(576)
      .meta({ description: 'Collection of time bands for when an order can be fulfilled.' }),
  })
  .meta({ ref: 'GetAvailableFulfilmentTimesResponse' })

export type GetAvailableFulfilmentTimesResponse = z.infer<
  typeof GetAvailableFulfilmentTimesResponseSchema
>

export const GetDeliveryFeesResponseSchema = z
  .object({
    deliveryFees: z
      .array(DeliveryFeeSchema)
      .meta({ description: 'restaurant delivery fees' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'GetDeliveryFeesResponse' })

export type GetDeliveryFeesResponse = z.infer<typeof GetDeliveryFeesResponseSchema>

export const GetDeliveryZonesResponseSchema = z
  .object({
    deliveryZones: z
      .array(DeliveryZoneSchema)
      .max(5)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'restaurant delivery zones. Maximum `deliveryZones` response size should be less than 20KB',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'GetDeliveryZonesResponse' })

export type GetDeliveryZonesResponse = z.infer<typeof GetDeliveryZonesResponseSchema>

export const GetSettingsResponseSchema = z
  .object({
    deliveryAreaFeatureState: z
      .enum(['Unreleased', 'Disabled', 'Enabled'])
      .meta({ description: 'Delivery area feature state.' })
      .exactOptional(),
    deliveryFeesFeatureState: z
      .enum(['Unreleased', 'Disabled', 'Enabled'])
      .meta({ description: 'Delivery fees feature state.' })
      .exactOptional(),
    isRestaurantWhiteListed: z
      .boolean()
      .meta({
        description:
          "We are going to use smooth 'delivery fees' feature rollout. So, in the first iteration feature will be available for a several restaurants.",
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        deliveryAreaFeatureState: 'Enabled',
        deliveryFeesFeatureState: 'Unreleased',
        isRestaurantWhiteListed: true,
      },
    ],
  })
  .meta({ ref: 'GetSettingsResponse' })

export type GetSettingsResponse = z.infer<typeof GetSettingsResponseSchema>

type SupportRequestTypeType = { name?: string; subTypes?: SupportRequestTypeType[]; value?: string }

export const SupportRequestTypeSchema: z.ZodType<SupportRequestTypeType> = z
  .object({
    name: z.string().meta({ description: 'Human readable name' }).exactOptional(),
    subTypes: z
      .array(z.lazy(() => SupportRequestTypeSchema))
      .meta({ description: 'Possible sub-types of request' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Type value which will be used for Zendesk ticket as a tag' })
      .exactOptional(),
  })
  .meta({ description: 'Object that represents type/sub-type of request' })
  .meta({ ref: 'SupportRequestType' })

export type SupportRequestType = z.infer<typeof SupportRequestTypeSchema>

export const GetSupportRequestTypesResponseSchema = z
  .array(SupportRequestTypeSchema)
  .meta({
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
  .meta({ ref: 'GetSupportRequestTypesResponse' })

export type GetSupportRequestTypesResponse = z.infer<typeof GetSupportRequestTypesResponseSchema>

export const SupportRequestSchema = z
  .object({
    id: z.string().meta({ description: 'The Id of the request' }).exactOptional(),
    status: z
      .enum(['new', 'open', 'closed', 'pending', 'solved', 'hold', 'deleted'])
      .meta({ description: 'Request status' })
      .exactOptional(),
    subject: z.string().meta({ description: 'Request subject' }).exactOptional(),
    submittedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Request placed date' })
      .exactOptional(),
  })
  .meta({ description: 'Object that represents support request' })
  .meta({ ref: 'SupportRequest' })

export type SupportRequest = z.infer<typeof SupportRequestSchema>

export const GetSupportRequestsResponseSchema = z
  .object({
    paging: z
      .object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The total number of results' })
          .exactOptional(),
      })
      .meta({ description: 'Consists of pagination information' })
      .exactOptional(),
    requests: z
      .array(SupportRequestSchema)
      .meta({ description: 'List of restaurant support requests' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'GetSupportRequestsResponse' })

export type GetSupportRequestsResponse = z.infer<typeof GetSupportRequestsResponseSchema>

export const GiftCardsErrorResponseSchema = z
  .object({ code: z.int32().exactOptional(), codeText: z.string().exactOptional() })
  .meta({ ref: 'GiftCardsErrorResponse' })

export type GiftCardsErrorResponse = z.infer<typeof GiftCardsErrorResponseSchema>

export const GroupTypeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: '' })
  .meta({ ref: 'GroupType' })

export type GroupType = z.infer<typeof GroupTypeSchema>

export const IgnoredRestaurantIdsSchema = z
  .object({
    ignoredRestaurantIds: z
      .array(z.string())
      .meta({
        description: 'A list of restaurant ids that were present in a request but were ignored.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ ignoredRestaurantIds: ['123', '456'] }] })
  .meta({ ref: 'IgnoredRestaurantIds' })

export type IgnoredRestaurantIds = z.infer<typeof IgnoredRestaurantIdsSchema>

export const IngredientsSchema = z
  .strictObject({ name: z.string().meta({ description: 'Name of ingredient' }).exactOptional() })
  .meta({ description: 'List of ingredients', examples: [{ name: 'wasser' }] })
  .meta({ ref: 'Ingredients' })

export type Ingredients = z.infer<typeof IngredientsSchema>

export const InternalServerErrorMarketingResponseSchema = MarketingErrorResponseSchema.meta({
  description: '500 Internal Server Error Returned',
  examples: [
    {
      errors: [{ description: 'Internal Server Error', errorCode: '500' }],
      faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
      message: 'Something has gone wrong, please try again later.',
    },
  ],
}).meta({ ref: 'InternalServerErrorMarketingResponse' })

export type InternalServerErrorMarketingResponse = z.infer<
  typeof InternalServerErrorMarketingResponseSchema
>

export const LateOrderCompensationOptionSchema = z
  .strictObject({
    amount: z
      .number()
      .meta({ description: 'Cost of the option in local currency' })
      .exactOptional(),
    isRecommended: z
      .boolean()
      .meta({ description: 'Whether this option is the recommended option' })
      .exactOptional(),
  })
  .meta({ ref: 'LateOrderCompensationOption' })

export type LateOrderCompensationOption = z.infer<typeof LateOrderCompensationOptionSchema>

export const LateOrderCompensationResponseSchema = z
  .strictObject({
    acceptedAmount: z
      .number()
      .nullable()
      .meta({ description: 'The amount of compensation if accepted' })
      .exactOptional(),
    isAccepted: z
      .boolean()
      .meta({ description: 'Has the late order compensation request been accepted' })
      .exactOptional(),
    rejectedReasonCode: z
      .enum([
        'ExtraItem',
        'StuckInTraffic',
        'BusierThanExpected',
        'BadWeather',
        'UnexpectedProblems',
      ])
      .nullable()
      .meta({ description: 'The rejection reason if not accepted' })
      .exactOptional(),
  })
  .meta({ ref: 'LateOrderCompensationResponse' })

export type LateOrderCompensationResponse = z.infer<typeof LateOrderCompensationResponseSchema>

export const LateOrderCompensationQuerySchema = z
  .strictObject({
    compensationOptions: z
      .array(LateOrderCompensationOptionSchema)
      .nullable()
      .meta({ description: 'List of possible options for compensation' })
      .exactOptional(),
    isViewed: z
      .boolean()
      .meta({ description: 'Has this compensation query been viewed' })
      .exactOptional(),
    queryId: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the late order compensation query' })
      .exactOptional(),
    response: LateOrderCompensationResponseSchema.nullable()
      .meta({ description: 'The restaurants response to the late order compensation query' })
      .exactOptional(),
  })
  .meta({ ref: 'LateOrderCompensationQuery' })

export type LateOrderCompensationQuery = z.infer<typeof LateOrderCompensationQuerySchema>

export const LateOrderCompensationResolutionRequestSchema = z
  .strictObject({
    acceptedAmount: z
      .number()
      .nullable()
      .meta({ description: 'Accepted compensation amount' })
      .exactOptional(),
    isAccepted: z.boolean().meta({ description: 'Is compensation accepted' }).exactOptional(),
    rejectedReasonCode: z
      .enum([
        'ExtraItem',
        'StuckInTraffic',
        'BusierThanExpected',
        'BadWeather',
        'UnexpectedProblems',
      ])
      .nullable()
      .meta({ description: 'Reason code for rejection' })
      .exactOptional(),
  })
  .meta({ ref: 'LateOrderCompensationResolutionRequest' })

export type LateOrderCompensationResolutionRequest = z.infer<
  typeof LateOrderCompensationResolutionRequestSchema
>

export const LateOrderCompensationRestaurantResolutionSchema = z
  .object({
    acceptedAmount: z
      .int()
      .meta({
        description:
          'The monetary amount of compensation granted, in cents/pence. Required when `isAccepted = true`.',
      })
      .exactOptional(),
    isAccepted: z
      .boolean()
      .meta({
        description:
          'Flag to indicate whether a compensation request has been accepted or rejected.',
      })
      .exactOptional(),
    orderId: z
      .string()
      .meta({
        description: 'The ID of the late order compensation request that this response relates to.',
      })
      .exactOptional(),
    rejectedReasonCode: z
      .enum(['BadTraffic', 'BadWeather', 'BusierThanExpected', 'CompensatedWithItem', 'NoReason'])
      .meta({
        description:
          "\n- `BadTraffic` : The driver was stuck in heavy traffic, sorry.\n- `BadWeather` : The bad weather was delaying our deliveries, sorry.\n- `BusierThanExpected` : Our restaurant was busier than we expected.\n- `CompensatedWithItem` : We gave you something from the menu free of charge to make up for it.\n- `NoReason` : We're really sorry your order was late. We hope you enjoyed your food.",
      })
      .exactOptional(),
  })
  .meta({
    examples: [{ acceptedAmount: 500, isAccepted: true, orderId: '69rqfxyfze2gjzf5nusdcw' }],
  })
  .meta({ ref: 'LateOrderCompensationRestaurantResolution' })

export type LateOrderCompensationRestaurantResolution = z.infer<
  typeof LateOrderCompensationRestaurantResolutionSchema
>

export const LateOrderInfoSchema = z
  .strictObject({
    isLateOrder: z.boolean().meta({ description: 'Is there a late order request' }).exactOptional(),
    lateOrderProcessed: z
      .boolean()
      .meta({ description: 'Has the late order request been processed by the restaurant' })
      .exactOptional(),
  })
  .meta({ ref: 'LateOrderInfo' })

export type LateOrderInfo = z.infer<typeof LateOrderInfoSchema>

export const LateOrderRequestSchema = z
  .strictObject({
    additionalMinutesToAdd: z
      .int32()
      .nullable()
      .meta({ description: 'Amount of minutes added' })
      .exactOptional(),
    lateOrderStatus: z
      .enum(['None', 'Preparing', 'OnItsWay', 'Delivered'])
      .nullable()
      .meta({ description: 'Reason to adding minutes' })
      .exactOptional(),
  })
  .meta({ ref: 'LateOrderRequest' })

export type LateOrderRequest = z.infer<typeof LateOrderRequestSchema>

export const LateOrderRestaurantResponseSchema = z
  .object({
    additionalDeliveryTimeToAddMinutes: z
      .int()
      .meta({
        description: 'The amount of time to add to the current delivery estimate in minutes',
      })
      .exactOptional(),
    lateOrderStatus: z
      .enum(['Preparing', 'OnItsWay', 'Delivered'])
      .meta({ description: 'The updated later order query status' })
      .exactOptional(),
  })
  .meta({ ref: 'LateOrderRestaurantResponse' })

export type LateOrderRestaurantResponse = z.infer<typeof LateOrderRestaurantResponseSchema>

export const LegacyTempOfflineStatusSchema = z
  .enum([
    'Unset',
    'None',
    'TempOffline',
    'ClosedToday',
    'ClosedDueToEvent',
    'FailedJctConnection',
    'NoTrOverride',
    'IgnoredOrders',
  ])
  .default('ClosedDueToEvent')
  .meta({
    description:
      '\n- `Unset` : Legacy value meaning online.\n- `None` : Legacy value meaning online.\n- `TempOffline` : The restaurant will go temporarily offline, typically for an undetermined amount of time (no end date).\n- `ClosedToday` : The restaurant will closed for the day and the event will end the next morning.\n- `ClosedDueToEvent` : The restaurant will go offline for an event (e.g. a holiday), these events will typically have an end time.\n- `FailedJctConnection` : The restaurant will go offline due to the POS device losing connection.\n- `NoTrOverride` : The restaurant will go offline for another reason that the restaurant cannot override.\n- `IgnoredOrders` : The restaurant will go offline due to ignoring orders.',
  })
  .meta({ ref: 'LegacyTempOfflineStatus' })

export type LegacyTempOfflineStatus = z.infer<typeof LegacyTempOfflineStatusSchema>

export const OfflineItemsResponseSchema = z
  .object({
    id: z.string().meta({ description: 'Item identifier.' }).exactOptional(),
    nextAvailableAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Time when item(s) will be brought back online (ISO-8601 Date Time UTC).',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'Item type identifier.' }).exactOptional(),
  })
  .meta({
    examples: [{ id: '111', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'variation' }],
  })
  .meta({ ref: 'OfflineItemsResponse' })

export type OfflineItemsResponse = z.infer<typeof OfflineItemsResponseSchema>

export const ListOfOfflineItemsResponseSchema = z
  .object({
    offlineItems: z
      .array(OfflineItemsResponseSchema)
      .meta({ description: 'List of offline items for a given restaurant.' })
      .exactOptional(),
    paging: z
      .object({
        cursors: z
          .object({
            after: z
              .string()
              .meta({
                description:
                  'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Consists of cursors markers used in pagination.' })
          .exactOptional(),
      })
      .meta({ description: 'Consists of pagination information.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ListOfOfflineItemsResponse' })

export type ListOfOfflineItemsResponse = z.infer<typeof ListOfOfflineItemsResponseSchema>

export const LiveMetricsSchema = z
  .object({
    aajlTimestamp: z
      .number()
      .meta({
        description:
          'Timestamp for the average assignable job load retrieved for a given delivery zone.',
        examples: [1585260360000],
      })
      .exactOptional(),
    currentAajl: z
      .number()
      .meta({
        description: 'Average assignable job load retrieved for a given delivery zone.',
        examples: [0.7],
      })
      .exactOptional(),
    marketplaceRank: z
      .number()
      .meta({
        description: 'Current marketplace rank value retrieved for a given delivery zone.',
        examples: [-2],
      })
      .exactOptional(),
    marketplaceRankStatus: z
      .boolean()
      .meta({ description: 'Marketplace On/Off status' })
      .exactOptional(),
    throttlingStatus: z
      .boolean()
      .meta({ description: 'Zone Throttling On/Off status' })
      .exactOptional(),
    zoneThrottling: z
      .number()
      .meta({
        description: 'Current zone throttling value retrieved for a given delivery zone.',
        examples: [15],
      })
      .exactOptional(),
  })
  .meta({ description: 'The live metrics object for a given delivery zone.' })
  .meta({ ref: 'LiveMetrics' })

export type LiveMetrics = z.infer<typeof LiveMetricsSchema>

export const ManufacturerSchema = z
  .object({
    brand: z.string().nullable().meta({ description: 'Brand name' }).exactOptional(),
    city: z.string().nullable().meta({ description: 'City' }).exactOptional(),
    manufacturer: z.string().nullable().meta({ description: 'Manufacturer name' }).exactOptional(),
    origin: z.string().nullable().meta({ description: 'Country' }).exactOptional(),
    postalCode: z.string().nullable().meta({ description: 'Postal Code' }).exactOptional(),
    streetAddress: z.string().nullable().meta({ description: 'Street Address' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Manufacturer' })

export type Manufacturer = z.infer<typeof ManufacturerSchema>

export const MarketingContentResponseSchema = z
  .looseObject({
    selected: z
      .array(z.string())
      .meta({
        description:
          "The set of 'select' properties from the request that meet the following criteria: \n  1) The user has data for the property\n  2) The data for the given user is present in the 'accepted values' specified in the request.",
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        anotherField: 'another value',
        selected: ['subjectLine', 'anotherField'],
        subjectLine: 'humor',
      },
    ],
  })
  .meta({ ref: 'MarketingContentResponse' })

export type MarketingContentResponse = z.infer<typeof MarketingContentResponseSchema>

export const MarketingReportResponseSchema = z
  .record(
    z.string(),
    z.object({
      dataExtractionDateUTC: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The UTC datetime that the report data was extracted from BigQuery' })
        .exactOptional(),
      reportData: z
        .any()
        .nullable()
        .meta({ description: 'Report data as JSON object' })
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'MarketingReportResponse' })

export type MarketingReportResponse = z.infer<typeof MarketingReportResponseSchema>

export const MarketplaceRankSchema = z
  .object({
    aajl: z
      .number()
      .meta({ description: 'Average Assignable Job Load', examples: [1] })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Status of the corresponding rank' }).exactOptional(),
    rank: z
      .number()
      .meta({ description: 'Rank position of Average Assignable Job Load', examples: [-20] })
      .exactOptional(),
  })
  .meta({
    description: 'The marketplace rank object used to build a Ranking for a given delivery zone.',
  })
  .meta({ ref: 'MarketplaceRank' })

export type MarketplaceRank = z.infer<typeof MarketplaceRankSchema>

export const MarketplaceRankingSettingsSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Delivery Zone Id', examples: ['fc71ee27-608f-4223-b2ea-2774eb83c6b4'] })
      .exactOptional(),
    marketplaceRankingStatus: z
      .boolean()
      .meta({ description: 'Marketplace On/Off Status' })
      .exactOptional(),
    ranks: z
      .array(MarketplaceRankSchema)
      .length(9)
      .meta({
        description:
          'Array of marketplace rank objects used to build a Ranking for a given delivery zone.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The marketplace ranking settings object for all endpoints.' })
  .meta({ ref: 'MarketplaceRankingSettings' })

export type MarketplaceRankingSettings = z.infer<typeof MarketplaceRankingSettingsSchema>

export const MarketplaceRankingSettingsListSchema = z
  .object({
    marketplaceRankSettingsList: z
      .array(MarketplaceRankingSettingsSchema)
      .length(3)
      .meta({ description: 'List of Marketplace Ranking Settings' })
      .exactOptional(),
  })
  .meta({ description: 'Marketplace Ranking Settings List' })
  .meta({ ref: 'MarketplaceRankingSettingsList' })

export type MarketplaceRankingSettingsList = z.infer<typeof MarketplaceRankingSettingsListSchema>

export const MenuBaseSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The currency of the items on the menu in ISO 4217 format, i.e. GBP, EUR or AUD',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A top level description for the menu.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the restaurant.' }).exactOptional(),
    restaurantId: z
      .string()
      .meta({ description: 'A unique identifier at tenant level for a given restaurant.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        currency: 'GBP',
        description: 'My excellent menu',
        name: 'My Restaurant',
        restaurantId: '100059',
      },
    ],
  })
  .meta({ ref: 'MenuBase' })

export type MenuBase = z.infer<typeof MenuBaseSchema>

export const MenuItemBaseSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The description of the menu item.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'A unique identifier at menu level for a menu item.' })
      .exactOptional(),
    labels: z
      .array(z.enum(['hot', 'vegetarian', 'alcohol']))
      .min(0)
      .max(3)
      .meta({ description: 'Used to toggle front end icons for the available labels.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the menu item.' }).exactOptional(),
    requireOtherProducts: z
      .boolean()
      .meta({
        description:
          'Cannot be selected as a stand alone item, it has to be ordered with other items. Typically this will apply to menu items within drinks and dessert categories.',
      })
      .exactOptional(),
    type: z
      .enum(['menuItem', 'deal'])
      .meta({ description: 'Indicates whether this is a regular meal item or a deal item.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'MenuItemBase' })

export type MenuItemBase = z.infer<typeof MenuItemBaseSchema>

export const MenuDealGroupBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'A unique identifier at menu level for a deal group.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the deal group.' }).exactOptional(),
    numberOfChoices: z
      .int32()
      .meta({
        description: 'How many deal item variations must be selected to satisfy this deal group.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ id: '23435309-2', name: 'Choose your pizzas', numberOfChoices: 2 }] })
  .meta({ ref: 'MenuDealGroupBase' })

export type MenuDealGroupBase = z.infer<typeof MenuDealGroupBaseSchema>

export const MenuDealGroupSchema = z
  .intersection(
    MenuDealGroupBaseSchema,
    z.object({
      dealItemVariations: z
        .array(DealItemVariationSchema)
        .meta({
          description:
            'The ids of the variations that can be selected in order to satisfy this deal group.',
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'A unique identifier at menu level for a deal group.' })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the deal group.' }).exactOptional(),
      numberOfChoices: z
        .int32()
        .meta({
          description: 'How many deal item variations must be selected to satisfy this deal group.',
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'MenuDealGroup' })

export type MenuDealGroup = z.infer<typeof MenuDealGroupSchema>

export const MenuModifierSchema = z
  .object({
    additionPrice: z
      .number()
      .meta({
        description:
          'Selecting this modifier will increase the base price of the variation by this amount in the minor unit of the currency.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'A unique identifier relative to the menu for a modifier.' })
      .exactOptional(),
    maxChoices: z
      .int32()
      .meta({
        description:
          'The maximum number of times this modifier can be chosen within a given modifier group.',
      })
      .exactOptional(),
    minChoices: z
      .int32()
      .meta({
        description:
          'The minimum number of times this modifier can be chosen within a given modifier group.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the modifier.' }).exactOptional(),
  })
  .meta({
    examples: [
      { additionPrice: 200, id: '854600', maxChoices: 1, minChoices: 0, name: 'Stuffed Crust' },
    ],
  })
  .meta({ ref: 'MenuModifier' })

export type MenuModifier = z.infer<typeof MenuModifierSchema>

export const MenuModifierGroupSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'A unique identifier relative to the menu for a modifier group.' })
      .exactOptional(),
    maxChoices: z
      .int32()
      .meta({
        description:
          'The maximum number of modifiers that must be selected to satisfy this modifier group.',
      })
      .exactOptional(),
    minChoices: z
      .int32()
      .meta({
        description:
          'The minimum number of modifiers that must be selected to satisfy this modifier group.',
      })
      .exactOptional(),
    modifiers: z
      .array(MenuModifierSchema)
      .meta({ description: 'The modifiers that can be selected to satisfy this modifier group.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A name for the modifier group, usually phrased as a question, e.g. Would you like any extras?',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'MenuModifierGroup' })

export type MenuModifierGroup = z.infer<typeof MenuModifierGroupSchema>

export const VariationSchema = z
  .object({
    availabilityIds: z
      .array(z.string())
      .meta({
        description:
          'Maps to an availability item, availabilities determines which days and times the item can be sold.',
      })
      .exactOptional(),
    basePrice: z
      .number()
      .meta({ description: 'The base price of this variation in the minor unit of the currency.' })
      .exactOptional(),
    dealGroupsIds: z
      .array(z.string())
      .meta({ description: 'Maps to the deal groups that are applicable to this variation.' })
      .exactOptional(),
    dealOnly: z
      .boolean()
      .meta({
        description:
          'This flag indicates the variation is only available as part of a deal, the item will not be displayed as a stand alone menu item.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'A unique identifier at menu level for a variation, can be shared with parent menu item id.',
      })
      .exactOptional(),
    kitchenNumber: z
      .string()
      .meta({
        description:
          'Identifies the item with a number on the physical menu that the kitchen understand e.g. on a Chinese menu number 16 could correspond to "BBQ ribs"',
      })
      .exactOptional(),
    modifierGroupsIds: z
      .array(z.string())
      .meta({ description: 'Maps to the modifier groups that are applicable to this variation.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the variation.' }).exactOptional(),
    type: z
      .enum(['noVariation', 'variation'])
      .meta({
        description:
          "Denotes the type of variation, `Variation` if there's multiple variations of the parent `menuitem`, `NoVariation` if there's only one",
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Variation' })

export type Variation = z.infer<typeof VariationSchema>

export const MenuItemSchema = z
  .intersection(
    MenuItemBaseSchema,
    z.object({
      dealGroups: z
        .array(MenuDealGroupSchema)
        .meta({ description: 'A set of deal groups for this menu item.' })
        .exactOptional(),
      imageUrl: z.string().meta({ description: 'A menu item image URL.' }).exactOptional(),
      modifierGroups: z
        .array(MenuModifierGroupSchema)
        .meta({ description: 'A set of modifier groups for this menu item.' })
        .exactOptional(),
      variations: z
        .array(VariationSchema)
        .meta({ description: 'A set of variations of this menu item.' })
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'MenuItem' })

export type MenuItem = z.infer<typeof MenuItemSchema>

export const MenuSchema = z
  .intersection(
    MenuBaseSchema,
    z.object({
      availabilities: z
        .array(AvailabilitySchema)
        .meta({
          description:
            'A set of availabilities that can later be referenced by individual menu items.',
        })
        .exactOptional(),
      categories: z
        .array(CategorySchema)
        .meta({ description: 'A set of categories that appear on the menu.' })
        .exactOptional(),
      items: z
        .array(MenuItemSchema)
        .meta({ description: 'All of the menu items within the menu.' })
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'Menu' })

export type Menu = z.infer<typeof MenuSchema>

export const ModifierResponseSchema = z
  .object({
    AdditionPrice: z.number().meta({ description: 'The additional price' }).exactOptional(),
    DefaultChoices: z
      .int32()
      .meta({ description: 'The default number of options allowed to be selected' })
      .exactOptional(),
    Id: z.string().meta({ description: 'Id of the modifier' }).exactOptional(),
    MaxChoices: z
      .int32()
      .meta({ description: 'The maximum number of options allowed to be selected' })
      .exactOptional(),
    MinChoices: z
      .int32()
      .meta({ description: 'The minimum number of options allowed to be selected' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Name of the modifier' }).exactOptional(),
    RemovePrice: z.number().meta({ description: 'The cost to remove' }).exactOptional(),
    Variations: z
      .array(VariationModifierResponseSchema)
      .meta({ description: 'The variations to which this modifiers applies' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ModifierResponse' })

export type ModifierResponse = z.infer<typeof ModifierResponseSchema>

export const ModifierGroupResponseSchema = z
  .object({
    Id: z.string().meta({ description: 'Id of Modifier Group' }).exactOptional(),
    MaxChoices: z
      .int32()
      .meta({ description: 'The maximum number of options allowed to be selected' })
      .exactOptional(),
    MinChoices: z
      .int32()
      .meta({ description: 'The minimum number of options allowed to be selected' })
      .exactOptional(),
    Modifiers: z
      .array(ModifierResponseSchema)
      .meta({ description: 'A list of modifiers within the group' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Name of Modifier Group' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ModifierGroupResponse' })

export type ModifierGroupResponse = z.infer<typeof ModifierGroupResponseSchema>

export const VariationResponseSchema = z
  .object({
    Id: z.string().meta({ description: 'Id' }).exactOptional(),
    Name: z.string().meta({ description: 'Name' }).exactOptional(),
    OptionGroupIds: z
      .array(z.string())
      .meta({ description: 'List of option group ids applicable to this variation' })
      .exactOptional(),
    PreferenceGroupIds: z
      .array(z.string())
      .meta({ description: 'List of preference group ids applicable to this variation' })
      .exactOptional(),
    Price: z.number().meta({ description: 'Price' }).exactOptional(),
    Type: z.string().meta({ description: 'Type' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        Id: '32',
        Name: 'Large',
        OptionGroupIds: ['1'],
        PreferenceGroupIds: ['12', '32'],
        Price: 12.32,
      },
    ],
  })
  .meta({ ref: 'VariationResponse' })

export type VariationResponse = z.infer<typeof VariationResponseSchema>

export const MenuEditResponseSchema = z
  .object({
    CategoryId: z
      .string()
      .meta({ description: 'Id of the category of the menu item' })
      .exactOptional(),
    CategoryName: z
      .string()
      .meta({ description: 'Name of the category of the menu item' })
      .exactOptional(),
    Description: z.string().meta({ description: 'Description of the menu item' }).exactOptional(),
    EditType: z
      .enum(['Add', 'Edit', 'Delete', 'None'])
      .meta({ description: 'Action being applied to the menu item' })
      .exactOptional(),
    Labels: z.array(z.string()).meta({ description: 'Labels for the menu item' }).exactOptional(),
    MenuItemId: z.string().meta({ description: 'Id of the menu item' }).exactOptional(),
    MenuItemName: z.string().meta({ description: 'Name of the menu item' }).exactOptional(),
    OptionGroups: z
      .array(ModifierGroupResponseSchema)
      .meta({ description: 'Option groups available for the menu item' })
      .exactOptional(),
    PreferenceGroups: z
      .array(ModifierGroupResponseSchema)
      .meta({ description: 'Preference groups available for the menu item' })
      .exactOptional(),
    ReceiptNumber: z
      .string()
      .meta({ description: 'Receipt or kitchen number of the menu item' })
      .exactOptional(),
    Variations: z
      .array(VariationResponseSchema)
      .meta({ description: 'Variations applicable to the menu item' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'MenuEditResponse' })

export type MenuEditResponse = z.infer<typeof MenuEditResponseSchema>

export const MenuAllEditsResponseSchema = z
  .array(MenuEditResponseSchema)
  .meta({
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
  .meta({ ref: 'MenuAllEditsResponse' })

export type MenuAllEditsResponse = z.infer<typeof MenuAllEditsResponseSchema>

export const MergedProductSchema = z
  .strictObject({
    id: z.string().nullable().meta({ description: 'The id of the product' }).exactOptional(),
    ids: z
      .array(z.int32())
      .nullable()
      .meta({ description: 'Deprecated, not in use', deprecated: true })
      .exactOptional(),
    isOffline: z.boolean().meta({ description: 'Is this product offline?' }).exactOptional(),
    name: z.string().nullable().meta({ description: 'Product name' }).exactOptional(),
  })
  .meta({ ref: 'MergedProduct' })

export type MergedProduct = z.infer<typeof MergedProductSchema>

export const ProductGroupSchema = z
  .strictObject({
    products: z
      .array(MergedProductSchema)
      .nullable()
      .meta({ description: 'List of products' })
      .exactOptional(),
  })
  .meta({ ref: 'ProductGroup' })

export type ProductGroup = z.infer<typeof ProductGroupSchema>

export const MenuCategorySchema = z
  .strictObject({
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description of category', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Name of category', readOnly: true })
      .exactOptional(),
    productGroups: z
      .array(ProductGroupSchema)
      .nullable()
      .meta({ description: 'Product group', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'MenuCategory' })

export type MenuCategory = z.infer<typeof MenuCategorySchema>

export const MenuIngestionResponseSchema = z
  .object({
    correlationId: z
      .string()
      .meta({ description: 'An ID for the asynchronous operation to ingest the menu' })
      .exactOptional(),
  })
  .meta({ examples: [{ correlationId: '64bef5ee-7265-47f8-9aee-28bc74f00b13' }] })
  .meta({ ref: 'MenuIngestionResponse' })

export type MenuIngestionResponse = z.infer<typeof MenuIngestionResponseSchema>

export const MenuItemDetailsResponseSchema = z
  .object({
    Category: CategoryResponseSchema.meta({
      description: 'Category of the menu item',
    }).exactOptional(),
    Description: z.string().meta({ description: 'Description of the menu item' }).exactOptional(),
    HasPendingChange: z
      .boolean()
      .meta({ description: 'Whether the item has pending changes' })
      .exactOptional(),
    Id: z.string().meta({ description: 'Id of the menu item' }).exactOptional(),
    IsDeal: z.boolean().meta({ description: 'Is a deal' }).exactOptional(),
    Labels: z.array(z.string()).meta({ description: 'Labels of the menu item' }).exactOptional(),
    Name: z.string().meta({ description: 'Name of the menu item' }).exactOptional(),
    OptionGroups: z
      .array(ModifierGroupResponseSchema)
      .meta({ description: 'Option groups of the menu item' })
      .exactOptional(),
    PreferenceGroups: z
      .array(ModifierGroupResponseSchema)
      .meta({ description: 'Preference groups of the menu item' })
      .exactOptional(),
    ReceiptNumber: z
      .string()
      .meta({ description: 'The receipt or kitchen number of the menu item' })
      .exactOptional(),
    Variations: z
      .array(VariationResponseSchema)
      .meta({ description: 'Variations applicable to the menu item' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'MenuItemDetailsResponse' })

export type MenuItemDetailsResponse = z.infer<typeof MenuItemDetailsResponseSchema>

export const MenuItemResponseSchema = z
  .object({
    Description: z.string().meta({ description: 'Description of the menu item' }).exactOptional(),
    HasPendingChange: z
      .boolean()
      .meta({ description: 'Whether the item has pending changes' })
      .exactOptional(),
    Id: z.string().meta({ description: 'Id of the menu item' }).exactOptional(),
    IsDeal: z.boolean().meta({ description: 'Is a deal' }).exactOptional(),
    Labels: z.array(z.string()).meta({ description: 'Labels of the menu item' }).exactOptional(),
    Name: z.string().meta({ description: 'Name of the menu item' }).exactOptional(),
    ReceiptNumber: z
      .string()
      .meta({ description: 'The receipt or kitchen number of the menu item' })
      .exactOptional(),
    Variations: z
      .array(VariationResponseSchema)
      .meta({ description: 'Variations applicable to the menu item' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'MenuItemResponse' })

export type MenuItemResponse = z.infer<typeof MenuItemResponseSchema>

export const MenuItemVariationResponseSchema = z
  .object({
    MenuItemId: z.string().meta({ description: 'Id of the menu item' }).exactOptional(),
    PreferenceGroupsIds: z
      .array(z.int32())
      .meta({ description: 'List of Preference Group Ids' })
      .exactOptional(),
    UnitsOfferedInDealGroup: z
      .int32()
      .meta({ description: 'Units offered in deal group' })
      .exactOptional(),
    VariationId: z.string().meta({ description: 'Id of the variation' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        MenuItemId: '1',
        PreferenceGroupsIds: [4, 5],
        UnitsOfferedInDealGroup: 3,
        VariationId: '9',
      },
    ],
  })
  .meta({ ref: 'MenuItemVariationResponse' })

export type MenuItemVariationResponse = z.infer<typeof MenuItemVariationResponseSchema>

export const MenuRecommendationsRequestSchema = z
  .object({
    orderRequestDetails: z
      .object({
        dayOfWeek: z
          .enum(['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'])
          .meta({ description: 'The day of the week that the order is placed for.' })
          .exactOptional(),
        orderedForTime: z
          .string()
          .regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          )
          .meta({
            description:
              'The time, local to restaurant, in ISO 8601 format, that the order is requested for. If the ordered for time is not known at the point of this request then the time should be the current local time.\n',
          })
          .exactOptional(),
        serviceType: z
          .enum(['collection', 'delivery'])
          .meta({ description: 'The service type, "collection" or "delivery".' })
          .exactOptional(),
      })
      .meta({ description: 'Defines the time and service type for which the order is requested.' }),
    restaurantId: z
      .string()
      .meta({ description: 'The id of the restaurant that the recommendations are for.' }),
  })
  .meta({
    description: 'Describes a request for dish recommendations for a particular restaurant menu.',
  })
  .meta({ ref: 'MenuRecommendationsRequest' })

export type MenuRecommendationsRequest = z.infer<typeof MenuRecommendationsRequestSchema>

export const MenuRecommendationsResponseSchema = z
  .object({
    themes: z
      .array(
        z.object({
          id: z.string().meta({ description: 'Unique identifier for the theme.' }).exactOptional(),
          recommendations: z
            .array(
              z.object({
                confidence: z
                  .number()
                  .meta({ description: 'Recommendation confidence score.' })
                  .exactOptional(),
                productId: z
                  .string()
                  .meta({ description: 'ID of a product/dish being recommended.' })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description: 'Describes the type of recommendation, i.e. popular, healthy.',
                  })
                  .exactOptional(),
              }),
            )
            .min(0)
            .max(20)
            .meta({ description: 'List of dish recommendations for the theme.' })
            .exactOptional(),
        }),
      )
      .min(0)
      .max(10)
      .meta({
        description:
          'List of the themes of the recommendations, i.e. personal favourites, most popular, etc.',
      }),
  })
  .meta({ description: 'Contains menu dish recommendations.' })
  .meta({ ref: 'MenuRecommendationsResponse' })

export type MenuRecommendationsResponse = z.infer<typeof MenuRecommendationsResponseSchema>

export const MergedMenuCardSchema = z
  .strictObject({
    categories: z
      .record(z.string(), MenuCategorySchema)
      .nullable()
      .meta({
        description:
          'Menu items of the restaurant with offline/online statuses grouped by category',
      })
      .exactOptional(),
  })
  .meta({ ref: 'MergedMenuCard' })

export type MergedMenuCard = z.infer<typeof MergedMenuCardSchema>

export const MergedMenuResponseSchema = z
  .strictObject({
    menuCard: MergedMenuCardSchema.meta({
      description: 'Menu items of the restaurant with offline/online statuses grouped by category',
    }).exactOptional(),
  })
  .meta({ ref: 'MergedMenuResponse' })

export type MergedMenuResponse = z.infer<typeof MergedMenuResponseSchema>

export const MissingItemSchema = z
  .strictObject({
    itemReference: z
      .string()
      .nullable()
      .meta({ description: 'Product reference of missing item' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the missing item' }).exactOptional(),
    quantity: z.int32().meta({ description: 'Number of items missing' }).exactOptional(),
    refundAmount: z.number().meta({ description: 'Total cost of missing item' }).exactOptional(),
  })
  .meta({ ref: 'MissingItem' })

export type MissingItem = z.infer<typeof MissingItemSchema>

export const MissingItemClaimStatusSchema = z
  .enum(['Unknown', 'Pending', 'Viewed', 'RefundAccepted', 'RefundRefused'])
  .meta({ description: 'Status of missing item claim' })
  .meta({ ref: 'MissingItemClaimStatus' })

export type MissingItemClaimStatus = z.infer<typeof MissingItemClaimStatusSchema>

export const MissingItemClaimSchema = z
  .strictObject({
    id: z.string().nullable().meta({ description: 'Id of the missing item claim' }).exactOptional(),
    missingItems: z
      .array(MissingItemSchema)
      .nullable()
      .meta({ description: 'Items that are missing' })
      .exactOptional(),
    refundRefusedReasonCode: z
      .string()
      .nullable()
      .meta({ description: 'Reason for refusing if status is refused' })
      .exactOptional(),
    status: MissingItemClaimStatusSchema.meta({
      description: 'Current status of the missing item claim',
    }).exactOptional(),
    totalAmount: z.number().meta({ description: 'Total cost of the claim' }).exactOptional(),
    totalNumberItems: z
      .int32()
      .meta({ description: 'Total quantity of items in the claim' })
      .exactOptional(),
  })
  .meta({ ref: 'MissingItemClaim' })

export type MissingItemClaim = z.infer<typeof MissingItemClaimSchema>

export const NotFoundMarketingResponseSchema = MarketingErrorResponseSchema.meta({
  description: '404 Not Found Returned',
  examples: [
    {
      errors: [{ description: 'Campaign Not found', errorCode: '404' }],
      faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
      message: 'The requested resource could not found.',
    },
  ],
}).meta({ ref: 'NotFoundMarketingResponse' })

export type NotFoundMarketingResponse = z.infer<typeof NotFoundMarketingResponseSchema>

export const NutritionalSchema = z
  .object({
    alcohol: z
      .object({
        unit: z.string().meta({ description: 'Unit of the item' }).exactOptional(),
        value: z.number().nullable().meta({ description: 'Value of the item' }).exactOptional(),
      })
      .meta({ description: 'Alcohol by volume value for product' })
      .exactOptional(),
    caffeine: z
      .object({
        unit: z.string().meta({ description: 'Unit of the item' }).exactOptional(),
        value: z.number().nullable().meta({ description: 'Value of the item' }).exactOptional(),
      })
      .meta({ description: 'Caffeine milligram value for product' })
      .exactOptional(),
    calories: z
      .object({
        unit: z.string().meta({ description: 'Unit of the item' }).exactOptional(),
        value: z.number().nullable().meta({ description: 'Value of the item' }).exactOptional(),
      })
      .meta({ description: 'Calories value for product' })
      .exactOptional(),
    carbohydrate: z
      .object({
        unit: z.string().meta({ description: 'Unit of the item' }).exactOptional(),
        value: z.number().nullable().meta({ description: 'Value of the item' }).exactOptional(),
      })
      .meta({ description: 'Carbohydrate value for product' })
      .exactOptional(),
    energy: z
      .object({
        unit: z.string().meta({ description: 'Unit of the item' }).exactOptional(),
        value: z.number().nullable().meta({ description: 'Value of the item' }).exactOptional(),
      })
      .meta({ description: 'Energy value for product' })
      .exactOptional(),
    fat: z
      .object({
        unit: z.string().meta({ description: 'Unit of the item' }).exactOptional(),
        value: z.number().nullable().meta({ description: 'Value of the item' }).exactOptional(),
      })
      .meta({ description: 'Fat value for product' })
      .exactOptional(),
    fattyAcidTotal: z
      .object({
        unit: z.string().meta({ description: 'Unit of the item' }).exactOptional(),
        value: z.number().nullable().meta({ description: 'Value of the item' }).exactOptional(),
      })
      .meta({ description: 'Fatty Acid value for product' })
      .exactOptional(),
    protein: z
      .object({
        unit: z.string().meta({ description: 'Unit of the item' }).exactOptional(),
        value: z.number().nullable().meta({ description: 'Value of the item' }).exactOptional(),
      })
      .meta({ description: 'Protein value for product' })
      .exactOptional(),
    salt: z
      .object({
        unit: z.string().meta({ description: 'Unit of the item' }).exactOptional(),
        value: z.number().nullable().meta({ description: 'Value of the item' }).exactOptional(),
      })
      .meta({ description: 'Salt value for product' })
      .exactOptional(),
    sodium: z
      .object({
        unit: z.string().meta({ description: 'Unit of the item' }).exactOptional(),
        value: z.number().nullable().meta({ description: 'Value of the item' }).exactOptional(),
      })
      .meta({ description: 'Sodium value for product' })
      .exactOptional(),
    sugar: z
      .object({
        unit: z.string().meta({ description: 'Unit of the item' }).exactOptional(),
        value: z.number().nullable().meta({ description: 'Value of the item' }).exactOptional(),
      })
      .meta({ description: 'Sugar value for product' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Nutritional' })

export type Nutritional = z.infer<typeof NutritionalSchema>

export const PartnerConsumerSegmentSchema = z
  .enum(['All', 'NewToRestaurant'])
  .meta({ ref: 'PartnerConsumerSegment' })

export type PartnerConsumerSegment = z.infer<typeof PartnerConsumerSegmentSchema>

export const PartnerOfferTypeSchema = z
  .enum(['Percent', 'FreeItem', 'Bogof', 'StampCard'])
  .meta({ ref: 'PartnerOfferType' })

export type PartnerOfferType = z.infer<typeof PartnerOfferTypeSchema>

export const OfferSchema = z
  .object({
    campaignId: z.string().nullable().meta({ description: 'Campaign id' }).exactOptional(),
    consumerSegment: PartnerConsumerSegmentSchema.meta({
      description: 'Consumer Segment to which offer applies',
    }).exactOptional(),
    dayOfWeek: z
      .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
      .meta({ description: 'Day of week to run the offer' })
      .exactOptional(),
    discountAmount: z.number().meta({ description: 'Amount of the discount' }).exactOptional(),
    endTime: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .nullable()
      .meta({ description: 'Timestamp when offer ends during the day' })
      .exactOptional(),
    freeProducts: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ description: 'The unique identifier of the product.' })
            .exactOptional(),
          modifiers: z
            .array(
              z.object({
                modifierId: z
                  .string()
                  .meta({ description: 'The unique identifier of the modifier.' })
                  .exactOptional(),
                quantity: z
                  .int32()
                  .meta({ description: 'The required quantity of the modifier.' })
                  .exactOptional(),
              }),
            )
            .nullable()
            .meta({ description: 'The collection of preselected modifiers for the item.' })
            .exactOptional(),
        }),
      )
      .nullable()
      .meta({ description: 'The product that gets 100% discount applied' })
      .exactOptional(),
    id: z.string().meta({ description: 'Internal id of the offer' }).exactOptional(),
    offerDescription: z
      .string()
      .nullable()
      .meta({ description: 'The description of the offer.' })
      .exactOptional(),
    offerType: PartnerOfferTypeSchema.meta({ description: 'Type of the offer' }).exactOptional(),
    qualifyingProductIds: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'One of those products needed to be included in the collection of products to make offer applicable',
      })
      .exactOptional(),
    qualifyingValue: z
      .object({
        currency: z
          .string()
          .meta({ description: 'Currency code in ISO 4217 format' })
          .exactOptional(),
        value: z.int32().meta({ description: 'Smallest unit of local currency' }).exactOptional(),
      })
      .nullable()
      .meta({ description: 'Minimum qualifying value for offer to be applied' })
      .exactOptional(),
    startTime: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .nullable()
      .meta({ description: 'Timestamp when offer starts during the day' })
      .exactOptional(),
    validFrom: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when offer starts' })
      .exactOptional(),
    validTo: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date when offer ends' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Offer' })

export type Offer = z.infer<typeof OfferSchema>

export const OfferCampaignSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description: 'Calculated, is the campaign enabled and within start and end date',
        readOnly: true,
      })
      .exactOptional(),
    daysOfWeek: z
      .array(z.enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Days of week to run the campaign' })
      .exactOptional(),
    discountAmount: z.number().meta({ description: 'Amount of the discount' }).exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Is the offer campaign allowed to be active', readOnly: false })
      .exactOptional(),
    end: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date when offer campaign ends', readOnly: false })
      .exactOptional(),
    id: z.string().meta({ description: 'Internal id of the offer campaign' }).exactOptional(),
    qualifyingValue: z
      .object({
        currency: z
          .string()
          .meta({ description: 'Currency code in ISO 4217 format' })
          .exactOptional(),
        value: z.int32().meta({ description: 'Smallest unit of local currency' }).exactOptional(),
      })
      .meta({ description: 'qualifying value for a given offer template' })
      .exactOptional(),
    start: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date when offer campaign starts', readOnly: false })
      .exactOptional(),
    subscribed: z
      .boolean()
      .meta({ description: 'Is restaurant subscribed to this campaign', readOnly: true })
      .exactOptional(),
    type: z
      .enum(['CheekyCampaign', 'DonationCampaign', 'FastMovingGoodsCampaign'])
      .meta({ description: 'Type of the offer campaign' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'OfferCampaign' })

export type OfferCampaign = z.infer<typeof OfferCampaignSchema>

export const OfferTemplateSchema = z
  .object({
    consumerSegment: PartnerConsumerSegmentSchema.meta({
      description: 'Consumer Segment that offer applies',
    }).exactOptional(),
    discountValue: z.number().meta({ description: 'Amount of the discount' }).exactOptional(),
    id: z.int32().meta({ description: 'Internal id of the offer template' }).exactOptional(),
    maxQualifyingValue: z
      .object({
        currency: z
          .string()
          .meta({ description: 'Currency code in ISO 4217 format' })
          .exactOptional(),
        value: z.int32().meta({ description: 'Smallest unit of local currency' }).exactOptional(),
      })
      .meta({ description: 'Maximum qualifying value for a given offer template' })
      .exactOptional(),
    offerType: PartnerOfferTypeSchema.meta({ description: 'Type of the offer' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        consumerSegment: 'All',
        discountValue: 15,
        id: 333,
        maxQualifyingValue: { currency: 'GBP', value: 5000 },
        offerType: 'Percent',
      },
    ],
  })
  .meta({ ref: 'OfferTemplate' })

export type OfferTemplate = z.infer<typeof OfferTemplateSchema>

export const OfflineItemsRequestSchema = z
  .object({
    modifierIds: z
      .array(z.string())
      .min(0)
      .max(25)
      .meta({ description: 'Modifier identifiers. Maximum sum of 25 Variation and Modifier IDs.' })
      .exactOptional(),
    nextAvailableAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Time when items will be brought back online (ISO-8601 Date Time UTC).',
      })
      .exactOptional(),
    variationIds: z
      .array(z.string())
      .min(0)
      .max(25)
      .meta({ description: 'Variation identifiers. Maximum sum of 25 Variation and Modifier IDs.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        modifierIds: ['777', '888', '999'],
        nextAvailableAt: '2021-01-01T05:00:00.0000000Z',
        variationIds: ['111', '222', '333'],
      },
    ],
  })
  .meta({ ref: 'OfflineItemsRequest' })

export type OfflineItemsRequest = z.infer<typeof OfflineItemsRequestSchema>

export const OrderpadOfflineProductSchema = z
  .strictObject({
    createdBy: z
      .string()
      .nullable()
      .meta({ description: 'Application which requested operation e.g. Orderpad, RestaurantApp' })
      .exactOptional(),
    createdOn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time in ISO 8601 format taken offline' })
      .exactOptional(),
    nextAvailableAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'Date and time in ISO 8601 format when item will be brought back online',
      })
      .exactOptional(),
    productId: z
      .string()
      .nullable()
      .meta({ description: 'The id of the menu item' })
      .exactOptional(),
    restaurantId: z.int32().meta({ description: 'The Id of the restaurant' }).exactOptional(),
  })
  .meta({ ref: 'OrderpadOfflineProduct' })

export type OrderpadOfflineProduct = z.infer<typeof OrderpadOfflineProductSchema>

export const OfflineProductsResponseSchema = z
  .strictObject({
    offlineProducts: z
      .array(OrderpadOfflineProductSchema)
      .nullable()
      .meta({ description: 'Array of men items which are offline currently' })
      .exactOptional(),
  })
  .meta({ ref: 'OfflineProductsResponse' })

export type OfflineProductsResponse = z.infer<typeof OfflineProductsResponseSchema>

export const OfflineRestaurantsRequestModelSchema = z
  .strictObject({
    allowRestaurantOverride: z
      .boolean()
      .meta({
        description:
          'Whether a restaurant should be allowed to delete this event, regardless of who raised it.',
      }),
    category: z
      .string()
      .meta({
        description:
          'A free text category used to group multiple events. This field is not intended to be used by clients.',
        deprecated: true,
      })
      .exactOptional(),
    duration: z
      .string()
      .meta({
        description:
          'Either a timespan in the HH:mm format or `untilTomorrow` (this will be the next day at 4:30 am +/- 10 minutes local time). Note if both duration and `endDate` are specified duration takes precedence.',
      })
      .exactOptional(),
    endDate: z.iso
      .datetime({ offset: true })
      .min(1)
      .nullable()
      .meta({ description: 'ISO 8601 format of the end datetime of the offline event.' })
      .exactOptional(),
    legacyTempOfflineType: LegacyTempOfflineStatusSchema.exactOptional(),
    name: z.string().meta({ description: 'Name of the offline event to be created.' }),
    reason: z.string().meta({ description: 'The reason for creating the offline event.' }),
    restaurantIds: z
      .string()
      .meta({
        description:
          'A comma separated list of the IDs of the restaurants to include in the offline event. No limit to the number accepted by the endpoint, but unexpected behaviour mat occur at more than 500 IDs.',
      }),
    startDate: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({ description: 'ISO 8601 format of the start datetime of the offline event.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'OfflineRestaurantsRequestModel' })

export type OfflineRestaurantsRequestModel = z.infer<typeof OfflineRestaurantsRequestModelSchema>

export const OnlineItemsRequestSchema = z
  .object({
    modifierIds: z
      .array(z.string())
      .min(0)
      .max(25)
      .meta({ description: 'Modifier identifiers. Maximum sum of 25 Variation and Modifier IDs.' })
      .exactOptional(),
    variationIds: z
      .array(z.string())
      .min(0)
      .max(25)
      .meta({ description: 'Variation identifiers. Maximum sum of 25 Variation and Modifier IDs.' })
      .exactOptional(),
  })
  .meta({ examples: [{ modifierIds: ['777', '888', '999'], variationIds: ['111', '222', '333'] }] })
  .meta({ ref: 'OnlineItemsRequest' })

export type OnlineItemsRequest = z.infer<typeof OnlineItemsRequestSchema>

export const OptimizelyDataSchema = z
  .strictObject({
    cdnUrl: z
      .string()
      .nullable()
      .meta({ description: 'Location of the Optimizely data file' })
      .exactOptional(),
    dataFileRevision: z
      .int32()
      .meta({ description: 'The index of the Optimizely revision' })
      .exactOptional(),
  })
  .meta({ ref: 'OptimizelyData' })

export type OptimizelyData = z.infer<typeof OptimizelyDataSchema>

export const OrderGeoPositionSchema = z
  .object({
    latitude: z
      .number()
      .meta({ description: "The latitude value of the customer's Geoposition." })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: "The longitude value of the customer's Geoposition." })
      .exactOptional(),
  })
  .meta({ description: 'Geoposition object containing latitude and longitude values.' })
  .meta({ ref: 'OrderGeoPosition' })

export type OrderGeoPosition = z.infer<typeof OrderGeoPositionSchema>

export const OrderAddressSuccessResponseSchema = z
  .object({
    address: z
      .array(z.string())
      .meta({
        description: "An array of strings containing lines of the customer's order address.",
      })
      .exactOptional(),
    city: z
      .string()
      .meta({
        description: "String value containing the city name of the customer's order address.",
      })
      .exactOptional(),
    email: z.string().meta({ description: "The customer's email address." }).exactOptional(),
    geoPosition: OrderGeoPositionSchema.nullable()
      .meta({
        description:
          "Geoposition object containing latitude and longitude values for the customer's order address",
      })
      .exactOptional(),
    name: z.string().meta({ description: "The customer's name." }).exactOptional(),
    phoneNumber: z.string().meta({ description: "The customer's phone number." }).exactOptional(),
    polygonName: z
      .string()
      .meta({
        description:
          "String value containing the polygon name of customer's order address (in tenants with no polygon name, will be the same as postcode).",
      })
      .exactOptional(),
    postCode: z
      .string()
      .meta({
        description: "String value containing the postcode of the customer's order address.",
      })
      .exactOptional(),
    serviceType: z
      .enum(['delivery', 'collection'])
      .meta({ description: 'Service Type associated with the order details.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'OrderAddressSuccessResponse' })

export type OrderAddressSuccessResponse = z.infer<typeof OrderAddressSuccessResponseSchema>

export const OrderEligibleForRestaurantCompensationSchema = z
  .object({
    IsEligible: z
      .boolean()
      .meta({
        description: 'Flag that informs if the cancelled order is eligible for compensation',
      })
      .exactOptional(),
    OrderId: z.string().meta({ description: 'Id for the order' }).exactOptional(),
  })
  .meta({ examples: [{ IsEligible: true, OrderId: 'c9639af6-04a3-4376-bb4b-5e95cc8b80eb' }] })
  .meta({ ref: 'OrderEligibleForRestaurantCompensation' })

export type OrderEligibleForRestaurantCompensation = z.infer<
  typeof OrderEligibleForRestaurantCompensationSchema
>

export const OrderHistoryItemSchema = z
  .strictObject({
    detail: z
      .string()
      .nullable()
      .meta({ description: 'Additional information about status update' })
      .exactOptional(),
    occurredAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 Date/Time of status update' })
      .exactOptional(),
    orderState: ClientOrderStateSchema.meta({
      description: 'State order was set to',
    }).exactOptional(),
    updatedBy: z
      .string()
      .nullable()
      .meta({ description: 'User who made the status update' })
      .exactOptional(),
  })
  .meta({ ref: 'OrderHistoryItem' })

export type OrderHistoryItem = z.infer<typeof OrderHistoryItemSchema>

export const OrderItemAccessorySchema = z
  .strictObject({
    accessoryName: z
      .string()
      .nullable()
      .meta({ description: 'Name of the accessory' })
      .exactOptional(),
    groupId: z.int32().meta({ description: 'Group id of the accessory' }).exactOptional(),
    id: z.string().nullable().meta({ description: 'Id of the accessory' }).exactOptional(),
    itemReference: z
      .string()
      .nullable()
      .meta({
        description:
          'Item reference uniquely identifying a product on the menu but not basket instance of a product',
      })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the accessory' }).exactOptional(),
    quantity: z.int32().meta({ description: 'Quantity of accessories' }).exactOptional(),
    totalPrice: z.number().meta({ description: 'Total price of the accessory' }).exactOptional(),
  })
  .meta({ ref: 'OrderItemAccessory' })

export type OrderItemAccessory = z.infer<typeof OrderItemAccessorySchema>

type OrderItemType = {
  basketIds?: string[] | null
  comment?: string | null
  id?: string | null
  itemReference?: string | null
  menuIdentifier?: string | null
  menuNumber?: string | null
  name?: string | null
  orderItemAccessories?: z.infer<typeof OrderItemAccessorySchema>[] | null
  orderItems?: OrderItemType[] | null
  productCategory?: string | null
  productTypeId?: number
  quantity?: number
  totalPrice?: number
}

export const OrderItemSchema: z.ZodType<OrderItemType> = z
  .strictObject({
    basketIds: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          "Array of basket id's that make up the item. Can be multiple due to Zeus' grouping of items",
      })
      .exactOptional(),
    comment: z.string().nullable().meta({ description: 'Additional comments' }).exactOptional(),
    id: z.string().nullable().meta({ description: 'Basket Id of the order item' }).exactOptional(),
    itemReference: z
      .string()
      .nullable()
      .meta({
        description:
          'Item reference uniquely identifying a product on the menu but not basket instance of a product',
      })
      .exactOptional(),
    menuIdentifier: z
      .string()
      .nullable()
      .meta({ description: 'Just Eat menu identifier' })
      .exactOptional(),
    menuNumber: z.string().nullable().meta({ description: 'Just Eat menu number' }).exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the item' }).exactOptional(),
    orderItemAccessories: z
      .array(OrderItemAccessorySchema)
      .nullable()
      .meta({ description: 'Array of accessories for this item' })
      .exactOptional(),
    orderItems: z
      .array(z.lazy(() => OrderItemSchema))
      .nullable()
      .meta({ description: 'Array of sub items for this item' })
      .exactOptional(),
    productCategory: z
      .string()
      .nullable()
      .meta({ description: 'Just Eat product category' })
      .exactOptional(),
    productTypeId: z.int32().meta({ description: 'Just Eat product type id' }).exactOptional(),
    quantity: z.int32().meta({ description: 'Quantity of the item' }).exactOptional(),
    totalPrice: z.number().meta({ description: 'Total price of this item' }).exactOptional(),
  })
  .meta({ ref: 'OrderItem' })

export type OrderItem = z.infer<typeof OrderItemSchema>

export const OrderNumberValiditySchema = z
  .strictObject({
    ComparisonOperator: z
      .string()
      .nullable()
      .meta({ description: 'The comparison operator (e.g. >, <, ==)' })
      .exactOptional(),
    NumberOfOrders: z
      .int32()
      .meta({ description: 'The number of orders for the comparison' })
      .exactOptional(),
  })
  .meta({ ref: 'OrderNumberValidity' })

export type OrderNumberValidity = z.infer<typeof OrderNumberValiditySchema>

export const OrderTypeSchema = z
  .enum(['Collection', 'Delivery', 'Unknown'])
  .meta({ description: 'Type of order' })
  .meta({ ref: 'OrderType' })

export type OrderType = z.infer<typeof OrderTypeSchema>

export const PaymentInfoSchema = z
  .strictObject({
    accountCreditAmount: z
      .number()
      .meta({ description: 'Total amount paid for with account credit' })
      .exactOptional(),
    cardAmount: z.number().meta({ description: 'Amount paid by card' }).exactOptional(),
    cardFee: z.number().meta({ description: 'Card fee for the order' }).exactOptional(),
    cardNumberLast4Digits: z
      .string()
      .nullable()
      .meta({ description: 'Last 4 digits of the payment card' })
      .exactOptional(),
    currency: z
      .string()
      .nullable()
      .meta({ description: 'Name of the currency used for the order' })
      .exactOptional(),
    deliveryCharge: z
      .number()
      .meta({ description: 'Amount of cost that comes from delivery' })
      .exactOptional(),
    discount: z.number().meta({ description: 'Total amount of discount' }).exactOptional(),
    discountSource: z
      .string()
      .nullable()
      .meta({ description: 'Source of discount (i.e. Just Eat or restaurant funded)' })
      .exactOptional(),
    feeText: z
      .string()
      .nullable()
      .meta({ description: 'Type of fee (`spanner`, `card`, `servicecharge`)' })
      .exactOptional(),
    isCashPayment: z.boolean().meta({ description: 'Is it a cash order' }).exactOptional(),
    leftToPay: z
      .number()
      .meta({
        description:
          'Amount left for customer to pay in cash after all vouchers and discounts removed from total',
      })
      .exactOptional(),
    taxes: z
      .record(z.string(), z.number())
      .nullable()
      .meta({ description: 'Tax information for the order' })
      .exactOptional(),
    totalPrice: z.number().meta({ description: 'Total price of the order' }).exactOptional(),
    voucherAmount: z
      .number()
      .meta({ description: 'Total amount paid for with a voucher' })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentInfo' })

export type PaymentInfo = z.infer<typeof PaymentInfoSchema>

export const RestaurantInfoSchema = z
  .strictObject({
    addressCity: z
      .string()
      .nullable()
      .meta({ description: 'Restaurant address city' })
      .exactOptional(),
    addressLine1: z
      .string()
      .nullable()
      .meta({ description: 'Restaurant address line 1' })
      .exactOptional(),
    geoLocation: z
      .xor([GeoLocationSchema])
      .nullable()
      .meta({ description: 'Restaurant geolocation' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Restaurant name' }).exactOptional(),
    phoneNumber: z
      .string()
      .nullable()
      .meta({ description: 'Restaurant phone number' })
      .exactOptional(),
    postalCode: z.string().nullable().meta({ description: 'Restaurant name' }).exactOptional(),
    vatRegistrationNumber: z
      .string()
      .nullable()
      .meta({ description: 'Restaurant VAT registration number' })
      .exactOptional(),
    website: z.string().nullable().meta({ description: 'Restaurant website' }).exactOptional(),
  })
  .meta({ ref: 'RestaurantInfo' })

export type RestaurantInfo = z.infer<typeof RestaurantInfoSchema>

export const PartnerInfoSchema = z
  .strictObject({
    friendlyOrderReference: z
      .string()
      .nullable()
      .meta({ description: 'Friendly order reference' })
      .exactOptional(),
    orderReference: z
      .string()
      .nullable()
      .meta({ description: 'Reference that partner uses to identify the order' })
      .exactOptional(),
    partnerId: z
      .string()
      .nullable()
      .meta({ description: 'Partner id of the source' })
      .exactOptional(),
    partnerName: z
      .string()
      .nullable()
      .meta({ description: 'Partner name of the source' })
      .exactOptional(),
    source: z
      .string()
      .nullable()
      .meta({ description: 'Where did the order originate (Just Eat, third party etc.)' })
      .exactOptional(),
  })
  .meta({ ref: 'PartnerInfo' })

export type PartnerInfo = z.infer<typeof PartnerInfoSchema>

export const OrderPadClientOrderSchema = z
  .strictObject({
    acceptedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 Date/Time order was accepted by the restaurant' })
      .exactOptional(),
    acceptedFor: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 Date/Time time due at the point of acceptance' })
      .exactOptional(),
    addressLines: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Customer address' })
      .exactOptional(),
    asSoonAsPossible: z
      .boolean()
      .meta({ description: 'Will be false if order was a preorder' })
      .exactOptional(),
    attemptedDeliveryQuery: AttemptedDeliveryQuerySchema.nullable()
      .meta({ description: 'Details of any attempted delivery query attached to the order' })
      .exactOptional(),
    badItemClaims: z
      .array(BadItemClaimSchema)
      .nullable()
      .meta({ description: 'A list of bad item claims attached to the order' })
      .exactOptional(),
    cancellationInfo: CancellationInfoSchema.nullable()
      .meta({ description: 'Details of any cancellation attached to the order' })
      .exactOptional(),
    cancelledAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 Date/Time order was cancelled' })
      .exactOptional(),
    city: z.string().nullable().meta({ description: 'Customer city' }).exactOptional(),
    customerId: z.string().nullable().meta({ description: 'Platform customer id' }).exactOptional(),
    customerNote: z
      .string()
      .nullable()
      .meta({ description: 'Customer added notes' })
      .exactOptional(),
    deliveredAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'ISO 8601 Date/Time order was delivered' })
      .exactOptional(),
    deliveryDriverInfo: DeliveryDriverInfoSchema.nullable()
      .meta({ description: 'Delivery driver information' })
      .exactOptional(),
    deliveryDriverUsername: z
      .string()
      .nullable()
      .meta({ description: 'Delivery drivers user name (usually their phone number)' })
      .exactOptional(),
    deliveryNote: z
      .string()
      .nullable()
      .meta({ description: 'Delivery specific notes' })
      .exactOptional(),
    eposState: EposStateSchema.meta({
      description: 'Current state of sending the order to the restaurants EPOS system',
    }).exactOptional(),
    estimatedDeliveryTimeInSeconds: z
      .int32()
      .meta({ description: 'How long until order will be delivered in seconds (RDS only)' })
      .exactOptional(),
    estimatedHandoverTimeInSeconds: z
      .int32()
      .meta({
        description: 'How long until order needs to be handed over to driver in seconds (RDS only)',
      })
      .exactOptional(),
    externalCustomerId: z
      .string()
      .nullable()
      .meta({ description: 'Customer id restaurants can use to identify customer' })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ description: 'Id used to identify the order in Zeus' })
      .exactOptional(),
    isPreorder: z.boolean().meta({ description: 'Whether order is a preorder' }).exactOptional(),
    isRdsOrder: z
      .boolean()
      .meta({ description: 'Will be true if delivery is being arranged by Just Eat' })
      .exactOptional(),
    lateOrderCompensationQuery: LateOrderCompensationQuerySchema.nullable()
      .meta({ description: 'Details of any late order compensation query attached to the order' })
      .exactOptional(),
    lateOrderInfo: LateOrderInfoSchema.nullable()
      .meta({ description: 'Details of any late order query attached to the order' })
      .exactOptional(),
    location: GeoLocationSchema.nullable()
      .meta({ description: 'Geo location of the customers address' })
      .exactOptional(),
    missingItemClaims: z
      .array(MissingItemClaimSchema)
      .nullable()
      .meta({ description: 'A list of missing item claims attached to the order' })
      .exactOptional(),
    modernId: z
      .string()
      .nullable()
      .meta({ description: 'Just Eat modern order id' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Customer name' }).exactOptional(),
    notes: z.string().nullable().meta({ description: 'General order notes' }).exactOptional(),
    orderHistory: z
      .array(OrderHistoryItemSchema)
      .nullable()
      .meta({
        description: 'Ordered history of status updates to the order and when they happened',
      })
      .exactOptional(),
    orderItems: z
      .array(OrderItemSchema)
      .nullable()
      .meta({ description: 'A list of order items' })
      .exactOptional(),
    orderState: ClientOrderStateSchema.meta({
      description: 'Current state of the order',
    }).exactOptional(),
    orderType: OrderTypeSchema.meta({
      description: 'Type of order (collection or delivery)',
    }).exactOptional(),
    paymentInfo: PaymentInfoSchema.nullable()
      .meta({ description: 'Payment details for the order' })
      .exactOptional(),
    phone: z
      .string()
      .nullable()
      .meta({
        description: 'Customer phone number (will be phone masking number in markets when enabled)',
      })
      .exactOptional(),
    phoneMaskingCode: z
      .string()
      .nullable()
      .meta({
        description: 'Code to use when calling customer phone masking number about this order',
      })
      .exactOptional(),
    postcode: z.string().nullable().meta({ description: 'Customer postcode' }).exactOptional(),
    preferredTimeDue: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Current agreed delivery time of the order' })
      .exactOptional(),
    prepareOrderFor: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'ISO 8601 Date/Time when order should be prepared for' })
      .exactOptional(),
    previousOrders: z
      .string()
      .nullable()
      .meta({ description: 'Number of previous Just Eat orders by the customer' })
      .exactOptional(),
    previousOrdersToRestaurant: z
      .string()
      .nullable()
      .meta({ description: 'Number of previous orders by the customer to this restaurant' })
      .exactOptional(),
    rdsPickupTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'ISO 8601 Date/Time when order will be picked up by RDS partner' })
      .exactOptional(),
    receivedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 Date/Time order was paid' })
      .exactOptional(),
    restaurantId: z
      .string()
      .nullable()
      .meta({ description: 'Restaurant Id of the order' })
      .exactOptional(),
    restaurantInformation: RestaurantInfoSchema.nullable()
      .meta({ description: 'Restaurant information for the order' })
      .exactOptional(),
    sourcePartner: PartnerInfoSchema.nullable()
      .meta({
        description: 'Information about the source of the order (Just Eat, Third Party etc.)',
      })
      .exactOptional(),
    startOrderPreparationAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'ISO 8601 Date/Time for restaurant to start preparing the order' })
      .exactOptional(),
    timeDue: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Current agreed delivery time of the order' })
      .exactOptional(),
    withDriverAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'ISO 8601 Date/Time order was handed over to driver' })
      .exactOptional(),
  })
  .meta({ ref: 'OrderPadClientOrder' })

export type OrderPadClientOrder = z.infer<typeof OrderPadClientOrderSchema>

export const OrderStateChangeSchema = z
  .strictObject({
    newState: ClientOrderStateSchema.meta({ description: 'New order state' }),
    timeAcceptedFor: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'If accepting order what date time (with offset) are you accepting it for',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OrderStateChange' })

export type OrderStateChange = z.infer<typeof OrderStateChangeSchema>

export const OrderTimeSuccessResponseSchema = z
  .object({
    asap: z
      .boolean()
      .meta({
        description: 'True if the user has selected as soon as possible on the order, else false',
      })
      .exactOptional(),
    dateTime: z
      .string()
      .meta({ description: 'The time the customer has requested their order for.' })
      .exactOptional(),
    orderable: z
      .boolean()
      .meta({ description: 'Boolean value indicating whether the current basket is orderable.' })
      .exactOptional(),
    utcOrderTime: z
      .string()
      .meta({ description: 'The time (in UTC) the customer has requested their order for' })
      .exactOptional(),
  })
  .meta({
    description: 'The response object for successful updates to order time.',
    examples: [
      {
        asap: true,
        dateTime: '2020-02-05T16:26:30+0000',
        orderable: true,
        utcOrderTime: '2020-02-05T16:26:30+0000',
      },
    ],
  })
  .meta({ ref: 'OrderTimeSuccessResponse' })

export type OrderTimeSuccessResponse = z.infer<typeof OrderTimeSuccessResponseSchema>

export const OrderpadMenuItemSchema = z
  .strictObject({
    id: z.string().nullable().meta({ description: 'The id of the menu item' }).exactOptional(),
    isOutOfStock: z
      .boolean()
      .meta({ description: 'Is this menu item out of stock' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the menu item' }).exactOptional(),
  })
  .meta({ ref: 'OrderpadMenuItem' })

export type OrderpadMenuItem = z.infer<typeof OrderpadMenuItemSchema>

export const OrderpadSetupTypeSchema = z
  .enum(['Unknown', 'SignUp', 'Upgrade', 'Swap'])
  .meta({ description: 'Type of order pad set up' })
  .meta({ ref: 'OrderpadSetupType' })

export type OrderpadSetupType = z.infer<typeof OrderpadSetupTypeSchema>

export const OrdersDataSchema = z
  .strictObject({
    unreceivedOrders: z
      .array(z.string())
      .nullable()
      .meta({ description: 'List of all changed orders for a restaurant' })
      .exactOptional(),
  })
  .meta({ ref: 'OrdersData' })

export type OrdersData = z.infer<typeof OrdersDataSchema>

export const PagedAfterOnlyCursorResponseSchema = z
  .object({
    paging: z
      .object({
        cursors: z
          .object({
            after: z
              .string()
              .meta({
                description:
                  'Cursor parameter to use in the next request to the resource to fetch the next page of data.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Consists of cursors markers used in forward only pagination.' })
          .exactOptional(),
      })
      .meta({ description: 'Consists of pagination information.' })
      .exactOptional(),
  })
  .meta({ examples: [{ paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } } }] })
  .meta({ ref: 'PagedAfterOnlyCursorResponse' })

export type PagedAfterOnlyCursorResponse = z.infer<typeof PagedAfterOnlyCursorResponseSchema>

export const PagedAvailabilitiesResponseSchema = z
  .intersection(
    PagedAfterOnlyCursorResponseSchema,
    z.object({
      availabilities: z
        .array(AvailabilitySchema)
        .meta({ description: "List of availabilities for a given restaurant's menu." })
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'PagedAvailabilitiesResponse' })

export type PagedAvailabilitiesResponse = z.infer<typeof PagedAvailabilitiesResponseSchema>

export const PagedCategoriesResponseSchema = z
  .intersection(
    PagedAfterOnlyCursorResponseSchema,
    z.object({
      categories: z
        .array(CategoryBaseSchema)
        .meta({ description: "List of categories for a given restaurant's menu." })
        .exactOptional(),
    }),
  )
  .meta({
    examples: [
      {
        categories: [
          { description: 'Sumptuous starters', id: '3', name: 'Starters' },
          { description: 'Magnificent mains', id: '4', name: 'Mains' },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .meta({ ref: 'PagedCategoriesResponse' })

export type PagedCategoriesResponse = z.infer<typeof PagedCategoriesResponseSchema>

export const PagedCategoryItemsResponseSchema = z
  .intersection(
    PagedAfterOnlyCursorResponseSchema,
    z.object({
      itemIds: z
        .array(z.string())
        .meta({ description: 'List of item IDs which are assigned to the specified category' })
        .exactOptional(),
    }),
  )
  .meta({
    examples: [
      {
        itemIds: ['65143901', '65143902', '65143903', '65143904', '65143905'],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .meta({ ref: 'PagedCategoryItemsResponse' })

export type PagedCategoryItemsResponse = z.infer<typeof PagedCategoryItemsResponseSchema>

export const PagedDealItemVariationResponseSchema = z
  .intersection(
    PagedAfterOnlyCursorResponseSchema,
    z.object({
      dealItemVariations: z
        .array(DealItemVariationSchema)
        .meta({ description: 'List of deal item variations which form the specified deal group' })
        .exactOptional(),
    }),
  )
  .meta({
    examples: [
      {
        dealItemVariations: [
          { additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 },
          { additionPrice: 100, dealItemVariationId: '8548153', maxChoices: 2, minChoices: 1 },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .meta({ ref: 'PagedDealItemVariationResponse' })

export type PagedDealItemVariationResponse = z.infer<typeof PagedDealItemVariationResponseSchema>

export const StorageSchema = z
  .object({
    stgInstruction: z
      .string()
      .nullable()
      .meta({ description: 'Storage/Usage instructions' })
      .exactOptional(),
  })
  .meta({ examples: [{ stgInstruction: 'Example' }] })
  .meta({ ref: 'Storage' })

export type Storage = z.infer<typeof StorageSchema>

export const ProductFoodSafetySchema = z
  .strictObject({
    additives: z
      .array(AdditiveSchema)
      .min(0)
      .max(26)
      .meta({ description: 'List of additives' })
      .exactOptional(),
    allergens: z
      .array(AllergenSchema)
      .min(0)
      .max(29)
      .meta({ description: 'List of allergens' })
      .exactOptional(),
    id: z.string().meta({ description: 'Encrypted Product/Addon Id' }).exactOptional(),
    ingredients: z
      .array(IngredientsSchema)
      .min(0)
      .max(80)
      .meta({ description: 'List of ingredients' })
      .exactOptional(),
    manufacturer: ManufacturerSchema.meta({
      description: 'Object for manufacturer data',
    }).exactOptional(),
    nutritional: NutritionalSchema.meta({
      description: 'Object for nutritional data',
    }).exactOptional(),
    storage: StorageSchema.meta({ description: 'Object for storage data' }).exactOptional(),
    type: z.string().meta({ description: 'Product or Addon' }).exactOptional(),
  })
  .meta({ ref: 'ProductFoodSafety' })

export type ProductFoodSafety = z.infer<typeof ProductFoodSafetySchema>

export const PagedFoodSafetyResponseSchema = z
  .intersection(
    PagedAfterOnlyCursorResponseSchema,
    z.object({
      data: z
        .array(ProductFoodSafetySchema)
        .min(0)
        .max(500)
        .meta({ description: 'List of Products with food safety data.' })
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'PagedFoodSafetyResponse' })

export type PagedFoodSafetyResponse = z.infer<typeof PagedFoodSafetyResponseSchema>

export const PagedMenuDealGroupsResponseSchema = z
  .intersection(
    PagedAfterOnlyCursorResponseSchema,
    z.object({
      dealGroups: z
        .array(MenuDealGroupBaseSchema)
        .meta({
          description: "List of deal groups for the given menu item on the given restaurant's menu",
        })
        .exactOptional(),
    }),
  )
  .meta({
    examples: [
      {
        dealGroups: [
          { id: '23435309-1', name: 'Choose your base', numberOfChoices: 1 },
          { id: '23435309-2', name: 'Choose your halves', numberOfChoices: 2 },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .meta({ ref: 'PagedMenuDealGroupsResponse' })

export type PagedMenuDealGroupsResponse = z.infer<typeof PagedMenuDealGroupsResponseSchema>

export const PagedMenuItemsResponseSchema = z
  .intersection(
    PagedAfterOnlyCursorResponseSchema,
    z.object({
      items: z
        .array(MenuItemBaseSchema)
        .meta({ description: "List of menu items for a given restaurant's menu." })
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'PagedMenuItemsResponse' })

export type PagedMenuItemsResponse = z.infer<typeof PagedMenuItemsResponseSchema>

export const PagedMenuModifierGroupsResponseSchema = z
  .intersection(
    PagedAfterOnlyCursorResponseSchema,
    z.object({
      modifierGroups: z
        .array(MenuModifierGroupSchema)
        .meta({
          description:
            "List of modifier groups for the given menu item on the given restaurant's menu",
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'PagedMenuModifierGroupsResponse' })

export type PagedMenuModifierGroupsResponse = z.infer<typeof PagedMenuModifierGroupsResponseSchema>

export const PagedVariationsResponseSchema = z
  .intersection(
    PagedAfterOnlyCursorResponseSchema,
    z.object({
      variations: z
        .array(VariationSchema)
        .meta({
          description: "List of variations for the given menu item on the given restaurant's menu",
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'PagedVariationsResponse' })

export type PagedVariationsResponse = z.infer<typeof PagedVariationsResponseSchema>

export const PasswordResetFlowResponseSchema = z
  .object({
    email: z.string().meta({ description: "The consumer's email address." }).exactOptional(),
    globalUserId: z
      .string()
      .meta({ description: 'Global identifier for consumer and tenant.' })
      .exactOptional(),
  })
  .meta({
    examples: [{ email: 'example@just-eat.com', globalUserId: '8It2lEaJjG82nJtxO00Iab0CoF0=' }],
  })
  .meta({ ref: 'PasswordResetFlowResponse' })

export type PasswordResetFlowResponse = z.infer<typeof PasswordResetFlowResponseSchema>

export const RequestRestaurantSchema = z
  .object({
    menuId: z.string().meta({ description: "Id of the restaurant's menu" }).exactOptional(),
    restaurantId: z.string().meta({ description: 'Id of the restaurant' }),
  })
  .meta({ ref: 'RequestRestaurant' })

export type RequestRestaurant = z.infer<typeof RequestRestaurantSchema>

export const PredictiveSearchRequestSchema = z
  .object({
    location: z.string().meta({ description: "User's location" }).exactOptional(),
    restaurants: z
      .array(RequestRestaurantSchema)
      .max(2000)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Restaurants that can be included in the search' }),
    searchTerm: z
      .string()
      .min(1)
      .meta({ description: "User's search term - at least one character required" }),
  })
  .meta({
    examples: [
      {
        location: 'BS1',
        restaurants: [{ restaurantId: '1234' }, { menuId: '678', restaurantId: '1235' }],
        searchTerm: 'Pizza',
      },
    ],
  })
  .meta({ ref: 'PredictiveSearchRequest' })

export type PredictiveSearchRequest = z.infer<typeof PredictiveSearchRequestSchema>

export const PredictiveSearchResponseItemSchema = z
  .object({
    category: z
      .enum(['Restaurant', 'Cuisine', 'Dish'])
      .meta({ description: 'Grouping to which term belongs' })
      .exactOptional(),
    suggestedTerm: z.string().meta({ description: 'Suggested search term' }).exactOptional(),
  })
  .meta({ examples: [{ category: 'Restaurant', suggestedTerm: 'Pizza Palace' }] })
  .meta({ ref: 'PredictiveSearchResponseItem' })

export type PredictiveSearchResponseItem = z.infer<typeof PredictiveSearchResponseItemSchema>

export const PredictiveSearchResponseSchema = z
  .object({
    suggestions: z
      .array(PredictiveSearchResponseItemSchema)
      .max(10)
      .meta({ description: 'Ordered list of suggested term completions' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        suggestions: [
          { category: 'Restaurant', suggestedTerm: 'Pizza Palace' },
          { category: 'Cuisine', suggestedTerm: 'Pizza' },
          { category: 'Dish', suggestedTerm: 'Large Hawaiian' },
        ],
      },
    ],
  })
  .meta({ ref: 'PredictiveSearchResponse' })

export type PredictiveSearchResponse = z.infer<typeof PredictiveSearchResponseSchema>

export const ProductRecommendationsResponseSchema = z
  .object({
    recommendations: z
      .array(
        z
          .object({
            confidence: z
              .number()
              .meta({
                description:
                  'Gets or sets the confidence level of this recommendation (between 0 and 1).',
              })
              .exactOptional(),
            imageUrl: z
              .string()
              .meta({ description: 'The URL of the image, if available, to display with the view' })
              .exactOptional(),
            productId: z
              .string()
              .meta({
                description: 'Gets or sets the id of the product that is being recommended.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Contains information for a single recommended product.' }),
      )
      .meta({
        description:
          'Gets or sets an array of products that are recommended for the source product.',
      })
      .exactOptional(),
    renderWithView: z
      .string()
      .meta({
        description:
          'Gets or sets the name of the UI component that the client should use to display the recommendations,\r\nwhich is taken from the experiment data for the user.',
      })
      .exactOptional(),
    restaurantId: z
      .string()
      .meta({ description: 'Gets or sets the restaurant id' })
      .exactOptional(),
  })
  .meta({ description: 'Contains all recommendations for a product.' })
  .meta({ ref: 'ProductRecommendationsResponse' })

export type ProductRecommendationsResponse = z.infer<typeof ProductRecommendationsResponseSchema>

export const ProductWithOfflineStatusSchema = z
  .object({
    CategoryIds: z
      .array(z.string())
      .meta({ description: 'List of Category IDs this product belongs to.' })
      .exactOptional(),
    Description: z.string().meta({ description: 'Product description.' }).exactOptional(),
    Id: z.string().meta({ description: 'Product identifier.' }).exactOptional(),
    IsOffline: z
      .boolean()
      .meta({ description: 'True if this Product is not available to purchase.' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Product name.' }).exactOptional(),
    NextAvailableAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Time when product will be brought back online.' })
      .exactOptional(),
    Price: z
      .object({
        CurrencyCode: z
          .string()
          .meta({ description: 'The currency of this Price in ISO 4217 format.' })
          .exactOptional(),
        Value: z
          .number()
          .meta({ description: 'The value of this Price in the minor unit of the currency.' })
          .exactOptional(),
      })
      .meta({ description: 'The price of this Product.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ProductWithOfflineStatus' })

export type ProductWithOfflineStatus = z.infer<typeof ProductWithOfflineStatusSchema>

export const ProductsResponseSchema = z
  .object({
    Paging: z
      .object({
        Cursors: z
          .object({
            After: z
              .string()
              .meta({
                description:
                  'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Consists of cursors markers used in pagination.' })
          .exactOptional(),
      })
      .meta({ description: 'Consists of pagination information.' })
      .exactOptional(),
    Products: z
      .array(ProductWithOfflineStatusSchema)
      .meta({ description: 'List of products for a given restaurant.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ProductsResponse' })

export type ProductsResponse = z.infer<typeof ProductsResponseSchema>

export const PromotedPlacementActivePlacementSchema = z
  .looseObject({
    availableActions: z
      .array(z.enum(['adjustBudget', 'cancel', 'pause', 'resume', 'undoCancel']))
      .meta({ description: 'A list of the currently supported actions for this placement.' })
      .exactOptional(),
    deliveryArea: z
      .string()
      .meta({ description: 'The postcode or location that the placement applies to.' }),
    placementId: z.string().meta({ description: 'The unique identifier of the placement.' }),
    purchaseDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The UTC date and time at which this placement was purchased.' }),
    status: z
      .object({
        budget: z
          .looseObject({
            code: z
              .enum(['budgetLow', 'budgetExhausted'])
              .meta({
                description:
                  "The status code that describes this placement's current budget status.",
              }),
          })
          .meta({ description: 'The budget status of this placement.' })
          .exactOptional(),
        contract: z
          .looseObject({
            cancellableAfterDate: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The UTC date and time after which this placement may be cancelled. Available if the status code is `inNonCancellablePeriod`.',
              })
              .exactOptional(),
            code: z
              .enum(['inNonCancellablePeriod', 'cancelled'])
              .meta({
                description: "The status code that describes this placement's contract status.",
              }),
            endDate: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The UTC date and time at which this placement will end. Available if the status code is "cancelled".',
              })
              .exactOptional(),
          })
          .meta({ description: "The status of this placement's contract." })
          .exactOptional(),
        pause: z
          .looseObject({
            code: z
              .literal('paused')
              .meta({
                description: "The status code that describes this placement's pause status.",
              }),
            pauseDate: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The UTC date and time at which this placement was paused as a result of a manual action. Available if the status code is "paused".',
              })
              .exactOptional(),
            resumeDate: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The UTC date and time at which this placement is scheduled to be resumed. Available if the status code is "paused" and a resume date was specified.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The pause status of this placement.' })
          .exactOptional(),
      })
      .meta({
        description:
          "Contains status information for different aspects of this placement. 'normal' status is assumed if no additional status information is available.",
      }),
    weeklyBudget: z
      .object({
        maximumAllowable: z
          .int32()
          .meta({
            description:
              'The maximum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget that exceeds this amount.',
          }),
        minimumAllowable: z
          .int32()
          .meta({
            description:
              'The minimum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget lower than this amount.',
          }),
        recommended: z
          .int32()
          .meta({
            description:
              'The recommended budget for this week so that the budget does not run out in the smallest unit of local currency (e.g., pence).',
          }),
        remaining: z
          .int32()
          .meta({
            description:
              'The remaining budget for this week in the smallest unit of local currency (e.g., pence).',
          }),
        total: z
          .int32()
          .meta({
            description:
              'The total budget for this week in the smallest unit of local currency (e.g., pence).',
          }),
      })
      .meta({ description: 'Contains information about the weekly budget for this placement.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'PromotedPlacementActivePlacement' })

export type PromotedPlacementActivePlacement = z.infer<
  typeof PromotedPlacementActivePlacementSchema
>

export const PromotedPlacementActivePlacementsForRestaurantResponseSchema = z
  .looseObject({
    contract: z
      .object({
        nonCancellablePeriodEndDate: z
          .string()
          .meta({
            description:
              'The UTC time after which the non-cancellable period ends for this restaurant. If not specified, this restaurant has week-by-week rolling contracts.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Information about the contract for this restaurant.' })
      .exactOptional(),
    metadata: z
      .looseObject({
        currency: z
          .string()
          .meta({
            description:
              'The currency used for the budget data in ISO 4217 format, e.g., GBP, EUR or AUD.',
          })
          .exactOptional(),
        effectiveDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The UTC time at which the request was processed for relative time calculations.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Additional metadata that may assist the rendering of the response.' })
      .exactOptional(),
    placements: z
      .array(PromotedPlacementActivePlacementSchema)
      .meta({ description: 'List of promoted placements active for a given restaurant.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'PromotedPlacementActivePlacementsForRestaurantResponse' })

export type PromotedPlacementActivePlacementsForRestaurantResponse = z.infer<
  typeof PromotedPlacementActivePlacementsForRestaurantResponseSchema
>

export const PromotedPlacementAvailablePlacementSchema = z
  .looseObject({
    deliveryArea: z
      .string()
      .meta({
        description: 'The postcode or location that is available for starting a placement.',
      }),
    inAllowList: z
      .boolean()
      .meta({
        description:
          'Indicates whether this placement is in the allow list for self-service purchase by the restaurant partner.',
      })
      .exactOptional(),
    weeklyBudget: z
      .looseObject({
        maximumAllowable: z
          .int32()
          .meta({
            description:
              'The maximum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget that exceeds this amount.',
          }),
        minimumAllowable: z
          .int32()
          .meta({
            description:
              'The minimum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget lower than this amount.',
          }),
        recommended: z
          .int32()
          .meta({
            description:
              'The recommended budget for this week so that the budget does not run out in the smallest unit of local currency (e.g., pence).',
          }),
      })
      .meta({
        description:
          'Contains information about the required weekly budget for this placement location.',
      }),
  })
  .meta({
    examples: [
      {
        deliveryArea: 'NW6',
        inAllowList: true,
        weeklyBudget: { maximumAllowable: 100000, minimumAllowable: 500, recommended: 13000 },
      },
    ],
  })
  .meta({ ref: 'PromotedPlacementAvailablePlacement' })

export type PromotedPlacementAvailablePlacement = z.infer<
  typeof PromotedPlacementAvailablePlacementSchema
>

export const PromotedPlacementAvailablePlacementsForRestaurantResponseSchema = z
  .looseObject({
    metadata: z
      .looseObject({
        currency: z
          .string()
          .meta({
            description:
              'The currency used for the budget data in ISO 4217 format, e.g., GBP, EUR or AUD.',
          })
          .exactOptional(),
        effectiveDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The UTC time at which the request was processed for relative time calculations.',
          })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({ description: "The restaurant's timezone in IANA format, e.g., Europe/London." })
          .exactOptional(),
      })
      .meta({ description: 'Additional metadata that may assist the rendering of the response.' })
      .exactOptional(),
    placements: z
      .array(PromotedPlacementAvailablePlacementSchema)
      .meta({
        description: 'List of promoted placements available for purchase for a given restaurant.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PromotedPlacementAvailablePlacementsForRestaurantResponse' })

export type PromotedPlacementAvailablePlacementsForRestaurantResponse = z.infer<
  typeof PromotedPlacementAvailablePlacementsForRestaurantResponseSchema
>

export const PromotedPlacementCancelPlacementRequestSchema = z
  .xor([
    z.looseObject({
      cancellationEffective: z
        .literal('atEndOfWeek')
        .meta({ description: 'When the cancellation should take effect.' }),
    }),
    z.looseObject({
      cancellationEffective: z
        .literal('atSpecifiedTime')
        .meta({ description: 'When the cancellation should take effect.' }),
      cancellationTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The UTC time at which the cancellation should take effect.' }),
    }),
  ])
  .meta({ examples: [{ cancellationEffective: 'atEndOfWeek' }] })
  .meta({ ref: 'PromotedPlacementCancelPlacementRequest' })

export type PromotedPlacementCancelPlacementRequest = z.infer<
  typeof PromotedPlacementCancelPlacementRequestSchema
>

export const PromotedPlacementCandidateRestaurantSchema = z
  .looseObject({
    rank: z
      .number()
      .meta({
        description:
          'The relative rank of this candidate restaurant in relation to others in the response. A smaller number indicates that this restaurant should be shown closer to the beginning of the list.',
      })
      .exactOptional(),
    restaurantId: z
      .string()
      .meta({ description: 'The unique identifier of the candidate restaurant.' })
      .exactOptional(),
  })
  .meta({ examples: [{ metadata: { key: 'value' }, rank: 1, restaurantId: '1234' }] })
  .meta({ ref: 'PromotedPlacementCandidateRestaurant' })

export type PromotedPlacementCandidateRestaurant = z.infer<
  typeof PromotedPlacementCandidateRestaurantSchema
>

export const PromotedPlacementCandidateRestaurantsResponseSchema = z
  .strictObject({
    candidateRestaurants: z
      .array(PromotedPlacementCandidateRestaurantSchema)
      .meta({
        description: 'An array of candidate restaurants that are available for Promoted Placement.',
      })
      .exactOptional(),
    metadata: z
      .looseObject({
        availableFilteredPositions: z
          .number()
          .meta({
            description:
              'The number of Promoted Placement positions available in this location when displaying a filtered list of restaurants.',
          })
          .exactOptional(),
        availableUnfilteredPositions: z
          .number()
          .meta({
            description:
              'The number of Promoted Placement positions available in this location when displaying the full list of restaurants.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Contains additional metadata that may affect the rendering of Promoted Placement candidate restaurants.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PromotedPlacementCandidateRestaurantsResponse' })

export type PromotedPlacementCandidateRestaurantsResponse = z.infer<
  typeof PromotedPlacementCandidateRestaurantsResponseSchema
>

export const PromotedPlacementPlacementInsightsSchema = z
  .looseObject({
    metadata: z
      .looseObject({
        currency: z
          .string()
          .meta({
            description:
              'The currency used in the reports in ISO 4217 format, e.g., GBP, EUR or AUD.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Additional metadata that may assist the rendering of the response.' })
      .exactOptional(),
    reports: z
      .record(
        z.string(),
        z
          .looseObject({
            data: z
              .looseObject({
                overall: z
                  .looseObject({
                    menuViews: z.int32().meta({ description: 'The total number of menu views.' }),
                    newCustomers: z
                      .int32()
                      .meta({ description: 'The total number of new customers.' }),
                    orderValue: z
                      .int32()
                      .meta({
                        description:
                          'The total order value in the smallest unit of local currency (e.g., pence).',
                      }),
                    orders: z.int32().meta({ description: 'The total number of orders.' }),
                  })
                  .meta({ description: 'Total values for this period.' })
                  .exactOptional(),
                promotedPlacement: z
                  .looseObject({
                    menuViews: z
                      .int32()
                      .meta({ description: 'The total number of promoted menu views.' }),
                    newCustomers: z
                      .int32()
                      .meta({
                        description:
                          'The total number of new customers as a result of promoted placement.',
                      }),
                    orderValue: z
                      .int32()
                      .meta({
                        description:
                          'The total order value resulting from promoted placement orders in the smallest unit of local currency (e.g., pence).',
                      }),
                    orders: z
                      .int32()
                      .meta({
                        description:
                          'The total number of orders resulting from promoted placement menu views.',
                      }),
                    placementSpend: z
                      .int32()
                      .meta({
                        description:
                          'The total amount spent on promoted placement in the smallest unit of local currency (e.g., pence).',
                      }),
                  })
                  .meta({ description: 'Total values for promoted placement in this period.' })
                  .exactOptional(),
              })
              .meta({ description: 'The placement insights data for this report period.' }),
            period: z
              .object({
                createdAt: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The UTC time at which this report was generated.' }),
                endDate: z.iso.date().meta({ description: 'The end date of this report period.' }),
                startDate: z.iso
                  .date()
                  .meta({ description: 'The start date of this report period.' }),
              })
              .meta({ description: 'Describes the time period for this report.' }),
          })
          .meta({ description: 'A report for a given time period.' }),
      )
      .meta({ description: 'Reports keyed by the name of specific time periods.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'PromotedPlacementPlacementInsights' })

export type PromotedPlacementPlacementInsights = z.infer<
  typeof PromotedPlacementPlacementInsightsSchema
>

export const PropertiesSchema = z
  .object({
    accuracyScore: z
      .number()
      .min(1)
      .max(100)
      .default(80)
      .meta({ description: 'Just Eat Takeaway address accuracy score' })
      .exactOptional(),
    geocodingProvider: z.string().meta({ description: 'the geocoding provider' }).exactOptional(),
    matchScore: z
      .number()
      .min(1)
      .max(100)
      .default(100)
      .meta({ description: 'Just Eat Takeaway address match score' })
      .exactOptional(),
  })
  .meta({
    description: 'Geometry information for consumers location',
    examples: [{ accuracyScore: 100, geocodingProvider: 'Google', matchScore: 100 }],
  })
  .meta({ ref: 'Properties' })

export type Properties = z.infer<typeof PropertiesSchema>

export const PushNotificationRegistrationUpdateSchema = z
  .strictObject({
    appType: AppTypeSchema.meta({ description: 'Application type' }).exactOptional(),
    pushNotificationToken: z
      .string()
      .nullable()
      .meta({ description: 'Push notification token' })
      .exactOptional(),
  })
  .meta({ ref: 'PushNotificationRegistrationUpdate' })

export type PushNotificationRegistrationUpdate = z.infer<
  typeof PushNotificationRegistrationUpdateSchema
>

export const PutProductBackOnTheMenuCommandSchema = z
  .strictObject({
    deletedBy: z
      .string()
      .nullable()
      .meta({ description: 'Application which requested operation e.g. Orderpad, RestaurantApp' })
      .exactOptional(),
    productIds: z
      .array(z.string())
      .nullable()
      .meta({ description: 'List of product Ids to be brought back online' })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Request date and time in ISO 8601 format' })
      .exactOptional(),
  })
  .meta({ ref: 'PutProductBackOnTheMenuCommand' })

export type PutProductBackOnTheMenuCommand = z.infer<typeof PutProductBackOnTheMenuCommandSchema>

export const RedeemCommandSchema = z
  .object({ pin: z.string().exactOptional() })
  .meta({ ref: 'RedeemCommand' })

export type RedeemCommand = z.infer<typeof RedeemCommandSchema>

export const RedeemCommandResponseSchema = z
  .object({ value: z.int32().exactOptional() })
  .meta({ ref: 'RedeemCommandResponse' })

export type RedeemCommandResponse = z.infer<typeof RedeemCommandResponseSchema>

export const RedeemPaycodeCommandSchema = z
  .object({ paycode: z.string().exactOptional() })
  .meta({ ref: 'RedeemPaycodeCommand' })

export type RedeemPaycodeCommand = z.infer<typeof RedeemPaycodeCommandSchema>

export const RedeemPaycodeResponseSchema = z
  .object({ value: z.int32().exactOptional() })
  .meta({ ref: 'RedeemPaycodeResponse' })

export type RedeemPaycodeResponse = z.infer<typeof RedeemPaycodeResponseSchema>

export const RedeliverOrderResolutionSchema = z
  .object({
    NewDueDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Updated due date for delivery of the order' })
      .exactOptional(),
    Status: z
      .enum(['DriverAtAddress', 'Repreparing'])
      .meta({ description: 'The current status of the order' })
      .exactOptional(),
  })
  .meta({ ref: 'RedeliverOrderResolution' })

export type RedeliverOrderResolution = z.infer<typeof RedeliverOrderResolutionSchema>

export const RegistrationRequestSchema = z
  .strictObject({
    appType: AppTypeSchema.meta({ description: 'Application type' }).exactOptional(),
    password: z.string().nullable().meta({ description: 'Password' }).exactOptional(),
    pushNotificationId: z
      .string()
      .nullable()
      .meta({ description: 'The id used in push notification registration' })
      .exactOptional(),
    username: z.string().nullable().meta({ description: 'Username' }).exactOptional(),
  })
  .meta({ ref: 'RegistrationRequest' })

export type RegistrationRequest = z.infer<typeof RegistrationRequestSchema>

export const RegistrationResponseSchema = z
  .strictObject({
    appType: z.string().nullable().meta({ description: 'Application type' }).exactOptional(),
    restaurantId: z
      .string()
      .nullable()
      .meta({ description: 'The Id of the restaurant' })
      .exactOptional(),
    token: z
      .string()
      .nullable()
      .meta({ description: 'Created authentication token' })
      .exactOptional(),
    userId: z.string().nullable().meta({ description: 'The Id of the user' }).exactOptional(),
  })
  .meta({ ref: 'RegistrationResponse' })

export type RegistrationResponse = z.infer<typeof RegistrationResponseSchema>

export const ReplaceRestaurantMenuRequestSchema = z
  .object({
    fileKeys: z
      .array(
        z
          .string()
          .meta({
            description: 'path to the new menu file that Was uploaded to the certain AWS s3 bucket',
          }),
      )
      .meta({
        description:
          'Array of paths to the new menu files that were uploaded to the certain AWS s3 bucket',
      })
      .exactOptional(),
  })
  .meta({
    description: 'request containing links in s3 to new menu files',
    examples: [{ fileKeys: ['3c81dq0k9bhj1bn_menu_1.pdf', '1rhj7qhr6fhjgbm_menu_2.pdf'] }],
  })
  .meta({ ref: 'ReplaceRestaurantMenuRequest' })

export type ReplaceRestaurantMenuRequest = z.infer<typeof ReplaceRestaurantMenuRequestSchema>

export const RestaurantCapabilitiesPaymentTypeItemSchema = z
  .object({
    cardTypes: z
      .array(z.enum(['AMEX', 'DK', 'MASTERCARD', 'VISA', 'VISADK']))
      .meta({ description: 'List of card types (only applies to `Card` payment type)' })
      .exactOptional(),
    maxOrderValueCents: z
      .number()
      .meta({
        description:
          'Max order value in smallest unit of relevant currency (only applies to `Cash` payment type)',
      })
      .exactOptional(),
    paymentType: z
      .enum(['ApplePay', 'Card', 'Cash', 'GooglePay', 'PayPal', 'VCO'])
      .meta({ description: 'The payment type' })
      .exactOptional(),
    selected: z
      .boolean()
      .meta({ description: 'Flag to indicate if the payment type has been selected' })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'Token to be used with the payment type (only applies to `PayPal` payment type)',
      })
      .exactOptional(),
    voucherAvailable: z
      .boolean()
      .meta({ description: 'Flag to indicate if vouchers are available for the payment type' })
      .exactOptional(),
  })
  .meta({
    examples: [{ cardTypes: ['VISA', 'MASTERCARD', 'AMEX'], paymentType: 'Card', selected: false }],
  })
  .meta({ ref: 'RestaurantCapabilitiesPaymentTypeItem' })

export type RestaurantCapabilitiesPaymentTypeItem = z.infer<
  typeof RestaurantCapabilitiesPaymentTypeItemSchema
>

export const RestaurantCapabilitiesResponseSchema = z
  .object({
    availablePaymentTypes: z
      .array(RestaurantCapabilitiesPaymentTypeItemSchema)
      .meta({ description: 'List of available payment types' })
      .exactOptional(),
    feeConfig: z
      .object({
        amountCents: z
          .number()
          .meta({ description: 'The fee amount in smallest unit of relevant currency' })
          .exactOptional(),
      })
      .meta({ description: 'Details of any additional fees' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantCapabilitiesResponse' })

export type RestaurantCapabilitiesResponse = z.infer<typeof RestaurantCapabilitiesResponseSchema>

export const RestaurantCommentsOnReviewSchema = z
  .object({
    restaurantComments: z
      .string()
      .meta({ description: 'Restaurant comments in response on the customer review' })
      .exactOptional(),
  })
  .meta({ examples: [{ restaurantComments: 'Thank you very much for positive feedback' }] })
  .meta({ ref: 'RestaurantCommentsOnReview' })

export type RestaurantCommentsOnReview = z.infer<typeof RestaurantCommentsOnReviewSchema>

export const RestaurantFinanceDetailsSchema = z
  .strictObject({
    paymentMode: z
      .enum(['CardOnly', 'CardAndCash'])
      .nullable()
      .meta({ description: 'Current payment mode' })
      .exactOptional(),
  })
  .meta({ ref: 'RestaurantFinanceDetails' })

export type RestaurantFinanceDetails = z.infer<typeof RestaurantFinanceDetailsSchema>

export const RestaurantSupportDetailsSchema = z
  .strictObject({
    phoneNumber: z
      .string()
      .nullable()
      .meta({ description: 'Phone number of the restaurant' })
      .exactOptional(),
  })
  .meta({ ref: 'RestaurantSupportDetails' })

export type RestaurantSupportDetails = z.infer<typeof RestaurantSupportDetailsSchema>

export const RestaurantTempOfflineSchema = z
  .strictObject({
    categories: z
      .array(z.string())
      .nullable()
      .meta({ description: 'List of current temp offline categories' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .nullable()
      .meta({ description: 'Temp offline type' })
      .exactOptional(),
  })
  .meta({ ref: 'RestaurantTempOffline' })

export type RestaurantTempOffline = z.infer<typeof RestaurantTempOfflineSchema>

export const RestaurantConfigurationSchema = z
  .strictObject({
    addressCity: z.string().nullable().meta({ description: 'Address city' }).exactOptional(),
    addressLine1: z.string().nullable().meta({ description: 'Address line 1' }).exactOptional(),
    brandName: z
      .string()
      .nullable()
      .meta({ description: 'Name of the brand this restaurant belongs to' })
      .exactOptional(),
    financeDetails: RestaurantFinanceDetailsSchema.meta({
      description: 'Restaurant finance details',
    }).exactOptional(),
    geoLocation: GeoLocationSchema.meta({ description: 'Geo location details' }).exactOptional(),
    isDmsEnabled: z.boolean().meta({ description: 'Is DMS enabled' }).exactOptional(),
    isFlypayEposEnabled: z.boolean().meta({ description: 'Is Flypay enabled' }).exactOptional(),
    isRdsRestaurant: z.boolean().meta({ description: 'Is it RDS restaurant' }).exactOptional(),
    logoUrl: z.string().nullable().meta({ description: 'Logo URL' }).exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the restaurant' }).exactOptional(),
    phoneNumber: z.string().nullable().meta({ description: 'Phone number' }).exactOptional(),
    postalCode: z
      .string()
      .nullable()
      .meta({ description: 'Post code of the restaurant' })
      .exactOptional(),
    supportDetails: RestaurantSupportDetailsSchema.meta({
      description: 'Restaurant support details',
    }).exactOptional(),
    tempOffline: RestaurantTempOfflineSchema.meta({
      description: 'Details of temp offline',
    }).exactOptional(),
    website: z
      .string()
      .nullable()
      .meta({ description: 'Web site address of the restaurant' })
      .exactOptional(),
  })
  .meta({ ref: 'RestaurantConfiguration' })

export type RestaurantConfiguration = z.infer<typeof RestaurantConfigurationSchema>

export const RestaurantDeliveryFeesSchema = z
  .object({
    bands: z
      .array(
        z.object({
          fee: z
            .number()
            .meta({
              description: 'The delivery fee, in the smallest unit of local currency (e.g. pence).',
            })
            .exactOptional(),
          minimumAmount: z
            .number()
            .meta({
              description:
                'The minimum order value (excluding fees) when this fee band applies. The fee with the highest `minimumAmount` that is less than or equal to order value applies. This is in the smallest unit of local currency (e.g. pence).',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Collection of delivery fee bands' })
      .exactOptional(),
    minimumOrderValue: z
      .number()
      .meta({
        description:
          'The minimum order value (excluding fees) required, in the smallest unit of local currency (e.g. pence).',
      })
      .exactOptional(),
    restaurantId: z
      .string()
      .meta({ description: 'The identifier of the restaurant' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantDeliveryFees' })

export type RestaurantDeliveryFees = z.infer<typeof RestaurantDeliveryFeesSchema>

export const RestaurantDetailsLocationPositionSchema = z
  .object({
    coordinates: z
      .array(z.number())
      .length(2)
      .meta({ description: 'longitude and latitude' })
      .exactOptional(),
    type: z.literal('Point').meta({ description: 'type of primitive' }).exactOptional(),
  })
  .meta({ description: 'Geoposition of the restaurant in GeoJSON format' })
  .meta({ ref: 'RestaurantDetailsLocationPosition' })

export type RestaurantDetailsLocationPosition = z.infer<
  typeof RestaurantDetailsLocationPositionSchema
>

export const RestaurantDetailsLocationSchema = z
  .object({
    city: z.string().meta({ description: 'City of the restaurant' }).exactOptional(),
    country: z.string().meta({ description: 'Country of the restaurant' }).exactOptional(),
    geoPosition: RestaurantDetailsLocationPositionSchema.meta({
      description: 'Geoposition of the restaurant',
    }).exactOptional(),
    postalCode: z.string().meta({ description: 'Post code of the restaurant' }).exactOptional(),
    region: z.string().meta({ description: 'Region of the restaurant' }).exactOptional(),
    streetAddress: z
      .string()
      .meta({ description: 'Street address of the restaurant' })
      .exactOptional(),
  })
  .meta({ description: 'Location of the restaurant' })
  .meta({ ref: 'RestaurantDetailsLocation' })

export type RestaurantDetailsLocation = z.infer<typeof RestaurantDetailsLocationSchema>

export const RestaurantDetailsResponseSchema = z
  .object({
    allergenInformation: z
      .object({
        phoneNumber: z
          .string()
          .meta({ description: 'Phone number to contact restaurant about allergens' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'Page with information about allergens' })
          .exactOptional(),
      })
      .meta({ description: 'Allergen details of the restaurant' })
      .exactOptional(),
    contactOptions: z
      .object({
        emails: z
          .array(
            z
              .object({
                email: z.string().meta({ description: 'Email contact' }).exactOptional(),
                usedFor: z
                  .array(
                    z
                      .enum(['Default', 'Invoice'])
                      .meta({ description: 'Array containing labels specifying email' }),
                  )
                  .max(3)
                  .meta({ description: 'Type of email contacts' })
                  .exactOptional(),
              })
              .meta({ description: 'An item in emails array containing an email with label' }),
          )
          .meta({ description: 'Array containing an email with label items' })
          .exactOptional(),
        phoneNumbers: z
          .array(
            z
              .object({
                phoneNumber: z.string().meta({ description: 'Phone number' }).exactOptional(),
                usedFor: z
                  .array(
                    z
                      .enum(['Default', 'Owner', 'Alternative'])
                      .meta({ description: 'Array containing labels specifying phone number' }),
                  )
                  .max(3)
                  .meta({ description: 'Type of phone number contacts' })
                  .exactOptional(),
              })
              .meta({ description: 'An item in emails array containing an email with label' }),
          )
          .max(3)
          .meta({ description: 'Array containing a phone number with label items' })
          .exactOptional(),
      })
      .meta({ description: 'Contact details of the restaurant' })
      .exactOptional(),
    cuisines: z
      .array(z.string().meta({ description: 'Cuisine name' }))
      .meta({ description: 'Array of cuisines of restaurant' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'A unique identifier at tenant level for a given restaurant' })
      .exactOptional(),
    legalInformation: z
      .object({
        companyNumber: z
          .string()
          .meta({ description: 'Company number of the restaurant' })
          .exactOptional(),
        registeredName: z
          .string()
          .meta({ description: 'Legal company name of the restaurant' })
          .exactOptional(),
      })
      .meta({ description: 'Legal information of the restaurant' })
      .exactOptional(),
    location: RestaurantDetailsLocationSchema.meta({
      description: 'Location of the restaurant',
    }).exactOptional(),
    name: z.string().meta({ description: 'The name of the restaurant.' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantDetailsResponse' })

export type RestaurantDetailsResponse = z.infer<typeof RestaurantDetailsResponseSchema>

export const RestaurantETAsSchema = z
  .array(
    z
      .object({
        etaAtRestaurant: z
          .number()
          .meta({ description: 'Your best estimation in minutes' })
          .exactOptional(),
        restaurantId: z
          .string()
          .meta({ description: 'The unique identifier of the restaurant.' })
          .exactOptional(),
      })
      .meta({ examples: [{ etaAtRestaurant: 1, restaurantId: '1' }] }),
  )
  .meta({ ref: 'RestaurantETAs' })

export type RestaurantETAs = z.infer<typeof RestaurantETAsSchema>

export const RestaurantErrorResponseSchema = z
  .object({
    errorCode: z
      .string()
      .meta({
        description:
          'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
      })
      .exactOptional(),
    errorId: z
      .string()
      .meta({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Specific details about the error that may assist the you in resolving the issue',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
      })
      .exactOptional(),
    statusCode: z.string().meta({ description: 'Http response status code' }).exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date-time when this request was processed' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantErrorResponse' })

export type RestaurantErrorResponse = z.infer<typeof RestaurantErrorResponseSchema>

export const RestaurantFeesSchema = z
  .object({
    bagFee: FeeSchema.meta({
      description: 'A fee applied for bags used for delivery and collection orders',
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantFees' })

export type RestaurantFees = z.infer<typeof RestaurantFeesSchema>

export const RestaurantInvoiceDownloadInformationSchema = z
  .object({
    downloadUrl: z
      .string()
      .meta({ description: 'The URL to download invoice content' })
      .exactOptional(),
    expires: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time when the download URL expires and becomes invalid to download invoice content',
      })
      .exactOptional(),
  })
  .meta({
    description: 'An information to download invoice content',
    examples: [
      {
        downloadUrl:
          'https://invoicesbucket.s3.eu-west-1.amazonaws.com/123456.html?X-Amz-Expires=60&x-amz-security-token=qw12qw12&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ABABABABAB/20201007/eu-west-1/s3/aws4_request&X-Amz-Date=20201007T162255Z&X-Amz-SignedHeaders=host;x-amz-security-token&X-Amz-Signature=34rt34rt',
        expires: '2020-10-07T16:23:55.000Z',
      },
    ],
  })
  .meta({ ref: 'RestaurantInvoiceDownloadInformation' })

export type RestaurantInvoiceDownloadInformation = z.infer<
  typeof RestaurantInvoiceDownloadInformationSchema
>

export const RestaurantInvoiceSummarySchema = z
  .object({
    accountBalance: z
      .number()
      .meta({
        description:
          'Restaurant account balance at the end of the invoice period in smallest unit of relevant currency',
      })
      .exactOptional(),
    createdDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The invoice created date' })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({ description: 'The ISO-4217 currency code associated with the invoice' })
      .exactOptional(),
    endDate: z.iso
      .date()
      .meta({ description: 'The end date of the invoice period' })
      .exactOptional(),
    id: z.string().meta({ description: 'The Id of the invoice' }).exactOptional(),
    invoiceAmount: z
      .number()
      .meta({
        description: 'Invoice amount for the invoice period in smallest unit of relevant currency',
      })
      .exactOptional(),
    startDate: z.iso
      .date()
      .meta({ description: 'The start date of the invoice period' })
      .exactOptional(),
  })
  .meta({ description: 'An invoice summary for the invoice period' })
  .meta({ ref: 'RestaurantInvoiceSummary' })

export type RestaurantInvoiceSummary = z.infer<typeof RestaurantInvoiceSummarySchema>

export const RestaurantInvoicesSchema = z
  .object({
    invoices: z
      .array(RestaurantInvoiceSummarySchema)
      .meta({ description: 'List of restaurant invoice summaries' })
      .exactOptional(),
    paging: z
      .object({
        cursors: z
          .object({
            after: z
              .string()
              .meta({
                description:
                  'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached',
              })
              .exactOptional(),
          })
          .meta({ description: 'Consists of cursor markers used in pagination' })
          .exactOptional(),
      })
      .meta({ description: 'Consists of pagination information' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantInvoices' })

export type RestaurantInvoices = z.infer<typeof RestaurantInvoicesSchema>

export const RestaurantOfflineStatusSchema = z
  .object({
    AllowRestaurantOverride: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether a restaurant should be allowed to reverse this offline status change through calls to the Restaurant Events endpoints.',
      })
      .exactOptional(),
    IsOffline: z
      .boolean()
      .meta({ description: 'Represents the current offline status of the restaurant.' })
      .exactOptional(),
    RestaurantId: z
      .string()
      .meta({
        description:
          'The unique identifier of the restaurant that has their offline status changed.',
      })
      .exactOptional(),
    Tenant: z
      .enum(['au', 'dk', 'es', 'ie', 'it', 'no', 'uk', 'nz'])
      .meta({
        description: 'The two letter country code for the market in which the restaurant operates.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      { AllowRestaurantOverride: false, IsOffline: true, RestaurantId: '123456', Tenant: 'uk' },
    ],
  })
  .meta({ ref: 'RestaurantOfflineStatus' })

export type RestaurantOfflineStatus = z.infer<typeof RestaurantOfflineStatusSchema>

export const RestaurantOrderAppliedDiscountSchema = z
  .object({
    discountAmount: z
      .number()
      .meta({ description: 'The discount value in smallest unit of relevant currency' })
      .exactOptional(),
    type: z
      .enum(['Percent', 'FirstTimeCustomer', 'StampCard'])
      .meta({ description: 'The type of discount' })
      .exactOptional(),
  })
  .meta({ description: 'A discount item in an order' })
  .meta({ ref: 'RestaurantOrderAppliedDiscount' })

export type RestaurantOrderAppliedDiscount = z.infer<typeof RestaurantOrderAppliedDiscountSchema>

export const RestaurantOrderCustomerInfoSchema = z
  .object({
    deliveryAddress: z
      .array(z.string().meta({ description: 'The address line' }))
      .nullable()
      .meta({ description: 'The delivery address of the order' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'The customer name' }).exactOptional(),
  })
  .meta({ description: 'Information about a customer' })
  .meta({ ref: 'RestaurantOrderCustomerInfo' })

export type RestaurantOrderCustomerInfo = z.infer<typeof RestaurantOrderCustomerInfoSchema>

type RestaurantOrderItemType = {
  description?: string
  itemId?: string
  itemType?: 'Product' | 'MealPart' | 'Accessory'
  name?: string
  quantity?: number
  subItems?: RestaurantOrderItemType[]
  synonym?: string
  unitPrice?: number
}

export const RestaurantOrderItemSchema: z.ZodType<RestaurantOrderItemType> = z
  .object({
    description: z.string().meta({ description: 'The description for the item' }).exactOptional(),
    itemId: z.string().meta({ description: 'The Id of the item' }).exactOptional(),
    itemType: z
      .enum(['Product', 'MealPart', 'Accessory'])
      .meta({ description: 'The type of item' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the item' }).exactOptional(),
    quantity: z.int32().meta({ description: 'The quantity of the item' }).exactOptional(),
    subItems: z
      .array(z.lazy(() => RestaurantOrderItemSchema))
      .meta({ description: 'The sub items of item, such as meal parts of the meal or accessories' })
      .exactOptional(),
    synonym: z.string().meta({ description: 'The synonym of the item' }).exactOptional(),
    unitPrice: z.number().meta({ description: 'The unit price for the item' }).exactOptional(),
  })
  .meta({ description: 'An item in an order' })
  .meta({ ref: 'RestaurantOrderItem' })

export type RestaurantOrderItem = z.infer<typeof RestaurantOrderItemSchema>

export const RestaurantOrderPriceBreakdownSchema = z
  .object({
    accountCredits: z
      .number()
      .meta({ description: 'The total amount of account credit(s) applied to the order' })
      .exactOptional(),
    discounts: z
      .number()
      .meta({ description: 'The total amount of discount(s) applied to the order' })
      .exactOptional(),
    fees: z
      .number()
      .meta({ description: 'The total amount of fees applied to the order' })
      .exactOptional(),
    items: z.number().meta({ description: 'The total amount of order items' }).exactOptional(),
    vouchers: z
      .number()
      .meta({ description: 'The total amount of voucher(s) applied to the order' })
      .exactOptional(),
  })
  .meta({
    description: 'The order price breakdown (all amounts in smallest unit of relevant currency)',
  })
  .meta({ ref: 'RestaurantOrderPriceBreakdown' })

export type RestaurantOrderPriceBreakdown = z.infer<typeof RestaurantOrderPriceBreakdownSchema>

export const RestaurantOrderPaymentInfoSchema = z
  .object({
    fees: z
      .array(
        z.object({
          type: z
            .string()
            .meta({ description: 'The type of fee, such as delivery or card' })
            .exactOptional(),
          value: z
            .number()
            .meta({ description: 'The fee value in smallest unit of relevant currency' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The fees applied to the order' })
      .exactOptional(),
    paidDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time the order was paid for, if known' })
      .exactOptional(),
    paymentLines: z
      .array(
        z
          .object({
            fee: z
              .number()
              .meta({ description: 'The payment fee in smallest unit of relevant currency' })
              .exactOptional(),
            paymentMethod: z
              .string()
              .meta({ description: 'The payment method, such as cash or card' })
              .exactOptional(),
            value: z
              .number()
              .meta({ description: 'The payment value in smallest unit of relevant currency' })
              .exactOptional(),
          })
          .meta({ description: 'An individual payment line' }),
      )
      .meta({ description: 'The payment lines' })
      .exactOptional(),
  })
  .meta({ description: 'Information about a payment' })
  .meta({ ref: 'RestaurantOrderPaymentInfo' })

export type RestaurantOrderPaymentInfo = z.infer<typeof RestaurantOrderPaymentInfoSchema>

export const RestaurantOrderDetailsSchema = z
  .object({
    appliedDiscounts: z
      .array(RestaurantOrderAppliedDiscountSchema)
      .meta({ description: 'List of restaurant applied discounts' })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'The ISO-4217 currency code associated with the all prices and money amounts in order details',
      })
      .exactOptional(),
    customerInfo: RestaurantOrderCustomerInfoSchema.meta({
      description: 'Information about a customer',
    }).exactOptional(),
    deliveryPrice: z
      .number()
      .meta({ description: 'The order delivery price in smallest unit of relevant currency' })
      .exactOptional(),
    dueDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The due date of the order' })
      .exactOptional(),
    friendlyId: z.string().meta({ description: 'The friendly order Id' }).exactOptional(),
    id: z.string().meta({ description: 'The Id of the order' }).exactOptional(),
    orderItems: z
      .array(RestaurantOrderItemSchema)
      .meta({ description: 'List of restaurant order items' })
      .exactOptional(),
    orderNote: z
      .string()
      .nullable()
      .meta({ description: 'The customer note to the order' })
      .exactOptional(),
    orderPrice: z
      .number()
      .meta({ description: 'The order price in smallest unit of relevant currency' })
      .exactOptional(),
    orderPriceBreakdown: RestaurantOrderPriceBreakdownSchema.meta({
      description: 'The order price breakdown (all amounts in smallest unit of relevant currency)',
    }).exactOptional(),
    orderStatus: z
      .enum(['Completed', 'Cancelled'])
      .meta({ description: 'Status of completed order' })
      .exactOptional(),
    paymentInfo: RestaurantOrderPaymentInfoSchema.meta({
      description: 'Information about a payment',
    }).exactOptional(),
    paymentType: z
      .enum(['Card', 'Cash'])
      .meta({ description: 'The payment type (cash or card)' })
      .exactOptional(),
    placedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The order placed date' })
      .exactOptional(),
    previousRestaurantOrderCount: z
      .number()
      .meta({
        description: "The customer's previous total number of orders made to this restaurant",
      })
      .exactOptional(),
    previousTotalOrderCount: z
      .number()
      .meta({
        description: "The customer's previous total number of orders made to all restaurants",
      })
      .exactOptional(),
    promptAsap: z
      .boolean()
      .meta({
        description: 'The flag that shows whether the customer awaits an order as soon as possible',
      })
      .exactOptional(),
    serviceType: z
      .enum(['Delivery', 'Collection', 'DineIn'])
      .meta({ description: 'Type of service (collection, delivery or dine-in)' })
      .exactOptional(),
    statusReason: z
      .enum([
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
      ])
      .meta({ description: "The reason for the order's status, if known" })
      .exactOptional(),
    transactionReference: z
      .string()
      .meta({ description: 'The payment transaction reference, if known' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantOrderDetails' })

export type RestaurantOrderDetails = z.infer<typeof RestaurantOrderDetailsSchema>

export const RestaurantOrderSummarySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The ISO-4217 currency code associated with the order price' })
      .exactOptional(),
    deliveryPrice: z
      .number()
      .meta({ description: 'The order delivery price in smallest unit of relevant currency' })
      .exactOptional(),
    friendlyId: z.string().meta({ description: 'The friendly order Id' }).exactOptional(),
    id: z.string().meta({ description: 'The Id of the order' }).exactOptional(),
    orderPrice: z
      .number()
      .meta({ description: 'The order price in smallest unit of relevant currency' })
      .exactOptional(),
    orderStatus: z
      .enum(['Completed', 'Cancelled'])
      .meta({ description: 'Status of completed order' })
      .exactOptional(),
    paymentType: z
      .enum(['Card', 'Cash'])
      .meta({ description: 'The payment type (cash or card)' })
      .exactOptional(),
    placedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The order placed date' })
      .exactOptional(),
    serviceType: z
      .enum(['Collection', 'Delivery', 'DineIn'])
      .meta({ description: 'Type of service (collection, delivery or dine-in)' })
      .exactOptional(),
  })
  .meta({ description: 'An order summary' })
  .meta({ ref: 'RestaurantOrderSummary' })

export type RestaurantOrderSummary = z.infer<typeof RestaurantOrderSummarySchema>

export const RestaurantOrderHistorySchema = z
  .object({
    orders: z
      .array(RestaurantOrderSummarySchema)
      .meta({ description: 'List of restaurant order summaries' })
      .exactOptional(),
    paging: z
      .object({
        cursors: z
          .object({
            after: z
              .string()
              .meta({
                description:
                  'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached',
              })
              .exactOptional(),
          })
          .meta({ description: 'Consists of cursors markers used in pagination' })
          .exactOptional(),
      })
      .meta({ description: 'Consists of pagination information' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantOrderHistory' })

export type RestaurantOrderHistory = z.infer<typeof RestaurantOrderHistorySchema>

export const RestaurantOrderSummariesSchema = z
  .object({
    count: z
      .int32()
      .meta({ description: 'Total number of all orders for date range' })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({ description: 'The ISO-4217 currency code associated with the total values' })
      .exactOptional(),
    totalCardOrderValue: z
      .number()
      .meta({ description: 'Total value of card orders for date range' })
      .exactOptional(),
    totalCashOrderValue: z
      .number()
      .meta({ description: 'Total value of cash orders for date range' })
      .exactOptional(),
    totalCollectionOrderValue: z
      .number()
      .meta({ description: 'Total value of collection orders for date range' })
      .exactOptional(),
    totalDeliveryOrderValue: z
      .number()
      .meta({ description: 'Total value of delivery orders for date range' })
      .exactOptional(),
    totalDeliveryPriceValue: z
      .number()
      .meta({ description: 'Total delivery price value for date range' })
      .exactOptional(),
    totalDineInOrderValue: z
      .number()
      .meta({ description: 'Total value of dine-in orders for date range' })
      .exactOptional(),
    totalOrderValue: z
      .number()
      .meta({ description: 'Total value of all orders for date range' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantOrderSummaries' })

export type RestaurantOrderSummaries = z.infer<typeof RestaurantOrderSummariesSchema>

export const RestaurantPromotedPlacementInfoSchema = z
  .object({
    defaultPromoted: z
      .boolean()
      .meta({ description: 'Should be promoted by default' })
      .exactOptional(),
    restaurantId: z.string().meta({ description: 'Id of the restaurant' }).exactOptional(),
  })
  .meta({ examples: [{ defaultPromoted: true, restaurantId: '84335' }] })
  .meta({ ref: 'RestaurantPromotedPlacementInfo' })

export type RestaurantPromotedPlacementInfo = z.infer<typeof RestaurantPromotedPlacementInfoSchema>

export const RestaurantReviewsSchema = z
  .object({
    reviews: z
      .array(
        z.object({
          approvedRestaurantComments: z
            .string()
            .nullable()
            .meta({
              description:
                'Any comments left by the restaurant in response to the review approved by a moderator',
            })
            .exactOptional(),
          customerComments: z
            .string()
            .nullable()
            .meta({ description: 'Any comments left by the customer in their review' })
            .exactOptional(),
          customerName: z
            .string()
            .meta({ description: 'The (first) name of the customer who left the review' })
            .exactOptional(),
          friendlyOrderId: z
            .string()
            .meta({ description: 'The friendly order Id the review is associated with' })
            .exactOptional(),
          id: z.string().meta({ description: 'The Id of the review' }).exactOptional(),
          rateDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time on which the order was made' })
            .exactOptional(),
          ratingAverage: z
            .number()
            .meta({ description: 'The average score left by the customer' })
            .exactOptional(),
          restaurantComments: z
            .string()
            .nullable()
            .meta({ description: 'Any comments left by the restaurant in response to the review' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of restaurant reviews' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantReviews' })

export type RestaurantReviews = z.infer<typeof RestaurantReviewsSchema>

export const RestaurantReviewsRatingBreakdownSchema = z
  .object({
    badRatingsCount: z
      .int32()
      .meta({ description: 'The count of bad (1,2 stars) ratings across all reviews' })
      .exactOptional(),
    goodRatingsCount: z
      .int32()
      .meta({ description: 'The count of good (5,6 stars) ratings across all reviews' })
      .exactOptional(),
    neutralRatingsCount: z
      .int32()
      .meta({ description: 'The count of neutral (3,4 stars) ratings across all reviews' })
      .exactOptional(),
  })
  .meta({ ref: 'RestaurantReviewsRatingBreakdown' })

export type RestaurantReviewsRatingBreakdown = z.infer<
  typeof RestaurantReviewsRatingBreakdownSchema
>

export const RestaurantReviewsSummarySchema = z
  .object({
    ratingAverage: z
      .number()
      .meta({ description: 'The average score of all reviews' })
      .exactOptional(),
    ratingsBreakdown: z
      .object({
        delivery: RestaurantReviewsRatingBreakdownSchema.meta({
          description:
            'The breakdown of good/neutral/bad delivery experience ratings across all reviews',
        }).exactOptional(),
        overall: RestaurantReviewsRatingBreakdownSchema.meta({
          description:
            'The breakdown of good/neutral/bad overall experience ratings across all reviews',
        }).exactOptional(),
        quality: RestaurantReviewsRatingBreakdownSchema.meta({
          description:
            'The breakdown of good/neutral/bad quality experience ratings across all reviews',
        }).exactOptional(),
        service: RestaurantReviewsRatingBreakdownSchema.meta({
          description:
            'The breakdown of good/neutral/bad service experience ratings across all reviews',
        }).exactOptional(),
      })
      .meta({
        description: 'The breakdown of good/neutral/bad reviews for different types of ratings',
      })
      .exactOptional(),
    reviewsCount: z.int32().meta({ description: 'The count of all reviews' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantReviewsSummary' })

export type RestaurantReviewsSummary = z.infer<typeof RestaurantReviewsSummarySchema>

export const RestaurantSearchProductSchema = z
  .object({
    fullName: z.string().meta({ description: 'The full name of the product' }).exactOptional(),
    price: z.number().meta({ description: 'The price of the product' }).exactOptional(),
    productId: z.string().meta({ description: 'The id of the product' }).exactOptional(),
  })
  .meta({ examples: [{ fullName: 'Chicken Korma', price: 799, productId: '289347' }] })
  .meta({ ref: 'RestaurantSearchProduct' })

export type RestaurantSearchProduct = z.infer<typeof RestaurantSearchProductSchema>

export const RestaurantSearchResponseItemSchema = z
  .object({
    isSponsored: z
      .boolean()
      .meta({
        description:
          'Flag to indicate if the restaurant is sponsored, so has been promoted to the top of the results',
      })
      .exactOptional(),
    products: z
      .array(RestaurantSearchProductSchema)
      .meta({
        description:
          'Ordered list of products available from the restaurant which matched the search term',
      })
      .exactOptional(),
    restaurantId: z.string().meta({ description: 'The id of the restaurant' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantSearchResponseItem' })

export type RestaurantSearchResponseItem = z.infer<typeof RestaurantSearchResponseItemSchema>

export const RestaurantSearchResponseSchema = z
  .object({
    restaurants: z
      .array(RestaurantSearchResponseItemSchema)
      .meta({ description: 'Ordered list of restaurants' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantSearchResponse' })

export type RestaurantSearchResponse = z.infer<typeof RestaurantSearchResponseSchema>

export const RestaurantSettingsResponseSchema = z
  .object({
    isMenuManagementTeaserVisible: z
      .boolean()
      .meta({
        description:
          'A value indicated whether menu management teaser should be shown on restaurant edit menu page',
      })
      .exactOptional(),
  })
  .meta({
    description: 'response containing settings of the restaurant in partner centre',
    examples: [{ isMenuManagementTeaserVisible: false }],
  })
  .meta({ ref: 'RestaurantSettingsResponse' })

export type RestaurantSettingsResponse = z.infer<typeof RestaurantSettingsResponseSchema>

export const RestaurantSmileyRatingsInspectionSchema = z
  .object({
    inspectionDate: z
      .string()
      .nullable()
      .meta({
        description:
          'Date of the inspection (dd-mm-yyyy). It can be nullable if no inspection was done in the restaurant.',
      })
      .exactOptional(),
    rate: z
      .int()
      .min(1)
      .max(4)
      .nullable()
      .meta({
        description:
          'Smiley Rating of this inspection (4 - lower, 1 - higher). It can be nullable if no inspection was done in the restaurant.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'RestaurantSmileyRatingsInspection' })

export type RestaurantSmileyRatingsInspection = z.infer<
  typeof RestaurantSmileyRatingsInspectionSchema
>

export const RestaurantSmileyRatingsResponseSchema = z
  .strictObject({
    inspections: z
      .object({
        first: RestaurantSmileyRatingsInspectionSchema.meta({
          description: 'First most recent inspection',
        }).exactOptional(),
        fourth: RestaurantSmileyRatingsInspectionSchema.meta({
          description: 'Fourth most recent inspection',
        }).exactOptional(),
        second: RestaurantSmileyRatingsInspectionSchema.meta({
          description: 'Second most recent inspection',
        }).exactOptional(),
        third: RestaurantSmileyRatingsInspectionSchema.meta({
          description: 'Third most recent inspection',
        }).exactOptional(),
      })
      .meta({ description: 'Object with the last four inspections from most recent to older' })
      .exactOptional(),
    isElite: z
      .boolean()
      .meta({ description: 'Flag that ensures a restaurant is rated as Elite' })
      .exactOptional(),
    restaurantSmileyId: z.string().meta({ description: 'Restaurant Smiley Id' }).exactOptional(),
    url: z
      .string()
      .meta({
        description: 'URL for complete info of this restaurant at https://www.findsmiley.dk',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RestaurantSmileyRatingsResponse' })

export type RestaurantSmileyRatingsResponse = z.infer<typeof RestaurantSmileyRatingsResponseSchema>

export const RestaurantUpdateResponseSchema = z
  .strictObject({
    optimizelyData: z
      .xor([OptimizelyDataSchema])
      .nullable()
      .meta({ description: 'Details of current Optimizely data file and location' })
      .exactOptional(),
    ordersData: z
      .xor([OrdersDataSchema])
      .nullable()
      .meta({ description: 'Data containing all changed orders for a restaurant since last call' })
      .exactOptional(),
  })
  .meta({ ref: 'RestaurantUpdateResponse' })

export type RestaurantUpdateResponse = z.infer<typeof RestaurantUpdateResponseSchema>

export const ReverseGeocodingResponseSchema = z
  .object({
    geometry: z
      .object({
        coordinates: z
          .array(z.number())
          .length(2)
          .meta({ description: 'longitude and latitude' })
          .exactOptional(),
        type: z.string().meta({ description: 'type of primitive' }).exactOptional(),
      })
      .meta({ description: 'Geometry information for consumers location' })
      .exactOptional(),
    properties: z
      .object({
        address: z
          .array(z.string())
          .meta({ description: 'list of address chunks' })
          .exactOptional(),
      })
      .meta({ description: 'feature metadata' })
      .exactOptional(),
    type: z.string().meta({ description: 'type of primitive' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ReverseGeocodingResponse' })

export type ReverseGeocodingResponse = z.infer<typeof ReverseGeocodingResponseSchema>

export const ReviewCommentSchema = z
  .strictObject({
    comment: z
      .string()
      .nullable()
      .meta({ description: 'Comment left by customer/restaurant' })
      .exactOptional(),
    processed: z
      .boolean()
      .meta({ description: 'Will be false until processed by an agent/automation' })
      .exactOptional(),
    showText: z
      .boolean()
      .meta({
        description:
          "Text for the review comment will be hidden until it has been passed as OK. E.g. ensuring it doesn't contains swear words",
      })
      .exactOptional(),
  })
  .meta({
    description: 'Details for a review comment',
    examples: [{ comment: 'Yum!', processed: true, showText: false }],
  })
  .meta({ ref: 'ReviewComment' })

export type ReviewComment = z.infer<typeof ReviewCommentSchema>

export const ReviewScoresSchema = z
  .strictObject({
    delivery: z.int32().meta({ description: 'The delivery rating' }).exactOptional(),
    quality: z.int32().meta({ description: 'The food quality rating' }).exactOptional(),
    service: z.int32().meta({ description: 'The restaurant service rating' }).exactOptional(),
  })
  .meta({
    description: 'The star ratings given by a customer',
    examples: [{ delivery: 4, quality: 2, service: 3 }],
  })
  .meta({ ref: 'ReviewScores' })

export type ReviewScores = z.infer<typeof ReviewScoresSchema>

export const ReviewManagementDataSchema = z
  .strictObject({
    customerCity: z.string().nullable().meta({ description: 'The customers city' }).exactOptional(),
    customerComment: ReviewCommentSchema.exactOptional(),
    customerDisplayName: z
      .string()
      .nullable()
      .meta({
        description:
          'Customer name shown on the public site. Forename only to avoid disclosing PII',
      })
      .exactOptional(),
    customerEmail: z
      .email()
      .nullable()
      .meta({ description: 'The customers email' })
      .exactOptional(),
    hideFromSite: z
      .boolean()
      .meta({
        description:
          "This review is suspect (e.g. a restaurant self-reviewing) so don't display it on the public site",
      })
      .exactOptional(),
    orderDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When order was placed' })
      .exactOptional(),
    orderNumber: z.string().meta({ description: 'The user friendly order number' }).exactOptional(),
    processed: z
      .boolean()
      .meta({
        description:
          'Flag used to indicate that this review has passed through the validation process.',
      })
      .exactOptional(),
    ratings: ReviewScoresSchema.exactOptional(),
    restaurantComment: ReviewCommentSchema.exactOptional(),
    restaurantId: z.string().meta({ description: 'The restaurant partner Id' }).exactOptional(),
    restaurantName: z
      .string()
      .nullable()
      .meta({ description: 'The display name for the restaurant' })
      .exactOptional(),
    reviewDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the review was submitted' })
      .exactOptional(),
    reviewId: z
      .string()
      .nullable()
      .meta({ description: 'Identifier for ratings - will be equivalent to `RatingCode`' })
      .exactOptional(),
    tenant: z
      .string()
      .nullable()
      .meta({ description: 'A valid country code, e.g. "uk"' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ReviewManagementData' })

export type ReviewManagementData = z.infer<typeof ReviewManagementDataSchema>

export const ReviewManagementPagingSchema = z
  .strictObject({
    total: z
      .int32()
      .meta({ description: 'The total number of reviews for the current search' })
      .exactOptional(),
  })
  .meta({ description: 'Meta data for a set of reviews', examples: [{ total: 77 }] })
  .meta({ ref: 'ReviewManagementPaging' })

export type ReviewManagementPaging = z.infer<typeof ReviewManagementPagingSchema>

export const ReviewManagementPagedListSchema = z
  .strictObject({
    paging: ReviewManagementPagingSchema.exactOptional(),
    reviews: z
      .array(ReviewManagementDataSchema)
      .nullable()
      .meta({ description: 'The current page of reviews' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ReviewManagementPagedList' })

export type ReviewManagementPagedList = z.infer<typeof ReviewManagementPagedListSchema>

export const RichMediaImageBatchResponseSchema = z
  .object({
    batchStatus: z
      .enum(['Queued', 'Running', 'Succeeded', 'PartiallySucceeded', 'Failed', 'Cancelled'])
      .meta({ description: 'The status of batch request' }),
    images: z
      .array(
        z.object({
          failureReason: z
            .string()
            .meta({
              description: 'Can contain additional information about image publishing failure',
            })
            .exactOptional(),
          imageContext: z
            .record(z.string(), z.string())
            .meta({
              description:
                'Image context in dictionary format. Can contain additional data that will be published alongside the image.',
            }),
          imageStatus: z
            .enum(['Succeeded', 'Failed'])
            .meta({ description: 'The status of individual image' }),
          sourceImageUrl: z
            .string()
            .meta({
              description:
                'Source image URL. The remote HTTP or HTTPS URL address of an existing image or a private S3 object URL in a whitelisted bucket.',
            }),
          urlTemplate: z
            .string()
            .meta({
              description:
                'Image URL template that can be used to access the image. Mandatory transformations are already baked in the URL template. The {transformations} placeholder can be replaced with additional Cloudinary transformations that suit your need (e.g. height, width etc). For more details see https://cloudinary.com/documentation/image_transformations',
            })
            .exactOptional(),
        }),
      )
      .max(500)
      .meta({ description: 'The array of images in the batch' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RichMediaImageBatchResponse' })

export type RichMediaImageBatchResponse = z.infer<typeof RichMediaImageBatchResponseSchema>

export const RichMediaImagePublishRequestSchema = z
  .object({
    imageType: z
      .string()
      .meta({
        description:
          'Image type of published images. Must match an image type defined in the metadata for your client.',
      }),
    images: z
      .array(
        z.object({
          imageContext: z
            .record(z.string(), z.string())
            .meta({
              description:
                'Image context in dictionary format. Can contain additional data that will be published alongside the image.',
            })
            .exactOptional(),
          sourceImageUrl: z
            .string()
            .meta({
              description:
                'Source image URL. The remote HTTP or HTTPS URL address of an existing image or a private S3 object URL in a whitelisted bucket.',
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .max(500)
      .meta({ description: 'The array of images to publish.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'RichMediaImagePublishRequest' })

export type RichMediaImagePublishRequest = z.infer<typeof RichMediaImagePublishRequestSchema>

export const SearchByConsumerResponseSchema = z
  .object({
    cards: z
      .array(z.object({ amount: z.int32().exactOptional(), pan: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ ref: 'SearchByConsumerResponse' })

export type SearchByConsumerResponse = z.infer<typeof SearchByConsumerResponseSchema>

export const SearchByPanResponseSchema = z
  .object({
    amount: z.int32().exactOptional(),
    pan: z.string().exactOptional(),
    redemptionHistory: z
      .array(
        z.object({
          consumerId: z.string().exactOptional(),
          redeemedOn: z.iso.datetime({ offset: true }).exactOptional(),
          status: z.enum(['Redeemed', 'Failed']).exactOptional(),
          statusDetails: z.string().exactOptional(),
          transactionId: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchByPanResponse' })

export type SearchByPanResponse = z.infer<typeof SearchByPanResponseSchema>

export const LocalDateTimeSchema = z
  .string()
  .regex(
    /^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[01]|0[1-9]|[12][0-9])T(2[0-3]|[01][0-9]):([0-5][0-9]):([0-5][0-9])(\.[0-9]+)?$/,
  )
  .meta({
    description:
      'A local date time object, conforming to `ISO-8601`, but with only a partial time representation and no time offset.',
  })
  .meta({ ref: 'local-date-time' })

export type LocalDateTime = z.infer<typeof LocalDateTimeSchema>

export const SearchRestaurantSchema = z
  .object({
    Address: z
      .object({
        City: z.string().exactOptional(),
        FirstLine: z.string().exactOptional(),
        Latitude: z.number().exactOptional(),
        Longitude: z.number().exactOptional(),
        Postcode: z.string().exactOptional(),
      })
      .exactOptional(),
    Badges: z.array(z.object({})).exactOptional(),
    BrandName: z.string().exactOptional(),
    City: z.string().exactOptional(),
    CollectionMenuId: z.number().nullable().exactOptional(),
    CuisineTypes: z
      .array(
        z.object({ Id: z.number().exactOptional(), IsTopCuisine: z.boolean().exactOptional() }),
      )
      .exactOptional(),
    Cuisines: z
      .array(z.object({ Name: z.string().exactOptional(), SeoName: z.string().exactOptional() }))
      .exactOptional(),
    Deals: z
      .array(
        z.object({
          Description: z.string().exactOptional(),
          DiscountPercent: z.number().exactOptional(),
          OfferType: z.string().exactOptional(),
          QualifyingPrice: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    DefaultDisplayRank: z.number().exactOptional(),
    DeliveryChargeBands: z
      .array(
        z.object({
          BasketThresholdPrice: z.number().exactOptional(),
          DeliveryChargeBelowThreshold: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    DeliveryCost: z.number().exactOptional(),
    DeliveryEtaMinutes: z
      .object({
        Approximate: z.number().nullable().exactOptional(),
        RangeLower: z.number().exactOptional(),
        RangeUpper: z.number().exactOptional(),
      })
      .exactOptional(),
    DeliveryMenuId: z.number().exactOptional(),
    DeliveryOpeningTime: z.iso.datetime({ offset: true }).exactOptional(),
    DeliveryOpeningTimeLocal: LocalDateTimeSchema.exactOptional(),
    DeliveryOpeningTimeUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    DeliveryStartTime: z.iso.datetime({ offset: true }).exactOptional(),
    DeliveryTime: z.number().nullable().exactOptional(),
    DeliveryTimeMinutes: z.number().nullable().exactOptional(),
    DeliveryWorkingTimeMinutes: z.number().exactOptional(),
    DeliveryZipcode: z.string().nullable().exactOptional(),
    Description: z.string().exactOptional(),
    DriveDistance: z.number().exactOptional(),
    DriveInfoCalculated: z.boolean().exactOptional(),
    HygieneRating: z.number().nullable().exactOptional(),
    Id: z.number().exactOptional(),
    IsBrand: z.boolean().exactOptional(),
    IsCloseBy: z.boolean().exactOptional(),
    IsCollection: z.boolean().exactOptional(),
    IsDelivery: z.boolean().exactOptional(),
    IsFreeDelivery: z.boolean().exactOptional(),
    IsHalal: z.boolean().exactOptional(),
    IsNew: z.boolean().exactOptional(),
    IsOpenNow: z.boolean().exactOptional(),
    IsOpenNowForCollection: z.boolean().exactOptional(),
    IsOpenNowForDelivery: z.boolean().exactOptional(),
    IsOpenNowForPreorder: z.boolean().exactOptional(),
    IsPremier: z.boolean().exactOptional(),
    IsSponsored: z.boolean().exactOptional(),
    IsTemporarilyOffline: z.boolean().exactOptional(),
    IsTemporaryBoost: z.boolean().exactOptional(),
    IsTestRestaurant: z.boolean().exactOptional(),
    LastUpdated: LocalDateTimeSchema.exactOptional(),
    Latitude: z.number().exactOptional(),
    Logo: z.array(z.object({ StandardResolutionURL: z.string().exactOptional() })).exactOptional(),
    LogoUrl: z.string().exactOptional(),
    Longitude: z.number().exactOptional(),
    MinimumDeliveryValue: z.number().exactOptional(),
    Name: z.string().exactOptional(),
    NewnessDate: LocalDateTimeSchema.exactOptional(),
    NumberOfRatings: z.number().exactOptional(),
    OfferPercent: z.number().exactOptional(),
    Offers: z.array(z.any()).exactOptional(),
    OpeningTime: z.iso.datetime({ offset: true }).exactOptional(),
    OpeningTimeIso: LocalDateTimeSchema.exactOptional(),
    OpeningTimeLocal: LocalDateTimeSchema.exactOptional(),
    OpeningTimeUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    OpeningTimes: z.array(z.object({})).exactOptional(),
    Postcode: z.string().exactOptional(),
    Rating: z
      .object({
        Average: z.number().exactOptional(),
        Count: z.number().exactOptional(),
        StarRating: z.number().exactOptional(),
      })
      .exactOptional(),
    RatingAverage: z.number().exactOptional(),
    RatingStars: z.number().exactOptional(),
    ReasonWhyTemporarilyOffline: z.string().exactOptional(),
    Score: z.number().exactOptional(),
    ScoreMetaData: z
      .array(z.object({ Key: z.string().exactOptional(), Value: z.string().exactOptional() }))
      .exactOptional(),
    SecondDateRank: z.number().exactOptional(),
    SecondDateRanking: z.number().exactOptional(),
    SendsOnItsWayNotifications: z.boolean().exactOptional(),
    ServiceableAreas: z.array(z.object({})).exactOptional(),
    ShowSmiley: z.boolean().exactOptional(),
    SmileyDate: z.object({}).nullable().exactOptional(),
    SmileyElite: z.boolean().exactOptional(),
    SmileyResult: z.object({}).nullable().exactOptional(),
    SmileyUrl: z.object({}).nullable().exactOptional(),
    SponsoredPosition: z.number().exactOptional(),
    Tags: z.array(z.string()).exactOptional(),
    UniqueName: z.string().exactOptional(),
    Url: z.string().exactOptional(),
  })
  .meta({ ref: 'SearchRestaurant' })

export type SearchRestaurant = z.infer<typeof SearchRestaurantSchema>

export const SearchResponseSchema = z
  .object({
    CuisineSets: z
      .array(
        z.object({
          Cuisines: z
            .array(
              z.object({ Name: z.string().exactOptional(), SeoName: z.string().exactOptional() }),
            )
            .exactOptional(),
          Id: z.string().exactOptional(),
          Name: z.string().exactOptional(),
          Type: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    Dishes: z
      .array(
        z.object({
          Best: z
            .array(
              z.object({
                FullName: z
                  .string()
                  .meta({ description: 'The full name of the product' })
                  .exactOptional(),
                Price: z.number().meta({ description: 'The price of the product' }).exactOptional(),
                ProductId: z
                  .number()
                  .meta({
                    description:
                      'Deprecated field no longer populated, but retained for backwards compatibility with clients',
                  })
                  .exactOptional(),
                StrProductId: z
                  .string()
                  .meta({ description: 'The id of the product' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          RestaurantId: z.number().exactOptional(),
          Similar: z
            .array(
              z.object({
                FullName: z.string().exactOptional(),
                Price: z.number().exactOptional(),
                ProductId: z.number().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
    MetaData: z
      .object({
        Area: z.string().exactOptional(),
        CanonicalName: z.string().exactOptional(),
        CuisineDetails: z
          .array(
            z.object({
              Name: z.string().exactOptional(),
              SeoName: z.string().exactOptional(),
              Total: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
        District: z.string().exactOptional(),
        Latitude: z
          .number()
          .meta({ description: 'The latitude of the search location' })
          .exactOptional(),
        Longitude: z
          .number()
          .meta({ description: 'The longitude of the search location' })
          .exactOptional(),
        Postcode: z.string().exactOptional(),
        ResultCount: z.number().exactOptional(),
        SearchedTerms: z.object({}).nullable().exactOptional(),
        TagDetails: z
          .array(
            z.object({
              BackgroundColour: z.string().exactOptional(),
              Colour: z.string().exactOptional(),
              DisplayName: z.string().exactOptional(),
              Key: z.string().exactOptional(),
              Priority: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    RestaurantSets: z
      .array(
        z.object({
          Id: z.string().exactOptional(),
          Name: z.string().exactOptional(),
          Restaurants: z
            .array(
              z.object({
                Id: z.number().exactOptional(),
                Metadata: z
                  .array(
                    z.object({
                      Key: z.string().exactOptional(),
                      Value: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          Type: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    Restaurants: z.array(SearchRestaurantSchema).exactOptional(),
    ShortResultText: z.string().exactOptional(),
    Views: z
      .array(
        z.object({
          Components: z
            .object({
              Id: z.string().exactOptional(),
              TemplateName: z.string().exactOptional(),
              TrackingId: z.string().exactOptional(),
              Type: z.string().exactOptional(),
              ViewData: z.object({}).exactOptional(),
            })
            .exactOptional(),
          Target: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    area: z.string().exactOptional(),
    deliveryFees: z
      .object({
        restaurants: z
          .record(z.string(), RestaurantDeliveryFeesSchema)
          .meta({ description: 'Dictionary of `restaurantIds` to delivery fees.' })
          .exactOptional(),
      })
      .meta({ description: 'Information related to delivery fees.' })
      .exactOptional(),
    promotedPlacement: z
      .object({
        filteredSearchPromotedLimit: z
          .number()
          .meta({ description: 'How many restaurants to promote when search is filtered' })
          .exactOptional(),
        rankedIds: z
          .array(z.number())
          .meta({ description: 'Restaurants that can be promoted, in preferred order' })
          .exactOptional(),
        restaurants: z
          .record(z.string(), RestaurantPromotedPlacementInfoSchema)
          .meta({ description: 'Dictionary of `restaurantIds` to promoted placement info.' })
          .exactOptional(),
      })
      .meta({ description: 'Information related to promoted placement restaurants.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'SearchResponse' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const SearchWebResponseSchema = z
  .object({
    Closed: z.array(SearchRestaurantSchema).exactOptional(),
    Offline: z.array(SearchRestaurantSchema).exactOptional(),
    Open: z.array(SearchRestaurantSchema).exactOptional(),
  })
  .meta({ ref: 'SearchWebResponse' })

export type SearchWebResponse = z.infer<typeof SearchWebResponseSchema>

export const SecretsResponseSchema = z
  .strictObject({
    secrets: z
      .record(
        z.string(),
        z
          .record(z.string(), z.string().meta({ description: 'Secret value' }))
          .meta({ description: 'Key of a single secret' }),
      )
      .nullable()
      .meta({ description: 'Dictionary of secrets providers available' })
      .exactOptional(),
  })
  .meta({ ref: 'SecretsResponse' })

export type SecretsResponse = z.infer<typeof SecretsResponseSchema>

export const SendSmsRequestSchema = z
  .strictObject({
    message: z.string().nullable().meta({ description: 'Message to send' }).exactOptional(),
  })
  .meta({ ref: 'SendSmsRequest' })

export type SendSmsRequest = z.infer<typeof SendSmsRequestSchema>

export const SendSmsResponseSchema = z
  .strictObject({
    mobileNumberUsed: z
      .string()
      .nullable()
      .meta({ description: 'Mobile number to which message were sent' })
      .exactOptional(),
  })
  .meta({ ref: 'SendSmsResponse' })

export type SendSmsResponse = z.infer<typeof SendSmsResponseSchema>

export const ServiceTimesCollectionSchema = z
  .array(
    z.object({
      end: z
        .string()
        .regex(/^([0-1]\d|2[0-3]):[0-5]\d$:[0-5]\d$/)
        .meta({
          description:
            "Local end time of the slot in hh:mm:ss format. The end time occurs on the next day if less than or equal to the start time. Times are in the restaurant's time zone which can be obtained by converting `location.geoPosition` value from [the restaurant's details](#operation/GetRestaurantDetails) using a lookup API such as `timezonedb.com`.",
        })
        .exactOptional(),
      start: z
        .string()
        .regex(/^([0-1]\d|2[0-3]):[0-5]\d$:[0-5]\d$/)
        .meta({
          description:
            "Start time of the slot in hh:mm:ss format. Times are in the restaurant's time zone which can be obtained by converting `location.geoPosition` value from [the restaurant's details](#operation/GetRestaurantDetails) using a lookup API such as `timezonedb.com`.",
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ServiceTimesCollection' })

export type ServiceTimesCollection = z.infer<typeof ServiceTimesCollectionSchema>

export const ServiceTimesServicesSchema = z
  .object({
    collection: ServiceTimesCollectionSchema.meta({
      description: 'The times at which customers can collect from the restaurant',
    }).exactOptional(),
    delivery: ServiceTimesCollectionSchema.meta({
      description: 'The times at which the restaurant can provide delivery',
    }).exactOptional(),
  })
  .meta({ ref: 'ServiceTimesServices' })

export type ServiceTimesServices = z.infer<typeof ServiceTimesServicesSchema>

export const ServiceTimesDaysSchema = z
  .object({
    friday: ServiceTimesServicesSchema.meta({
      description: 'Service times for Fridays',
    }).exactOptional(),
    monday: ServiceTimesServicesSchema.meta({
      description: 'Service times for Mondays',
    }).exactOptional(),
    saturday: ServiceTimesServicesSchema.meta({
      description: 'Service times for Saturdays',
    }).exactOptional(),
    sunday: ServiceTimesServicesSchema.meta({
      description: 'Service times for Sundays',
    }).exactOptional(),
    thursday: ServiceTimesServicesSchema.meta({
      description: 'Service times for Thursdays',
    }).exactOptional(),
    tuesday: ServiceTimesServicesSchema.meta({
      description: 'Service times for Tuesdays',
    }).exactOptional(),
    wednesday: ServiceTimesServicesSchema.meta({
      description: 'Service times for Wednesdays',
    }).exactOptional(),
  })
  .meta({ description: 'The desired times at which a restaurant is in service' })
  .meta({ ref: 'ServiceTimesDays' })

export type ServiceTimesDays = z.infer<typeof ServiceTimesDaysSchema>

export const ServiceTimesSchema = z
  .object({
    serviceTimes: ServiceTimesDaysSchema.meta({
      description: 'The desired times at which a restaurant is in service',
    }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ServiceTimes' })

export type ServiceTimes = z.infer<typeof ServiceTimesSchema>

export const ServiceTypeSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({ description: '' })
  .meta({ ref: 'ServiceType' })

export type ServiceType = z.infer<typeof ServiceTypeSchema>

export const SetPaymentModeRequestSchema = z
  .strictObject({
    paymentMode: z
      .enum(['CardOnly', 'CardAndCash'])
      .nullable()
      .meta({ description: 'New payment mode' })
      .exactOptional(),
  })
  .meta({ ref: 'SetPaymentModeRequest' })

export type SetPaymentModeRequest = z.infer<typeof SetPaymentModeRequestSchema>

export const SetProductsOfflineRequestSchema = z
  .object({
    NextAvailableAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time when products should be brought back online. This may be delayed by up to 5 minutes. There is no upper time limit.',
      }),
    ProductIds: z.array(z.string()).meta({ description: 'Product ids to set offline.' }),
    RequestedBy: z
      .string()
      .meta({ description: 'Consists of information about who requested changes.' }),
  })
  .meta({ ref: 'SetProductsOfflineRequest' })

export type SetProductsOfflineRequest = z.infer<typeof SetProductsOfflineRequestSchema>

export const SetProductsOnlineRequestSchema = z
  .object({
    ProductIds: z.array(z.string()).meta({ description: 'Product IDs to set online.' }),
    RequestedBy: z
      .string()
      .meta({ description: 'Consists of information about who requested changes.' }),
  })
  .meta({ ref: 'SetProductsOnlineRequest' })

export type SetProductsOnlineRequest = z.infer<typeof SetProductsOnlineRequestSchema>

export const SetupOrderpadRequestSchema = z
  .strictObject({
    phoneNumber: z
      .string()
      .nullable()
      .meta({ description: 'Callback phone number' })
      .exactOptional(),
    postCode: z.string().nullable().meta({ description: 'Set up postcode' }).exactOptional(),
    setupType: OrderpadSetupTypeSchema.meta({
      description: 'Orderpad set up type',
    }).exactOptional(),
  })
  .meta({ ref: 'SetupOrderpadRequest' })

export type SetupOrderpadRequest = z.infer<typeof SetupOrderpadRequestSchema>

export const SkipMenuEditorGatewayRequestSchema = z
  .object({
    query: z.string().meta({ description: 'GraphQL statement' }).exactOptional(),
    variables: z.object({}).meta({ description: 'variables used in query' }).exactOptional(),
  })
  .meta({ description: 'GraphQL request' })
  .meta({ ref: 'SkipMenuEditorGatewayRequest' })

export type SkipMenuEditorGatewayRequest = z.infer<typeof SkipMenuEditorGatewayRequestSchema>

export const SkipMenuEditorGatewayResponseSchema = z
  .object({
    data: z.object({}).meta({ description: 'GraphQL data response' }).exactOptional(),
    errors: z.array(z.object({})).meta({ description: 'GraphQL errors response' }).exactOptional(),
  })
  .meta({ description: 'GraphQL response' })
  .meta({ ref: 'SkipMenuEditorGatewayResponse' })

export type SkipMenuEditorGatewayResponse = z.infer<typeof SkipMenuEditorGatewayResponseSchema>

export const TakeOfflineRequestSchema = z
  .strictObject({
    comment: z
      .string()
      .nullable()
      .meta({ description: 'Any additional information' })
      .exactOptional(),
    tempOfflineType: z
      .enum(['TempOffline', 'ClosedToday'])
      .nullable()
      .meta({ description: 'Identifier of the reason for taking the restaurant offline' })
      .exactOptional(),
  })
  .meta({ ref: 'TakeOfflineRequest' })

export type TakeOfflineRequest = z.infer<typeof TakeOfflineRequestSchema>

export const TakeProductOffTheMenuCommandSchema = z
  .strictObject({
    createdBy: z
      .string()
      .nullable()
      .meta({ description: 'Application which requested operation e.g. Orderpad, RestaurantApp' })
      .exactOptional(),
    productIds: z
      .array(z.string())
      .nullable()
      .meta({ description: 'List of product Ids to be taken offline' })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Request date and time in ISO 8601 format' })
      .exactOptional(),
  })
  .meta({ ref: 'TakeProductOffTheMenuCommand' })

export type TakeProductOffTheMenuCommand = z.infer<typeof TakeProductOffTheMenuCommandSchema>

export const Takeaway400ErrorResponseSchema = z
  .object({
    description: z.string().meta({ description: 'A description of the error.' }).exactOptional(),
    errorCode: z
      .string()
      .meta({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      })
      .exactOptional(),
    validationErrors: z
      .record(
        z.string(),
        z
          .object({
            errors: z.array(z.string()).meta({ description: 'Error explanation.' }).exactOptional(),
          })
          .meta({ description: 'Field name that contains error.' }),
      )
      .meta({ description: 'Validation error messages for each field.' })
      .exactOptional(),
  })
  .meta({ description: 'A HTTP 400 error response' })
  .meta({ ref: 'Takeaway400ErrorResponse' })

export type Takeaway400ErrorResponse = z.infer<typeof Takeaway400ErrorResponseSchema>

export const Takeaway4XXErrorResponseSchema = z
  .object({
    description: z.string().meta({ description: 'A description of the error.' }).exactOptional(),
    errorCode: z
      .string()
      .meta({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A HTTP 4xx error response' })
  .meta({ ref: 'Takeaway4XXErrorResponse' })

export type Takeaway4XXErrorResponse = z.infer<typeof Takeaway4XXErrorResponseSchema>

export const Takeaway500ErrorResponseSchema = z
  .object({
    description: z.string().meta({ description: 'A description of the error.' }).exactOptional(),
    errorCode: z
      .string()
      .meta({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A HTTP 500 error response' })
  .meta({ ref: 'Takeaway500ErrorResponse' })

export type Takeaway500ErrorResponse = z.infer<typeof Takeaway500ErrorResponseSchema>

export const TokenRequestSchema = z
  .object({
    client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Only required if the client is not authenticating with the same authorisation server.',
      })
      .exactOptional(),
    code: z
      .string()
      .meta({ description: 'The authorisation code received from the authorisation server.' })
      .exactOptional(),
    code_verifier: z
      .string()
      .nullable()
      .meta({
        description:
          'High-entropy cryptographic random string with a minimum length of 43 characters and a maximum length of 128 characters.',
      })
      .exactOptional(),
    grant_type: z
      .string()
      .meta({ description: 'OAuth grant type. Value MUST be set to `authorization_code`.' })
      .exactOptional(),
    redirect_uri: z
      .string()
      .meta({ description: 'URI to form the path for a redirect response.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'TokenRequest' })

export type TokenRequest = z.infer<typeof TokenRequestSchema>

export const TokenRequestErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({
        description:
          'Error code. Can be one of: `invalid_request`, `invalid_client`, `invalid_grant`, `unauthorized_client`, `unsupported_grant_type`, `invalid_scope`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The error response object for token request endpoint.',
    examples: [{ error: 'invalid_request' }],
  })
  .meta({ ref: 'TokenRequestErrorResponse' })

export type TokenRequestErrorResponse = z.infer<typeof TokenRequestErrorResponseSchema>

export const TokenRequestSuccessResponseSchema = z
  .object({
    access_token: z.string().meta({ description: 'The JWT access token.' }).exactOptional(),
  })
  .meta({
    description: 'The success response object for token request endpoint.',
    examples: [
      {
        access_token:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
      },
    ],
  })
  .meta({ ref: 'TokenRequestSuccessResponse' })

export type TokenRequestSuccessResponse = z.infer<typeof TokenRequestSuccessResponseSchema>

export const TwiMLResultSchema = z
  .object({
    data: z
      .string()
      .meta({
        description: 'set of special TwiML instructions defined by Twilio that will be executed',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TwiMLResult' })

export type TwiMLResult = z.infer<typeof TwiMLResultSchema>

export const TwilioDebuggingEventRequestSchema = z
  .object({
    accountSid: z
      .string()
      .meta({
        description: 'Unique identifier of the account that generated the Debugger event',
        examples: ['ACxxxxxxxxxxxxxxxxxxxxxxxx'],
      })
      .exactOptional(),
    level: z
      .string()
      .meta({
        description: 'Severity of the Debugger event. Possible values are Error and Warning',
        examples: ['Error'],
      })
      .exactOptional(),
    parentAccountSid: z
      .string()
      .meta({
        description:
          'Unique identifier of the Parent Account. This parameter only exists if the above account is a sub account',
        examples: ['ACxxxxxxxxxxxxxxxxxxxxxxxx'],
      })
      .exactOptional(),
    payload: z
      .string()
      .meta({
        description:
          'JSON data specific to the Debugging Event. More details - https://www.twilio.com/docs/usage/troubleshooting/debugging-event-webhooks#payload',
        examples: [
          '{resource_sid: CAxxxx, service_sid: SSxxxx, error_code: 13227 ,webhook: null, more_info: {  Msg : No International Permission. , ErrorCode : 13227 , LogLevel : WARN }}',
        ],
      })
      .exactOptional(),
    payloadType: z
      .string()
      .meta({ description: 'Type of the payload', examples: ['application/json'] })
      .exactOptional(),
    sid: z
      .string()
      .meta({ description: 'Unique identifier of the Debugger event', examples: ['NOxxxxx'] })
      .exactOptional(),
    timestamp: z
      .string()
      .meta({
        description: 'Time of occurrence of the Debugger event',
        examples: ['2020-01-01T23:28:54.000Z'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Information about errors and warnings which could occur on Twilio account',
  })
  .meta({ ref: 'TwilioDebuggingEventRequest' })

export type TwilioDebuggingEventRequest = z.infer<typeof TwilioDebuggingEventRequestSchema>

export const TwilioIncomingMessageCallbackRequestSchema = z
  .object({
    body: z
      .string()
      .meta({ description: 'The body of the text message being sent' })
      .exactOptional(),
    from: z
      .string()
      .meta({ description: 'The number of the sender in E.164 format' })
      .exactOptional(),
  })
  .meta({ ref: 'TwilioIncomingMessageCallbackRequest' })

export type TwilioIncomingMessageCallbackRequest = z.infer<
  typeof TwilioIncomingMessageCallbackRequestSchema
>

export const TwilioIncomingVoiceCallbackRequestSchema = z
  .object({
    digits: z
      .string()
      .meta({ description: 'Any digits the caller has entered on their phone' })
      .exactOptional(),
    from: z
      .string()
      .meta({ description: 'The number of the caller in E.164 format' })
      .exactOptional(),
  })
  .meta({ ref: 'TwilioIncomingVoiceCallbackRequest' })

export type TwilioIncomingVoiceCallbackRequest = z.infer<
  typeof TwilioIncomingVoiceCallbackRequestSchema
>

export const TwilioInteractionCallbackRequestSchema = z
  .object({
    inboundParticipantSid: z
      .string()
      .meta({ description: 'The SID of the inbound Participant resource' })
      .exactOptional(),
    inboundResourceSid: z
      .string()
      .meta({ description: 'The SID of the inbound resource' })
      .exactOptional(),
    inboundResourceStatus: z
      .string()
      .meta({ description: 'The inbound resource status of the Interaction' })
      .exactOptional(),
    inboundResourceType: z
      .string()
      .meta({ description: 'The inbound resource type' })
      .exactOptional(),
    inboundResourceUrl: z
      .string()
      .meta({ description: 'The URL of the Twilio inbound resource' })
      .exactOptional(),
    interactionAccountSid: z
      .string()
      .meta({ description: 'The SID of the Account that created the Interaction resource' })
      .exactOptional(),
    interactionData: z
      .string()
      .meta({ description: 'A JSON string that includes the message body of message interactions' })
      .exactOptional(),
    interactionDateCreated: z
      .string()
      .meta({ description: 'The date and time when the resource was created' })
      .exactOptional(),
    interactionDateUpdated: z
      .string()
      .meta({ description: 'The date and time when the resource was last updated' })
      .exactOptional(),
    interactionServiceSid: z
      .string()
      .meta({ description: 'The SID of the parent Service resource' })
      .exactOptional(),
    interactionSessionSid: z
      .string()
      .meta({ description: 'The SID of the parent Session resource' })
      .exactOptional(),
    interactionSid: z
      .string()
      .meta({ description: 'The unique string to identify the Interaction resource' })
      .exactOptional(),
    interactionType: z
      .string()
      .meta({ description: 'The Type of the Interaction' })
      .exactOptional(),
    outboundParticipantSid: z
      .string()
      .meta({ description: 'The SID of the outbound Participant' })
      .exactOptional(),
    outboundResourceSid: z
      .string()
      .meta({ description: 'The SID of the outbound resource' })
      .exactOptional(),
    outboundResourceStatus: z
      .string()
      .meta({ description: 'The outbound resource status of the Interaction' })
      .exactOptional(),
    outboundResourceType: z
      .string()
      .meta({ description: 'The outbound resource type' })
      .exactOptional(),
    outboundResourceUrl: z
      .string()
      .meta({ description: 'The URL of the Twilio outbound resource' })
      .exactOptional(),
  })
  .meta({ ref: 'TwilioInteractionCallbackRequest' })

export type TwilioInteractionCallbackRequest = z.infer<
  typeof TwilioInteractionCallbackRequestSchema
>

export const TwilioProxyOutOfSessionCallbackRequestSchema = z
  .object({
    callSid: z
      .string()
      .meta({ description: 'A unique identifier for the call, generated by Twilio' })
      .exactOptional(),
    from: z
      .string()
      .meta({ description: 'The number the call or text message is from in E.164 format' })
      .exactOptional(),
    sessionDateEnded: z
      .string()
      .nullable()
      .meta({ description: 'The date and time in which the proxy session ended' })
      .exactOptional(),
    sessionSid: z
      .string()
      .meta({ description: 'A unique identifier for the proxy session, generated by Twilio' })
      .exactOptional(),
    smsSid: z
      .string()
      .meta({ description: 'A unique identifier for the sms, generated by Twilio' })
      .exactOptional(),
  })
  .meta({ ref: 'TwilioProxyOutOfSessionCallbackRequest' })

export type TwilioProxyOutOfSessionCallbackRequest = z.infer<
  typeof TwilioProxyOutOfSessionCallbackRequestSchema
>

export const UnauthorisedMarketingResponseSchema = z
  .intersection(
    MarketingErrorResponseSchema,
    z.strictObject({}).meta({ description: '401 Unauthorised Returned' }),
  )
  .meta({
    examples: [
      {
        errors: [{ description: 'Unauthorised', errorCode: '401' }],
        faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
        message: 'Unauthorised',
      },
    ],
  })
  .meta({ ref: 'UnauthorisedMarketingResponse' })

export type UnauthorisedMarketingResponse = z.infer<typeof UnauthorisedMarketingResponseSchema>

export const UpdateModifierSchema = z
  .object({ ModifierId: z.string().exactOptional(), Quantity: z.number().exactOptional() })
  .meta({ ref: 'UpdateModifier' })

export type UpdateModifier = z.infer<typeof UpdateModifierSchema>

export const UpdateModifierGroupSchema = z
  .object({
    ModifierGroupId: z.string().exactOptional(),
    Modifiers: z.array(UpdateModifierSchema).exactOptional(),
  })
  .meta({ ref: 'UpdateModifierGroup' })

export type UpdateModifierGroup = z.infer<typeof UpdateModifierGroupSchema>

export const UpdateRemovedIngredientSchema = z
  .object({ Details: z.string().exactOptional() })
  .meta({ ref: 'UpdateRemovedIngredient' })

export type UpdateRemovedIngredient = z.infer<typeof UpdateRemovedIngredientSchema>

export const UpdateAddedProductSchema = z
  .object({
    Date: z.string().meta({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' }).exactOptional(),
    ModifierGroups: z.array(UpdateModifierGroupSchema).nullable().exactOptional(),
    ProductId: z.string().exactOptional(),
    Quantity: z.number().exactOptional(),
    RemovedIngredients: z.array(UpdateRemovedIngredientSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateAddedProduct' })

export type UpdateAddedProduct = z.infer<typeof UpdateAddedProductSchema>

export const UpdateDealGroupSchema = z
  .object({
    DealGroupId: z.string().exactOptional(),
    Products: z.array(UpdateAddedProductSchema).exactOptional(),
  })
  .meta({ ref: 'UpdateDealGroup' })

export type UpdateDealGroup = z.infer<typeof UpdateDealGroupSchema>

export const UpdateAddedDealSchema = z
  .object({
    Date: z.string().meta({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' }).exactOptional(),
    DealGroups: z.array(UpdateDealGroupSchema).exactOptional(),
    ProductId: z.string().exactOptional(),
    Quantity: z.number().exactOptional(),
  })
  .meta({ ref: 'UpdateAddedDeal' })

export type UpdateAddedDeal = z.infer<typeof UpdateAddedDealSchema>

export const UpdateRemovedSchema = z
  .object({
    BasketProductId: z
      .string()
      .meta({
        description:
          'A unique identifier for a product in the basket. This is needed to support complex products to make sure remove/update is applied to the correct product.',
      })
      .exactOptional(),
    Date: z.string().meta({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' }).exactOptional(),
  })
  .meta({ ref: 'UpdateRemoved' })

export type UpdateRemoved = z.infer<typeof UpdateRemovedSchema>

export const UpdateQuantitySchema = z
  .object({
    Change: z
      .number()
      .meta({ description: 'Value to apply to existing quantity.' })
      .exactOptional(),
    Total: z
      .number()
      .meta({ description: 'Value that replaces the current quantity.' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateQuantity' })

export type UpdateQuantity = z.infer<typeof UpdateQuantitySchema>

export const UpdateUpdatedDealSchema = z
  .object({
    BasketProductId: z.string().exactOptional(),
    Date: z.string().meta({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' }).exactOptional(),
    DealGroups: z.array(UpdateDealGroupSchema).exactOptional(),
    Quantity: z.object({}).exactOptional(),
  })
  .meta({ ref: 'UpdateUpdatedDeal' })

export type UpdateUpdatedDeal = z.infer<typeof UpdateUpdatedDealSchema>

export const UpdateDealSchema = z
  .object({
    Added: z.array(UpdateAddedDealSchema).nullable().exactOptional(),
    Removed: z.array(UpdateRemovedSchema).nullable().exactOptional(),
    Updated: z.array(UpdateUpdatedDealSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateDeal' })

export type UpdateDeal = z.infer<typeof UpdateDealSchema>

export const UpdateLocationSchema = z
  .object({
    GeoLocation: z
      .object({
        Date: z.string().exactOptional(),
        Value: z
          .object({ Latitude: z.number().exactOptional(), Longitude: z.number().exactOptional() })
          .meta({
            description: 'Not available across platform yet, but applied for future proofing.',
          })
          .exactOptional(),
      })
      .nullable()
      .exactOptional(),
    ZipCode: z
      .object({ Date: z.string().exactOptional(), Value: z.string().exactOptional() })
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLocation' })

export type UpdateLocation = z.infer<typeof UpdateLocationSchema>

export const UpdateMenuItemRequestSchema = z
  .object({
    Category: CategoryRequestSchema.meta({ description: 'Category' }).exactOptional(),
    Description: z.string().meta({ description: 'Description' }).exactOptional(),
    HasAllergens: z
      .boolean()
      .meta({ description: 'Whether this item has allergens' })
      .exactOptional(),
    Id: z.string().meta({ description: 'Id' }).exactOptional(),
    Labels: z.array(z.string()).meta({ description: 'Labels' }).exactOptional(),
    Name: z.string().meta({ description: 'Name' }).exactOptional(),
    OptionGroups: z
      .array(UpdateModifierGroupRequestSchema)
      .meta({ description: 'Option Groups' })
      .exactOptional(),
    PreferenceGroups: z
      .array(UpdateModifierGroupRequestSchema)
      .meta({ description: 'Preference Groups' })
      .exactOptional(),
    ReceiptNumber: z
      .string()
      .meta({ description: 'The receipt or kitchen number' })
      .exactOptional(),
    Variations: z
      .array(UpdateMenuItemVariationRequestSchema)
      .meta({ description: 'Variations' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateMenuItemRequest' })

export type UpdateMenuItemRequest = z.infer<typeof UpdateMenuItemRequestSchema>

export const UpdateOrderAddressRequestSchema = z
  .looseObject({
    address: z
      .array(z.string())
      .meta({
        description: "An array of strings containing lines of the customer's order address.",
      }),
    city: z
      .string()
      .meta({
        description: "String value containing the city name of the customer's order address.",
      }),
    email: z.string().meta({ description: "The customer's email address." }),
    geoPosition: OrderGeoPositionSchema.nullable().meta({
      description:
        "Geoposition object containing latitude and longitude values for the customer's order address",
    }),
    name: z.string().meta({ description: "The customer's name." }).exactOptional(),
    phoneNumber: z.string().meta({ description: "The customer's phone number." }),
    polygonName: z
      .string()
      .meta({
        description:
          "String value containing the polygon name of customer's order address (in tenants with no polygon name, will be the same as postcode).",
      }),
    postCode: z
      .string()
      .meta({
        description: "String value containing the postcode of the customer's order address.",
      }),
    serviceType: z
      .enum(['delivery', 'collection'])
      .meta({ description: 'Service Type associated with the order details.' })
      .exactOptional(),
  })
  .refine((val) => ['orderable'].every((key) => key in val))
  .meta({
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
  })
  .meta({ ref: 'UpdateOrderAddressRequest' })

export type UpdateOrderAddressRequest = z.infer<typeof UpdateOrderAddressRequestSchema>

export const UpdateOrderDetailsSchema = z
  .object({ Location: UpdateLocationSchema.nullable().exactOptional() })
  .meta({ ref: 'UpdateOrderDetails' })

export type UpdateOrderDetails = z.infer<typeof UpdateOrderDetailsSchema>

export const UpdateOrderTimeRequestSchema = z
  .object({
    asap: z
      .boolean()
      .meta({
        description: 'True if the user has selected as soon as possible on the order, else false',
      }),
    dateTime: z.string().meta({ description: 'The order time to set for the basket.' }),
    menuId: z
      .string()
      .meta({ description: 'The menu id that orderability of a basket is calculated against' }),
  })
  .meta({
    description: 'The request object for setting the order time for a basket.',
    examples: [{ asap: true, dateTime: '2020-02-05T16:26:30+0000', menuId: '12345' }],
  })
  .meta({ ref: 'UpdateOrderTimeRequest' })

export type UpdateOrderTimeRequest = z.infer<typeof UpdateOrderTimeRequestSchema>

export const UpdatePasswordResetFlowResponseSchema = z
  .object({
    accessCode: z
      .string()
      .meta({ description: 'The One Time Access Code (OTAC).' })
      .exactOptional(),
    expiry: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The expiry of the OTAC.', examples: ['2021-01-20T19:35:13.643Z'] })
      .exactOptional(),
  })
  .meta({
    examples: [{ accessCode: '8It2lEaJjG82nJtxO00Iab0CoF0=', expiry: '2021-01-20T19:35:13.643Z' }],
  })
  .meta({ ref: 'UpdatePasswordResetFlowResponse' })

export type UpdatePasswordResetFlowResponse = z.infer<typeof UpdatePasswordResetFlowResponseSchema>

export const UpdateUpdatedProductSchema = z
  .object({
    BasketProductId: z.string().exactOptional(),
    Date: z.string().meta({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' }).exactOptional(),
    ModifierGroups: z.array(UpdateModifierGroupSchema).nullable().exactOptional(),
    Quantity: z.object({}).exactOptional(),
    RemovedIngredients: z.array(UpdateRemovedIngredientSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateUpdatedProduct' })

export type UpdateUpdatedProduct = z.infer<typeof UpdateUpdatedProductSchema>

export const UpdateProductSchema = z
  .object({
    Added: z.array(UpdateAddedProductSchema).nullable().exactOptional(),
    Removed: z.array(UpdateRemovedSchema).nullable().exactOptional(),
    Updated: z.array(UpdateUpdatedProductSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateProduct' })

export type UpdateProduct = z.infer<typeof UpdateProductSchema>

export const UpdateRequestSchema = z
  .object({
    BasketId: z.string().exactOptional(),
    Deal: UpdateDealSchema.nullable().exactOptional(),
    OrderDetails: UpdateOrderDetailsSchema.nullable()
      .meta({ description: 'Information needed to allow an order to be placed on a basket.' })
      .exactOptional(),
    Product: UpdateProductSchema.nullable().exactOptional(),
    SelectedServiceType: z
      .object({ Date: z.string().exactOptional(), Value: z.string().exactOptional() })
      .nullable()
      .exactOptional(),
  })
  .meta({ description: 'The request object for updating a basket.' })
  .meta({ ref: 'UpdateRequest' })

export type UpdateRequest = z.infer<typeof UpdateRequestSchema>

export const UserRoleSchema = z
  .enum(['System', 'Operations', 'Restaurant'])
  .meta({
    description:
      '\n- `System` : Role for an automated process action.\n- `Operations` : Role for an operations user action.\n- `Restaurant` : Role for a restaurant owner/employee user action.',
  })
  .meta({ ref: 'UserRole' })

export type UserRole = z.infer<typeof UserRoleSchema>

export const ValidationErrorSchema = z
  .strictObject({
    attemptedValue: z
      .string()
      .nullable()
      .meta({ description: 'The property value that caused the failure' })
      .exactOptional(),
    customState: z
      .string()
      .nullable()
      .meta({ description: 'Custom state associated with the failure' })
      .exactOptional(),
    errorCode: z.string().meta({ description: 'The error code' }).exactOptional(),
    errorMessage: z.string().meta({ description: 'The error message' }).exactOptional(),
    formattedMessageArguments: z
      .array(z.string())
      .meta({ description: 'Custom formatted validator messages with placeholders' })
      .exactOptional(),
    formattedMessagePlaceHolderValues: z
      .any()
      .meta({ description: 'The values for placeholders in the formatted messages' })
      .exactOptional(),
    propertyName: z
      .string()
      .meta({ description: 'The name of the property causing the failure' })
      .exactOptional(),
    resourceName: z
      .string()
      .nullable()
      .meta({ description: 'The resource name used for building the message' })
      .exactOptional(),
    severity: z
      .number()
      .meta({ description: 'Severity of a validation rule. Will always be 0 (Error).' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const ValiditySchema = z
  .strictObject({
    CuisineIds: z
      .array(z.string())
      .nullable()
      .meta({ description: 'The cuisine ids the voucher is valid for' })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The end date of the voucher' })
      .exactOptional(),
    MinimumSpend: z
      .number()
      .nullable()
      .meta({ description: 'The minimum spend to use the voucher' })
      .exactOptional(),
    OrderNumberValidity: z
      .xor([OrderNumberValiditySchema])
      .nullable()
      .meta({
        description:
          'The number of orders a customer has placed to satisfy the requirements of the voucher',
      })
      .exactOptional(),
    PaymentOptionTypes: z
      .array(z.string())
      .nullable()
      .meta({ description: 'The payment options the voucher is restricted to' })
      .exactOptional(),
    Platform: z
      .string()
      .nullable()
      .meta({ description: 'The order platform using the voucher' })
      .exactOptional(),
    PostCode: z
      .string()
      .nullable()
      .meta({ description: 'The post code applicable to the order' })
      .exactOptional(),
    RestaurantIds: z
      .string()
      .nullable()
      .meta({ description: 'A comma separate list of restaurant ids' })
      .exactOptional(),
    RestrictedToConsumerStatus: z
      .xor([ConsumerStatusSchema])
      .nullable()
      .meta({
        description: 'Whether the voucher is restricted to new customers, returning customers etc',
      })
      .exactOptional(),
    ServiceType: z
      .xor([ServiceTypeSchema])
      .nullable()
      .meta({ description: 'The service type for the voucher (e.g. Delivery, collection)' })
      .exactOptional(),
    StartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The start date of the voucher' })
      .exactOptional(),
    ValidFromHour: z
      .string()
      .nullable()
      .meta({ description: 'Whether time the voucher is valid from' })
      .exactOptional(),
    ValidOnDays: z
      .array(DayOfWeekSchema)
      .nullable()
      .meta({ description: 'The days of the week the voucher is valid on' })
      .exactOptional(),
    ValidToHour: z
      .string()
      .nullable()
      .meta({ description: 'Whether time the voucher is valid to' })
      .exactOptional(),
  })
  .meta({ ref: 'Validity' })

export type Validity = z.infer<typeof ValiditySchema>

export const VariationReorderModifierSchema = z
  .strictObject({
    Id: z
      .string()
      .meta({ description: 'A unique identifier for the variation modifier.' })
      .exactOptional(),
    Quantity: z
      .int()
      .meta({ description: 'How many of the modifier were previously added to the variation.' })
      .exactOptional(),
  })
  .meta({ ref: 'VariationReorderModifier' })

export type VariationReorderModifier = z.infer<typeof VariationReorderModifierSchema>

export const VariationReorderModifierGroupSchema = z
  .strictObject({
    Id: z
      .string()
      .meta({ description: 'The unique identifier for a modifier group.' })
      .exactOptional(),
    Modifiers: z
      .array(VariationReorderModifierSchema)
      .meta({
        description: 'A list of modifiers applied in this modifier group. 20 items maximum.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'VariationReorderModifierGroup' })

export type VariationReorderModifierGroup = z.infer<typeof VariationReorderModifierGroupSchema>

export const VariationReorderVariationSchema = z
  .strictObject({
    Id: z
      .string()
      .meta({ description: 'The unique identifier for the variation.' })
      .exactOptional(),
    ModifierGroups: z
      .array(VariationReorderModifierGroupSchema)
      .meta({
        description:
          'A list of all the modifiers previously applied to the variation. 20 items maximum.',
      })
      .exactOptional(),
    Quantity: z
      .int()
      .meta({ description: 'How many of the variation were previously ordered.' })
      .exactOptional(),
  })
  .meta({ ref: 'VariationReorderVariation' })

export type VariationReorderVariation = z.infer<typeof VariationReorderVariationSchema>

export const VariationReorderDealGroupSchema = z
  .strictObject({
    Id: z.string().meta({ description: 'The unique identifier for a deal group.' }).exactOptional(),
    Variations: z
      .array(VariationReorderVariationSchema)
      .meta({ description: 'A list of variations in the deal group. 20 items maximum.' })
      .exactOptional(),
  })
  .meta({ ref: 'VariationReorderDealGroup' })

export type VariationReorderDealGroup = z.infer<typeof VariationReorderDealGroupSchema>

export const VariationReorderDealSchema = z
  .strictObject({
    Attributes: z
      .strictObject({
        DealGroups: z
          .array(VariationReorderDealGroupSchema)
          .meta({
            description: 'A list of all the deal groups attached to a deal. 20 items maximum.',
          })
          .exactOptional(),
        Quantity: z
          .int()
          .meta({
            description:
              'How many of the deal were previously ordered. When re-adding to basket this is the number that should be added.',
          })
          .exactOptional(),
        Rank: z
          .int()
          .meta({
            description:
              'The position in the deal in the list. The data list is ordered by this ascending.',
          })
          .exactOptional(),
      })
      .meta({ description: 'An object containing all the attributes of a Deal' })
      .exactOptional(),
    Id: z.string().meta({ description: 'The unique identifier for the deal.' }).exactOptional(),
    Type: z
      .string()
      .meta({ description: "The type of the object. This will always be 'deal'." })
      .exactOptional(),
  })
  .meta({ ref: 'VariationReorderDeal' })

export type VariationReorderDeal = z.infer<typeof VariationReorderDealSchema>

export const VariationReorderRankedVariationSchema = z
  .strictObject({
    Attributes: z
      .strictObject({
        ModifierGroups: z
          .array(VariationReorderModifierGroupSchema)
          .meta({
            description:
              'A list of all the modifiers previously applied to the variation. 20 items maximum.',
          })
          .exactOptional(),
        Quantity: z
          .int()
          .meta({
            description:
              'How many of the variation were previously ordered. When re-adding to basket, this is the number that should be added.',
          })
          .exactOptional(),
        Rank: z
          .int()
          .meta({
            description:
              'The position in the variation in the array. The data array is ordered by this ascending.',
          })
          .exactOptional(),
      })
      .meta({ description: 'An object containing all the attributes of a Deal' })
      .exactOptional(),
    Id: z
      .string()
      .meta({ description: 'The unique identifier for the variation.' })
      .exactOptional(),
    Type: z
      .string()
      .meta({ description: "The type of the object. This will always be 'variation'." })
      .exactOptional(),
  })
  .meta({ ref: 'VariationReorderRankedVariation' })

export type VariationReorderRankedVariation = z.infer<typeof VariationReorderRankedVariationSchema>

export const VoucherStatesSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: '' })
  .meta({ ref: 'VoucherStates' })

export type VoucherStates = z.infer<typeof VoucherStatesSchema>

export const VoucherLockSchema = z
  .strictObject({
    Consumed: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The UTC date it was consumed' })
      .exactOptional(),
    ConsumerStatus: z
      .xor([ConsumerStatusSchema])
      .nullable()
      .meta({ description: 'The Customer Status (i.e. new customers, returning customers etc)' })
      .exactOptional(),
    CuisinesIds: z
      .array(z.string())
      .nullable()
      .meta({ description: 'The number of orders' })
      .exactOptional(),
    CustomerId: z
      .string()
      .nullable()
      .meta({ description: 'The Customer Id the voucher is locked to' })
      .exactOptional(),
    DeliveryFee: z.number().meta({ description: 'The delivery fee' }).exactOptional(),
    DiscountApplied: z.number().meta({ description: 'The Discount Applied' }).exactOptional(),
    Locked: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The UTC date it was locked' })
      .exactOptional(),
    NumberOfOrders: z
      .int32()
      .nullable()
      .meta({ description: 'The number of orders' })
      .exactOptional(),
    OrderAmount: z.number().meta({ description: 'The order amount' }).exactOptional(),
    OrderId: z
      .string()
      .nullable()
      .meta({ description: 'The Order Id the voucher is locked to' })
      .exactOptional(),
    OrderPlacedDateWithUtcOffset: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The order placed date' })
      .exactOptional(),
    PaymentOptionType: z
      .string()
      .nullable()
      .meta({ description: 'The payment option' })
      .exactOptional(),
    Platform: z.string().nullable().meta({ description: 'The order platform' }).exactOptional(),
    PostCode: z.string().nullable().meta({ description: 'The post code' }).exactOptional(),
    RestaurantId: z.int32().meta({ description: 'The restaurant id' }).exactOptional(),
    ServiceType: z
      .xor([ServiceTypeSchema])
      .nullable()
      .meta({ description: 'The service type (i.e. Delivery, Collection)' })
      .exactOptional(),
    State: VoucherStatesSchema.meta({ description: 'The current state' }).exactOptional(),
    VoucherId: z.int32().meta({ description: 'The voucher id' }).exactOptional(),
  })
  .meta({ ref: 'VoucherLock' })

export type VoucherLock = z.infer<typeof VoucherLockSchema>

export const VoucherSchema = z
  .strictObject({
    Code: z.string().nullable().meta({ description: 'The voucher code' }).exactOptional(),
    CodeType: CodeTypeSchema.meta({ description: 'The type of voucher code' }).exactOptional(),
    Created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The created time (UTC) of the voucher' })
      .exactOptional(),
    CreatedBy: z
      .string()
      .nullable()
      .meta({ description: 'The creator of the voucher' })
      .exactOptional(),
    Id: z.int32().meta({ description: 'The voucher id' }).exactOptional(),
    Lock: z
      .xor([VoucherLockSchema])
      .nullable()
      .meta({ description: 'If the voucher is locked and what it is locked to' })
      .exactOptional(),
    PaymentOptionTypes: z
      .array(z.string())
      .nullable()
      .meta({ description: 'The payment options the voucher is restricted to' })
      .exactOptional(),
  })
  .meta({ ref: 'Voucher' })

export type Voucher = z.infer<typeof VoucherSchema>

export const VoucherGroupSchema = z
  .strictObject({
    Archived: z
      .boolean()
      .meta({ description: 'Whether the voucher group is flagged as archived' })
      .exactOptional(),
    Created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The created time (UTC) of the voucher group' })
      .exactOptional(),
    CreatedBy: z
      .string()
      .nullable()
      .meta({ description: 'The creator of the voucher group' })
      .exactOptional(),
    Discount: z
      .xor([DiscountSchema])
      .nullable()
      .meta({ description: 'The details of the discount (amount / type etc)' })
      .exactOptional(),
    GroupType: GroupTypeSchema.meta({
      description: 'The type of the voucher group (e.g. Dynamically Created Single Use)',
    }).exactOptional(),
    Hidden: z
      .boolean()
      .meta({ description: 'Whether the voucher group is flagged as hidden' })
      .exactOptional(),
    Id: z.int32().meta({ description: 'The Id of the voucher group' }).exactOptional(),
    Name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the voucher group' })
      .exactOptional(),
    Source: z
      .string()
      .nullable()
      .meta({ description: 'The source system creating the voucher group' })
      .exactOptional(),
    StaticCode: z
      .string()
      .nullable()
      .meta({
        description:
          'The static code of the voucher group (will be normalised as part of the creation)',
      })
      .exactOptional(),
    Updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The updated time (UTC) of the voucher group' })
      .exactOptional(),
    Validity: z
      .xor([ValiditySchema])
      .nullable()
      .meta({ description: 'The parameters that determine the validity of the voucher group' })
      .exactOptional(),
  })
  .meta({ ref: 'VoucherGroup' })

export type VoucherGroup = z.infer<typeof VoucherGroupSchema>

export const WellKnownConfigurationResponseSchema = z
  .object({
    authorization_endpoint: z
      .string()
      .meta({ description: 'URL of the authorisation endpoint.' })
      .exactOptional(),
    issuer: z.string().meta({ description: 'URL used to identify the issuer.' }).exactOptional(),
    jwks_uri: z
      .string()
      .meta({
        description:
          'URL of the JSON Web Key Set. This contains the signing keys used to validate signatures.',
      })
      .exactOptional(),
    response_types_supported: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'List containing the OAuth 2.0 `response_type` values which are supported.',
      })
      .exactOptional(),
    scopes_supported: z
      .array(z.string())
      .nullable()
      .meta({ description: 'List containing the scope values that the server supports.' })
      .exactOptional(),
    token_endpoint: z.string().meta({ description: 'URL of the token endpoint.' }).exactOptional(),
    token_endpoint_auth_methods_supported: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'List containing the Client Authentication methods supported by this Token Endpoint.',
      })
      .exactOptional(),
    userinfo_endpoint: z
      .string()
      .meta({ description: 'URL of the user info endpoint.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'WellKnownConfigurationResponse' })

export type WellKnownConfigurationResponse = z.infer<typeof WellKnownConfigurationResponseSchema>

export const ZoneProfileSchema = z
  .object({
    averageAssignableJobLoad: z
      .number()
      .meta({
        description:
          "The burden over the couriers in a delivery zone. The average assignable job load is calculated by the sum of all jobs assigned to the couriers divided by the delivery zone's total assignable courier count.",
        examples: [0.7],
      })
      .exactOptional(),
    bender: z
      .object({
        enabled: z
          .boolean()
          .meta({ description: 'Bender Enabled/Disabled status' })
          .exactOptional(),
      })
      .meta({ description: 'Bender On/Off object' })
      .exactOptional(),
    ema: z
      .number()
      .meta({
        description:
          'The simple moving average is the usage for a given delivery zone, which is calculated by using the sum of all on-shift utilisation ( percentage of time a courier spends working on orders during their shift ) at the time, divided by the number of time periods gathered from all data points. Differently from simple moving average, exponential moving average also represents the usage however its equation places a greater weight on the most recent data points.',
        examples: [70],
      })
      .exactOptional(),
    flexStateType: BenderFlexStateTypeSchema.meta({
      description:
        'The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.',
    }).exactOptional(),
    zoneId: z
      .string()
      .meta({
        description: 'Zone profile delivery zone id.',
        examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The zone profile object for a given delivery zone.' })
  .meta({ ref: 'ZoneProfile' })

export type ZoneProfile = z.infer<typeof ZoneProfileSchema>

export const OrderAddressSchema = z
  .object({
    City: z.string().exactOptional(),
    Geolocation: z
      .object({ Latitude: z.number().exactOptional(), Longitude: z.number().exactOptional() })
      .exactOptional(),
    Lines: z.array(z.string()).exactOptional(),
    PostalCode: z.string().exactOptional(),
  })
  .meta({ ref: 'order-address' })

export type OrderAddress = z.infer<typeof OrderAddressSchema>

type OrderItem2Type = {
  Items?: z.infer<typeof OrderItem2Schema>
  Name?: string
  Quantity?: number
  Reference?: string
  TotalPrice?: number
  UnitPrice?: number
}[]

export const OrderItem2Schema: z.ZodType<OrderItem2Type> = z
  .array(
    z.object({
      Items: z.lazy(() => OrderItem2Schema).exactOptional(),
      Name: z.string().exactOptional(),
      Quantity: z.number().exactOptional(),
      Reference: z.string().exactOptional(),
      TotalPrice: z.number().exactOptional(),
      UnitPrice: z.number().exactOptional(),
    }),
  )
  .meta({ ref: 'order-item' })

export type OrderItem2 = z.infer<typeof OrderItem2Schema>

export const OrderItemRestrictionSchema = z
  .object({
    Type: z
      .literal('Alcohol')
      .meta({
        description:
          "The type of restricted item contained in the order. The only supported value is 'Alcohol'.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'order-item-restriction' })

export type OrderItemRestriction = z.infer<typeof OrderItemRestrictionSchema>

export const AcceptanceRequestedSchema = z
  .object({
    Currency: z.string().exactOptional(),
    Customer: z
      .object({
        Id: z.number().nullable().exactOptional(),
        Name: z.string().exactOptional(),
        PreviousRestaurantOrderCount: z
          .number()
          .meta({
            description: "The customer's previous total number of orders made to this restaurant",
          })
          .exactOptional(),
        PreviousTotalOrderCount: z
          .number()
          .meta({
            description: "The customer's previous total number of orders made to all restaurants",
          })
          .exactOptional(),
      })
      .exactOptional(),
    CustomerNotes: z.record(z.string(), z.string()).exactOptional(),
    FriendlyOrderReference: z.string().exactOptional(),
    Fulfilment: z
      .object({
        Address: OrderAddressSchema.exactOptional(),
        CustomerDueAsap: z.boolean().exactOptional(),
        CustomerDueDate: z.iso.datetime({ offset: true }).exactOptional(),
        Method: z.enum(['Delivery', 'Collection']).exactOptional(),
        PhoneMaskingCode: z
          .string()
          .meta({
            description:
              'Code to use when calling customer phone masking number about this order. null if phone masking not enabled',
          })
          .exactOptional(),
        PhoneNumber: z
          .string()
          .meta({ description: 'Customer phone number (will be phone masking number if enabled)' })
          .exactOptional(),
        PreparationTime: z.string().exactOptional(),
      })
      .exactOptional(),
    IsTest: z.boolean().exactOptional(),
    Items: OrderItem2Schema.exactOptional(),
    OrderId: z.string().exactOptional(),
    Payment: z
      .object({
        Lines: z
          .array(
            z.object({
              Paid: z.boolean().exactOptional(),
              Type: z.string().exactOptional(),
              Value: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    PlacedDate: z.iso.datetime({ offset: true }).exactOptional(),
    PriceBreakdown: z
      .object({
        Discount: z.number().nullable().exactOptional(),
        Fees: z
          .object({
            Delivery: z.number().nullable().exactOptional(),
            Other: z.number().nullable().exactOptional(),
            ServiceCharge: z.number().nullable().exactOptional(),
          })
          .exactOptional(),
        Items: z.number().nullable().exactOptional(),
        Taxes: z.number().nullable().exactOptional(),
        Tips: z.number().nullable().exactOptional(),
      })
      .exactOptional(),
    Restaurant: z
      .object({
        Address: OrderAddressSchema.exactOptional(),
        Id: z.string().meta({ description: 'Restaurant Id' }).exactOptional(),
        Name: z.string().exactOptional(),
        PhoneNumber: z.string().exactOptional(),
        Reference: z.string().exactOptional(),
        TimeZone: z.string().exactOptional(),
      })
      .exactOptional(),
    Restrictions: z
      .array(OrderItemRestrictionSchema)
      .meta({ description: 'This is a list of types of restricted items contained in the order.' })
      .exactOptional(),
    TotalPrice: z.number().exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'acceptance-requested' })

export type AcceptanceRequested = z.infer<typeof AcceptanceRequestedSchema>

export const Address2Schema = z
  .object({
    AddressLines: z.array(z.string()).exactOptional(),
    City: z.string().exactOptional(),
    Postcode: z.string().exactOptional(),
  })
  .meta({ ref: 'address' })

export type Address2 = z.infer<typeof Address2Schema>

export const LocationV2Schema = z
  .object({ Latitude: z.number(), Longitude: z.number() })
  .meta({ examples: [{ Latitude: 51.51641, Longitude: -0.103198 }] })
  .meta({ ref: 'location-v2' })

export type LocationV2 = z.infer<typeof LocationV2Schema>

export const AddressV2Schema = z
  .looseObject({
    City: z.string(),
    GeoLocation: LocationV2Schema.exactOptional(),
    Lines: z.array(z.string()),
    PostalCode: z.string(),
  })
  .refine((val) => ['Geolocation'].every((key) => key in val))
  .meta({ ref: 'address-v2' })

export type AddressV2 = z.infer<typeof AddressV2Schema>

export const ApplicationStateSchema = z
  .enum([
    'OpenApplication',
    'ManualInterventionRequired',
    'ReadyForInitialReview',
    'InitialReviewRejected',
    'ReadyForFinalReview',
    'FinalReviewRejected',
    'Approved',
  ])
  .meta({ description: 'The application state i.e. Open, Approved etc.' })
  .meta({ ref: 'applicationState' })

export type ApplicationState = z.infer<typeof ApplicationStateSchema>

export const ApplicationSubmitResponseSchema = z
  .object({
    applicationState: ApplicationStateSchema.meta({
      description: 'The current application state i.e. Open, Approved etc.',
    }).exactOptional(),
  })
  .meta({ ref: 'applicationSubmitResponse' })

export type ApplicationSubmitResponse = z.infer<typeof ApplicationSubmitResponseSchema>

export const AssessmentStatusTypesSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description: 'Denotes the type of segmentation status that restaurant can have',
    examples: [1],
  })
  .meta({ ref: 'assessmentStatusTypes' })

export type AssessmentStatusTypes = z.infer<typeof AssessmentStatusTypesSchema>

export const AttemptedDeliveryCreatedSchema = z
  .object({
    OrderId: z.string().meta({ description: 'The id of the order' }).exactOptional(),
    Reason: z
      .string()
      .meta({ description: 'The reason for creating the attempted delivery' })
      .exactOptional(),
    RestaurantId: z.number().meta({ description: 'The id of the restaurant' }).exactOptional(),
    Tenant: z
      .string()
      .meta({ description: 'The tenant associated with the order' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        OrderId: 'wiej234idf09i29jijgf4',
        Reason: 'Customer did not answer the door',
        RestaurantId: 110230,
        Tenant: 'uk',
      },
    ],
  })
  .meta({ ref: 'attempted-delivery-created' })

export type AttemptedDeliveryCreated = z.infer<typeof AttemptedDeliveryCreatedSchema>

export const AttemptedDeliveryResolvedSchema = z
  .object({
    OrderId: z
      .string()
      .meta({
        description: 'The ID of the order for which an attempted delivery query has been resolved',
      })
      .exactOptional(),
    Resolution: z
      .object({
        Cancellation: z
          .object({
            Reason: z
              .enum([
                'new_address_not_within_area',
                'unable_to_reprepare',
                'driver_not_available',
                'area_unsafe',
                'customer_doesnt_want_anymore',
              ])
              .meta({ description: 'The reason for cancelling the order' })
              .exactOptional(),
          })
          .meta({
            description:
              'The cancellation properties. Only required if the order has been cancelled, otherwise null',
          })
          .exactOptional(),
        Redelivery: z
          .object({
            CustomerTimeZone: z
              .string()
              .meta({
                description:
                  'The IANA TZ database name of the time zone the customer that placed the order is in',
              })
              .exactOptional(),
            NewDueDate: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'Updated due date for delivery of the order in ISO 8601 format',
              })
              .exactOptional(),
            Status: z
              .enum(['driver_at_address', 'repreparing'])
              .meta({ description: 'The current status of the order' })
              .exactOptional(),
          })
          .meta({
            description:
              'The redelivery properties. Only required if the order is being redelivered, otherwise null',
          })
          .exactOptional(),
        Type: z
          .enum(['order_cancelled', 'redeliver_order'])
          .meta({
            description: 'The type of resolution to the query, either cancellation or redelivery',
          })
          .exactOptional(),
      })
      .meta({ description: 'Details of the resolution to the query' })
      .exactOptional(),
    Tenant: z
      .enum(['uk', 'dk', 'es', 'ie', 'it', 'no', 'au', 'nz'])
      .meta({ description: 'The tenant of the restaurant the order was placed at' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'attempted-delivery-resolved' })

export type AttemptedDeliveryResolved = z.infer<typeof AttemptedDeliveryResolvedSchema>

export const AttemptedDeliveryResponseReceivedSchema = z
  .object({
    Notes: z.string().exactOptional(),
    OrderId: z.string().exactOptional(),
    Tenant: z.string().exactOptional(),
    Update: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        Notes: 'Please press 123 on the door',
        OrderId: 'wiej234idf09i29jijgf4',
        Tenant: 'uk',
        Update: 'Please redeliver',
      },
    ],
  })
  .meta({ ref: 'attempted-delivery-response-received' })

export type AttemptedDeliveryResponseReceived = z.infer<
  typeof AttemptedDeliveryResponseReceivedSchema
>

export const AvailabilityResultSchema = z
  .object({
    message: z
      .string()
      .meta({
        description:
          'Error description when something went wrong or `unprocessedPartnerProductIds` any',
      })
      .exactOptional(),
    processedPartnerProductIds: z
      .array(z.string())
      .meta({
        description: 'Array of partner product identifiers that have been successfully processed',
      })
      .exactOptional(),
    unprocessedPartnerProductIds: z
      .array(z.string())
      .meta({ description: 'Array of partner product identifiers that have not been processed' })
      .exactOptional(),
  })
  .meta({ ref: 'availability-result' })

export type AvailabilityResult = z.infer<typeof AvailabilityResultSchema>

export const AvailabilityResultErrorSchema = z
  .object({ message: z.string().meta({ description: 'Short error description' }).exactOptional() })
  .meta({ ref: 'availability-result-error' })

export type AvailabilityResultError = z.infer<typeof AvailabilityResultErrorSchema>

export const BinaryObjectSchema = z.file().meta({ ref: 'binary-object' })

export type BinaryObject = z.infer<typeof BinaryObjectSchema>

export const LocationSchema = z
  .object({
    Accuracy: z
      .number()
      .meta({ description: "This should represent the accuracy of driver's location." })
      .exactOptional(),
    Heading: z
      .number()
      .meta({
        description:
          'This should represent the degree of heading direction, for example, 0 is north, 90 is east.',
      })
      .exactOptional(),
    Latitude: z
      .number()
      .meta({ description: "This should represent the latitude of the driver's location." }),
    Longitude: z
      .number()
      .meta({ description: "This should represent the longitude of the driver's location." }),
    Speed: z
      .number()
      .meta({ description: 'This should represent the travel speed of the driver.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'location' })

export type Location = z.infer<typeof LocationSchema>

export const BulkDeliveryDetailsSchema = z
  .object({
    EtaAtDeliveryAddress: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
        examples: ['2020-12-25T16:45:28.7537228+00:00'],
      })
      .exactOptional(),
    EtaAtRestaurant: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
        examples: ['2020-12-25T16:30:28.7537228+00:00'],
      })
      .exactOptional(),
    Location: LocationSchema.exactOptional(),
    OrderId: z.string().meta({ description: 'Just Eat order identifier' }).exactOptional(),
    TimeStampWithUtcOffset: z.iso
      .datetime({ offset: true })
      .meta({ description: 'This should represent the bulk delivery updated timestamp.' })
      .exactOptional(),
  })
  .meta({ ref: 'bulk-delivery-details' })

export type BulkDeliveryDetails = z.infer<typeof BulkDeliveryDetailsSchema>

export const BulkDeliveryDetailsListSchema = z
  .array(BulkDeliveryDetailsSchema)
  .meta({ ref: 'bulk-delivery-details-list' })

export type BulkDeliveryDetailsList = z.infer<typeof BulkDeliveryDetailsListSchema>

export const CampaignIdSchema = z
  .object({ campaignId: z.string().meta({ description: 'Id of the campaign' }).exactOptional() })
  .meta({ ref: 'campaignId' })

export type CampaignId = z.infer<typeof CampaignIdSchema>

export const ConnectorderSchema = z
  .object({
    BasketInfo: z
      .object({
        BasketId: z
          .string()
          .meta({
            description: 'Unique Basket Id for the Order.',
            examples: ['ABCb8DzdnUy7G481b0JN5g'],
          })
          .exactOptional(),
        DeliveryCharge: z
          .number()
          .meta({ description: 'Amount of cost that comes from delivery.', examples: [5] })
          .exactOptional(),
        Discount: z
          .number()
          .meta({
            description: 'The discount amount, used in conjunction with `DiscountType`.',
            examples: [4.78],
          })
          .exactOptional(),
        Discounts: z
          .array(
            z
              .object({
                Discount: z
                  .number()
                  .meta({
                    description: 'The discount amount, used in conjunction with `DiscountType`.',
                    examples: [10],
                  })
                  .exactOptional(),
                DiscountType: z
                  .string()
                  .meta({
                    description:
                      'The type of discount, e.g. a percentage or the order or fixed amount.',
                    examples: ['Percent'],
                  })
                  .exactOptional(),
                Id: z
                  .number()
                  .meta({ description: 'Basket item id.', examples: [21950] })
                  .exactOptional(),
                QualifyingValue: z
                  .number()
                  .meta({
                    description:
                      'The minimum order amount in order for this discount to be applicable.',
                    examples: [4.78],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Discount data' }),
          )
          .meta({ description: 'Any Discounts applied to the Order.' })
          .exactOptional(),
        GroupedBasketItems: z
          .array(
            z
              .object({
                BasketItem: z
                  .object({
                    CombinedPrice: z
                      .number()
                      .meta({
                        description: 'Unit Price plus individual Meal Part item cost.',
                        examples: [3.58],
                      })
                      .exactOptional(),
                    Discounts: z
                      .array(
                        z
                          .object({
                            Amount: z
                              .number()
                              .meta({
                                description: 'Amount of the discount applied',
                                examples: [4.5],
                              })
                              .exactOptional(),
                            DiscountType: z
                              .string()
                              .meta({
                                description: 'Type of the discount applied',
                                examples: ['Percent'],
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Discount data' }),
                      )
                      .meta({ description: 'Any discounts applied to this specific item.' })
                      .exactOptional(),
                    MealParts: z
                      .array(
                        z
                          .object({
                            GroupId: z
                              .number()
                              .meta({ description: 'The group Id.', examples: [1] })
                              .exactOptional(),
                            MealPartId: z
                              .number()
                              .meta({ description: 'The meal part Id.', examples: [45822750] })
                              .exactOptional(),
                            Name: z
                              .string()
                              .meta({
                                description: 'The name of the meal part.',
                                examples: ['Any Sides?'],
                              })
                              .exactOptional(),
                            OptionalAccessories: z
                              .array(
                                z
                                  .object({
                                    Name: z
                                      .string()
                                      .meta({
                                        description: 'The name of the accessory.',
                                        examples: ['Add Bacon'],
                                      })
                                      .exactOptional(),
                                    OptionalAccessoryId: z
                                      .number()
                                      .meta({ description: 'The accessory Id.', examples: [56168] })
                                      .exactOptional(),
                                    Quantity: z
                                      .number()
                                      .meta({
                                        description: 'The quantity of the accessory.',
                                        examples: [1],
                                      })
                                      .exactOptional(),
                                    UnitPrice: z
                                      .number()
                                      .meta({
                                        description: 'The unit price of the accessory.',
                                        examples: [0.5],
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Optional accessory' }),
                              )
                              .meta({ description: 'Optional accessories' })
                              .exactOptional(),
                            RequiredAccessories: z
                              .array(
                                z
                                  .object({
                                    GroupId: z
                                      .number()
                                      .meta({
                                        description: 'The group Id of the accessory.',
                                        examples: [3],
                                      })
                                      .exactOptional(),
                                    Name: z
                                      .string()
                                      .meta({
                                        description: 'The name of the accessory.',
                                        examples: ['Coca-Cola Original Taste'],
                                      })
                                      .exactOptional(),
                                    RequiredAccessoryId: z
                                      .number()
                                      .meta({
                                        description: 'The accessory Id.',
                                        examples: [225025],
                                      })
                                      .exactOptional(),
                                    UnitPrice: z
                                      .number()
                                      .meta({
                                        description: 'The unit price of the accessory.',
                                        examples: [0.16],
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Required accessory' }),
                              )
                              .meta({ description: 'Required accessories' })
                              .exactOptional(),
                            Synonym: z
                              .string()
                              .meta({ description: 'The synonym of the meal part.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Meal part data' }),
                      )
                      .meta({ description: 'Represents sub-parts of a meal.' })
                      .exactOptional(),
                    MenuCardNumber: z
                      .string()
                      .meta({ description: 'Menu card number.', examples: ['1'] })
                      .exactOptional(),
                    MultiBuyDiscounts: z
                      .array(
                        z
                          .object({
                            Amount: z
                              .number()
                              .meta({
                                description: 'Amount of the discount applied',
                                examples: [4.5],
                              })
                              .exactOptional(),
                            DiscountType: z
                              .string()
                              .meta({
                                description: 'Type of the discount applied',
                                examples: ['Percent'],
                              })
                              .exactOptional(),
                            OrderItemId: z
                              .string()
                              .meta({ description: 'Id of the Order item.' })
                              .exactOptional(),
                            ProductTypeId: z
                              .number()
                              .meta({
                                description: 'The Id of the product type the discount applies to.',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Multi-purchase discount data' }),
                      )
                      .meta({ description: 'Any multi-purchase discounts applied to this item.' })
                      .exactOptional(),
                    Name: z
                      .string()
                      .meta({
                        description:
                          'The Item name, e.g. Chicken Tikka Masala or Family Meal Deal 3.',
                        examples: ['Mini Fillet Burger'],
                      })
                      .exactOptional(),
                    OptionalAccessories: z
                      .array(
                        z
                          .object({
                            Name: z
                              .string()
                              .meta({
                                description: 'The name of the accessory.',
                                examples: ['Add Bacon'],
                              })
                              .exactOptional(),
                            OptionalAccessoryId: z
                              .number()
                              .meta({ description: 'The accessory Id.', examples: [56168] })
                              .exactOptional(),
                            Quantity: z
                              .number()
                              .meta({
                                description: 'The quantity of the accessory.',
                                examples: [1],
                              })
                              .exactOptional(),
                            UnitPrice: z
                              .number()
                              .meta({
                                description: 'The unit price of the accessory.',
                                examples: [0.5],
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Optional accessory' }),
                      )
                      .meta({
                        description:
                          'An option item added to the Basket Item, this may be options such as Garlic Bread or a bottle of Coke.',
                      })
                      .exactOptional(),
                    ProductId: z
                      .number()
                      .meta({ description: 'Id of the Product.', examples: [45858074] })
                      .exactOptional(),
                    ProductTypeId: z
                      .number()
                      .meta({ description: 'Id of the Product.', examples: [428] })
                      .exactOptional(),
                    RequiredAccessories: z
                      .array(
                        z
                          .object({
                            GroupId: z
                              .number()
                              .meta({
                                description: 'The group Id of the accessory.',
                                examples: [3],
                              })
                              .exactOptional(),
                            Name: z
                              .string()
                              .meta({
                                description: 'The name of the accessory.',
                                examples: ['Large Meal'],
                              })
                              .exactOptional(),
                            RequiredAccessoryId: z
                              .number()
                              .meta({ description: 'The accessory Id.', examples: [225025] })
                              .exactOptional(),
                            UnitPrice: z
                              .number()
                              .meta({
                                description: 'The unit price of the accessory.',
                                examples: [0.1],
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Required accessory' }),
                      )
                      .meta({
                        description:
                          'Items required as part of the Item, for example, Pizza base sauce.',
                      })
                      .exactOptional(),
                    Synonym: z.string().meta({ description: 'Legacy - ignore.' }).exactOptional(),
                    UnitPrice: z
                      .number()
                      .meta({ description: 'The price of the item.', examples: [1.79] })
                      .exactOptional(),
                  })
                  .meta({ description: 'An item in the Basket.' })
                  .exactOptional(),
                CombinedPrice: z
                  .number()
                  .meta({
                    description: 'The total price of the Basket Item (including discounts).',
                    examples: [3.58],
                  })
                  .exactOptional(),
                MenuCardNumber: z
                  .string()
                  .meta({ description: 'Menu card number.', examples: ['1'] })
                  .exactOptional(),
                OrderSubId: z
                  .number()
                  .meta({ description: 'Order `SubId`', examples: [0] })
                  .exactOptional(),
                Quantity: z
                  .number()
                  .meta({ description: 'The quantity of Basket Items requested.', examples: [2] })
                  .exactOptional(),
              })
              .meta({ description: 'An item in the Basket.' }),
          )
          .meta({ description: 'Grouped basket items' })
          .exactOptional(),
        MenuId: z
          .number()
          .meta({ description: "Id of the Restaurant's menu.", examples: [777890] })
          .exactOptional(),
        MultiBuyDiscount: z
          .number()
          .meta({ description: 'MultiBuy discount.', examples: [0] })
          .exactOptional(),
        SubTotal: z
          .number()
          .meta({
            description: 'The Basket total cost, excluding any discounts.',
            examples: [47.75],
          })
          .exactOptional(),
        ToSpend: z
          .number()
          .meta({ description: 'Amount to spend.', examples: [0] })
          .exactOptional(),
        Total: z
          .number()
          .meta({ description: 'Total price of the Order.', examples: [47.97] })
          .exactOptional(),
      })
      .meta({ description: 'Basket data' })
      .exactOptional(),
    CustomerInfo: z
      .object({
        Address: z
          .string()
          .meta({
            description: 'Customer Address. Note that Address is comma delimited.',
            examples: ['Fleet Place House, 2 Fleet Place, London'],
          })
          .exactOptional(),
        City: z
          .string()
          .meta({
            description: 'The name of the city where the Customer is located.',
            examples: ['London'],
          })
          .exactOptional(),
        DisplayPhoneNumber: z
          .string()
          .meta({ description: "The customer's masked phone number.", examples: ['(01) 872 7863'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({
            description: 'Email address for the Customer.',
            examples: ['contact@just-eat.com'],
          })
          .exactOptional(),
        Id: z
          .string()
          .meta({ description: 'The JUST EAT Customer Id.', examples: ['123456'] })
          .exactOptional(),
        Latitude: z
          .number()
          .meta({
            description: 'Customer address latitude. Will be 0 if not provided.',
            examples: [51.50015],
          })
          .exactOptional(),
        LocationAccuracyDescription: z
          .string()
          .meta({ description: 'Location accuracy description', examples: ['ROOFTOP'] })
          .exactOptional(),
        LocationAccuracyInMeters: z
          .number()
          .meta({ description: 'Accuracy of the location data in meters.', examples: [0] })
          .exactOptional(),
        LocationSource: z
          .string()
          .meta({ description: 'Provider of the location data.', examples: ['GeodataGeocoder'] })
          .exactOptional(),
        Longitude: z
          .number()
          .meta({
            description: 'Customer address longitude. Will be 0 if not provided.',
            examples: [-0.12624],
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'The name of the Customer.', examples: ['Just Eat'] })
          .exactOptional(),
        PhoneMaskingCode: z
          .string()
          .meta({
            description:
              'Code to use when calling customer phone masked number (`DisplayPhoneNumber`) about this order. Null if phone masking not enabled',
            examples: ['444333222'],
          })
          .exactOptional(),
        PhoneNumber: z
          .string()
          .meta({
            description:
              "The customer's unmasked phone number. Please don't expose this to drivers, instead use this number to provide your own phone masking number or use the JustEat masked number `DisplayPhoneNumber` below",
            examples: ['018727863'],
          })
          .exactOptional(),
        Postcode: z
          .string()
          .meta({ description: 'The post code where Customer is located.', examples: ['EC4M 7RF'] })
          .exactOptional(),
        PreviousRestuarantOrderCount: z
          .number()
          .meta({
            description:
              'The number of Orders the Customer has placed at this Restaurant via JUST EAT',
          })
          .exactOptional(),
        TimeZone: z
          .string()
          .meta({
            description: "Customer timezone, e.g. 'Central European Standard Time'.",
            examples: ['GMT Standard Time'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Customer data' })
      .exactOptional(),
    CustomerOrderId: z
      .number()
      .meta({
        description:
          'This is a deprecated customer-facing ID that we maintain to support existing implementations.',
        examples: [348322088],
        deprecated: true,
      })
      .exactOptional(),
    FriendlyOrderReference: z
      .string()
      .meta({
        description:
          'The customer facing identifier for the order, which should be used in any UI or receipts to identify the order to the customer, driver or restaurant. This identifier is not guaranteed to be globally unique.',
        examples: ['348322088'],
      })
      .exactOptional(),
    Id: z
      .string()
      .meta({
        description:
          'The unique identifier for an order within the country. You can provide this ID whenever sending requests related to the order. Note that further messages from Just Eat relating to this order may not use this same identifier, use `OrderId` for a more consistent identifier.',
        examples: ['348322088'],
        deprecated: true,
      })
      .exactOptional(),
    IsAMiniFistPumpOrder: z
      .boolean()
      .meta({ description: 'Legacy Promotion - Ignore.', deprecated: true })
      .exactOptional(),
    Order: z
      .object({
        DueDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Ignore - use `DueDateWithUtcOffset`.', deprecated: true })
          .exactOptional(),
        DueDateWithUtcOffset: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The DateTime when the Customer has been told they will receive the Order.',
          })
          .exactOptional(),
        InitialDueDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Ignore - use `IntialDueDateWithUtcOffset`.', deprecated: true })
          .exactOptional(),
        InitialDueDateWithUtcOffset: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'When the Customer was originally told the order would be delivered (prior to Restaurant adjustment)',
          })
          .exactOptional(),
        NoteToRestaurant: z
          .string()
          .meta({
            description:
              'Notes from the customer about their order. In addition to notes for the restaurant, this field can also delivery instructions - and should be displayed to the delivery driver.',
            examples: ['Contact-free delivery'],
          })
          .exactOptional(),
        PickupNoticePeriod: z
          .string()
          .meta({
            description:
              'Desired minimum amount of notice needed before the driver arrives to pickup the order at the restaurant. This is to allow restaurant enough time to prepare the order. If less notice is given the driver may have to wait for the order to be prepared. Field is in the format "hh:mm:ss"',
            examples: ['00:10:00'],
          })
          .exactOptional(),
        PlacedDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Date Customer placed the order. Note that JUST EAT accepts pre-orders therefore there may be a significant difference between Placed Date and Due Date This Date/Time is set as UTC without an offset, regardless of Country.',
          })
          .exactOptional(),
        PromptAsap: z
          .boolean()
          .meta({ description: 'Did the Customer request the Order to ready ASAP' })
          .exactOptional(),
        RdsPickupTimeWithUtcOffset: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'When the Delivery Partner needs to be at the Restaurant to pickup the Order.',
          })
          .exactOptional(),
        ServiceType: z
          .enum(['Collection', 'Delivery'])
          .meta({ description: 'Type of the Order.' })
          .exactOptional(),
      })
      .meta({ description: 'Order data' })
      .exactOptional(),
    OrderId: z
      .string()
      .meta({
        description:
          'Globally unique Identifier for the order. Please use this whenever sending requests related to this order. Just Eat will provide this same identifier on any further messages relating to this order.',
        examples: ['ijdhpy7bdusgtc28bapspa'],
      })
      .exactOptional(),
    OrderReference: z
      .string()
      .meta({
        description:
          'This field is used to store external references to the order. This is defined by either Just Eat or the partner that created the order.',
        examples: ['39cce3f0-0278-dd25-ae32-e8effe1ce4eb'],
        deprecated: true,
      })
      .exactOptional(),
    PaymentInfo: z
      .object({
        CashOnDelivery: z
          .boolean()
          .meta({ description: 'Is the Customer paying on Delivery.' })
          .exactOptional(),
        DriverTipValue: z
          .number()
          .meta({ description: 'The value of the tip given to the Driver.', examples: [0] })
          .exactOptional(),
        PaidDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'DateTime when the Order was Paid (excludes UTC offset).' })
          .exactOptional(),
        PaymentLines: z
          .array(
            z
              .object({
                CardFee: z
                  .number()
                  .meta({
                    description: 'Was there a fee for the payment mechanism.',
                    examples: [0.5],
                  })
                  .exactOptional(),
                Type: z
                  .literal('Card')
                  .meta({ description: 'How was the order Paid.' })
                  .exactOptional(),
                Value: z
                  .number()
                  .meta({ description: 'The value of the payment.', examples: [22.05] })
                  .exactOptional(),
              })
              .meta({ description: 'Payment line data' }),
          )
          .meta({ description: 'How the Customer has paid for the Order.' })
          .exactOptional(),
        Total: z
          .number()
          .meta({ description: 'The total order value.', examples: [22.55] })
          .exactOptional(),
        TotalComplementary: z
          .number()
          .meta({ description: 'Order amount covered by JUST EAT.', examples: [0] })
          .exactOptional(),
      })
      .meta({ description: 'Payment data' })
      .exactOptional(),
    RestaurantInfo: z
      .object({
        AddressLines: z
          .array(
            z
              .string()
              .meta({
                description: 'Address line',
                examples: ['Fleet Place House 2, Fleet Place, London'],
              }),
          )
          .meta({ description: 'Restaurant address.' })
          .exactOptional(),
        City: z
          .string()
          .meta({
            description: 'The name of the city where the Restaurant is located',
            examples: ['London'],
          })
          .exactOptional(),
        DispatchMethod: z
          .string()
          .meta({ description: '`DispatchMethod` to use.', examples: ['Phone'] })
          .exactOptional(),
        EmailAddress: z
          .string()
          .meta({
            description: 'Email address for the Restaurant.',
            examples: ['contact@testrestaurant.com'],
          })
          .exactOptional(),
        Id: z
          .string()
          .meta({ description: 'Unique ID of the Restaurant.', examples: ['123456'] })
          .exactOptional(),
        Latitude: z
          .number()
          .meta({
            description: 'Restaurant address latitude. Will be 0 if not provided.',
            examples: [51.50015],
          })
          .exactOptional(),
        Longitude: z
          .number()
          .meta({
            description: 'Restaurant address longitude. Will be 0 if not provided.',
            examples: [-0.12624],
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'The name of the Restaurant.', examples: ['Test Restaurant'] })
          .exactOptional(),
        PhoneNumber: z
          .string()
          .meta({ description: 'The Restaurant phone number.', examples: ['07123456789'] })
          .exactOptional(),
        PickupNotes: z
          .string()
          .meta({
            description: 'Order pickup instructions for the Delivery Partner.',
            examples: ['Use the back entrance'],
          })
          .exactOptional(),
        Postcode: z
          .string()
          .meta({
            description: 'The post code where Restaurant is located',
            examples: ['EC4M 7RF'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Restaurant data' })
      .exactOptional(),
    Restrictions: z
      .array(OrderItemRestrictionSchema)
      .meta({ description: 'This is a list of types of restricted items contained in the order.' })
      .exactOptional(),
  })
  .meta({ ref: 'connectorder' })

export type Connectorder = z.infer<typeof ConnectorderSchema>

export const ConnectorderListSchema = z.array(ConnectorderSchema).meta({ ref: 'connectorder-list' })

export type ConnectorderList = z.infer<typeof ConnectorderListSchema>

export const ConsumerMarketingPreferencev2Schema = z
  .object({
    emailAddress: z
      .string()
      .meta({ description: 'The email address of the consumer' })
      .exactOptional(),
    updates: ConsumerMarketingPreferenceSchema.meta({
      description: 'Collection of marketing channel subscription updates',
    }).exactOptional(),
  })
  .meta({
    examples: [
      {
        emailAddress: 'consumer@just-eat.com',
        updates: [
          { channelName: 'Email', dateUpdated: '2020-07-20T15:07:23.000Z', isSubscribed: true },
        ],
      },
    ],
  })
  .meta({ ref: 'consumerMarketingPreferencev2' })

export type ConsumerMarketingPreferencev2 = z.infer<typeof ConsumerMarketingPreferencev2Schema>

export const CreateAttemptedDeliverySchema = z
  .object({
    ReasonCode: z
      .enum(['problem_with_address', 'no_answer'])
      .meta({ description: 'The reason the attempted delivery event was created' })
      .exactOptional(),
  })
  .meta({ examples: [{ ReasonCode: 'problem_with_address' }] })
  .meta({ ref: 'create-attempted-delivery' })

export type CreateAttemptedDelivery = z.infer<typeof CreateAttemptedDeliverySchema>

export const CreateDeliveryPoolSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the pool, used by operations teams, in reports, etc.' }),
    restaurants: z
      .array(z.number())
      .meta({ description: 'A list of Just Eat restaurant ids served by the delivery pool.' })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'Toronto - West', restaurants: [123, 456] }] })
  .meta({ ref: 'create-delivery-pool' })

export type CreateDeliveryPool = z.infer<typeof CreateDeliveryPoolSchema>

export const CustomerSchema = z
  .object({
    Address: Address2Schema.exactOptional(),
    CustomerReference: z.string().exactOptional(),
    Email: z.string().exactOptional(),
    Location: LocationSchema.exactOptional(),
    Name: z.string().exactOptional(),
    PhoneNumber: z.string().exactOptional(),
  })
  .meta({ ref: 'customer' })

export type Customer = z.infer<typeof CustomerSchema>

export const CustomerV2Schema = z
  .object({
    Address: AddressV2Schema,
    DisplayPhoneNumber: z
      .string()
      .meta({ description: 'If you implement phone masking provide a masked number here' })
      .exactOptional(),
    Email: z.string().exactOptional(),
    Name: z.string(),
    PhoneNumber: z.string().meta({ description: "The customer's real phone number" }),
  })
  .meta({ ref: 'customer-v2' })

export type CustomerV2 = z.infer<typeof CustomerV2Schema>

export const ScoreTypesSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({
    description:
      'Represent the type of score data. Value of this field will depend on the category.',
    examples: [2],
  })
  .meta({ ref: 'scoreTypes' })

export type ScoreTypes = z.infer<typeof ScoreTypesSchema>

export const CustomerExperienceScoreDetailSchema = z
  .object({
    hasPassed: z
      .boolean()
      .meta({
        description:
          'Represent if the restaurant has passed the customer experience score criteria',
      })
      .exactOptional(),
    maximumScore: z
      .number()
      .meta({
        description:
          'Represent the maximum customer experience score that can be achieved by the restaurant',
      })
      .exactOptional(),
    requiredScore: z
      .number()
      .meta({
        description:
          'Represent the customer experience score required to pass the customer experience score criteria',
      })
      .exactOptional(),
    score: z
      .number()
      .meta({ description: 'Represent the customer experience score achieved by the restaurant' })
      .exactOptional(),
    scoreType: ScoreTypesSchema.meta({
      description:
        'Represent the type of score data. It would always be number (0) customer experience score.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Details of how customer experience score has contributed to get the segmentation status',
    examples: [{ hasPassed: false, maximumScore: 50, requiredScore: 40, score: 12, scoreType: 0 }],
  })
  .meta({ ref: 'customerExperienceScoreDetail' })

export type CustomerExperienceScoreDetail = z.infer<typeof CustomerExperienceScoreDetailSchema>

export const DeliveryAbortWithReasonSchema = z
  .object({
    deliveryPartnerReasonCode: z
      .string()
      .meta({
        description: 'The original reason code from the delivery partner',
        examples: ['package_damaged'],
      })
      .exactOptional(),
    reason: z
      .enum([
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
      ])
      .meta({
        description: 'The detailed Just Eat delivery partner cancellation reason code',
        examples: ['incorrect_package'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ deliveryPartnerReasonCode: 'courier_issue', reason: 'driver_problem' }] })
  .meta({ ref: 'delivery-abort-with-reason' })

export type DeliveryAbortWithReason = z.infer<typeof DeliveryAbortWithReasonSchema>

export const DeliveryDetailsSchema = z
  .object({
    Location: LocationSchema.exactOptional(),
    TimeStampWithUtcOffset: z.iso
      .datetime({ offset: true })
      .meta({ description: 'This should represent the delivery detailed updated timestamp.' })
      .exactOptional(),
  })
  .meta({ examples: [{ TimeStampWithUtcOffset: '2018-03-10T14:45:28.7537228+00:00' }] })
  .meta({ ref: 'delivery-details' })

export type DeliveryDetails = z.infer<typeof DeliveryDetailsSchema>

export const VehicleDetailsSchema = z
  .object({
    Vehicle: z
      .string()
      .meta({ examples: ['Motorbike'] })
      .exactOptional(),
    VehicleRegistration: z
      .string()
      .meta({ examples: ['JU51 SAY'] })
      .exactOptional(),
  })
  .meta({ ref: 'vehicle-details' })

export type VehicleDetails = z.infer<typeof VehicleDetailsSchema>

export const DeliveryDriverAssignedDetailsSchema = z
  .object({
    DriverContactNumber: z
      .string()
      .meta({
        description: "This should represent the driver's contact number.",
        examples: ['07123456789'],
      })
      .exactOptional(),
    DriverName: z
      .string()
      .meta({ description: "This should represent the driver's name.", examples: ['David'] })
      .exactOptional(),
    EtaAtDeliveryAddress: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
        examples: ['2020-12-25T16:45:28.7537228+00:00'],
      })
      .exactOptional(),
    EtaAtRestaurant: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
        examples: ['2020-12-25T15:30:28.7537228+00:00'],
      })
      .exactOptional(),
    Location: LocationSchema.exactOptional(),
    TimeStampWithUtcOffset: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'This should represent the driver assigned timestamp.',
        examples: ['2020-12-25T15:45:28.7537228+00:00'],
      })
      .exactOptional(),
    VehicleDetails: VehicleDetailsSchema.exactOptional(),
  })
  .meta({ ref: 'delivery-driver-assigned-details' })

export type DeliveryDriverAssignedDetails = z.infer<typeof DeliveryDriverAssignedDetailsSchema>

export const DeliveryDriverDetailsWithEtaSchema = z
  .object({
    EtaAtDeliveryAddress: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
      })
      .exactOptional(),
    Location: LocationSchema.exactOptional(),
    TimeStampWithUtcOffset: z.iso
      .datetime({ offset: true })
      .meta({ description: 'This should represent the Eta calculated timestamp.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'delivery-driver-details-with-eta' })

export type DeliveryDriverDetailsWithEta = z.infer<typeof DeliveryDriverDetailsWithEtaSchema>

export const DeliveryDriverLocationSchema = z
  .object({
    EtaAtDeliveryAddress: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
        examples: ['2020-12-25T16:45:28.7537228+00:00'],
      })
      .exactOptional(),
    EtaAtRestaurant: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
        examples: ['2020-12-25T16:30:28.7537228+00:00'],
      })
      .exactOptional(),
    Location: LocationSchema.meta({
      examples: [
        {
          Accuracy: 12.814,
          Heading: 357.10382,
          Latitude: 51.51641,
          Longitude: -0.103198,
          Speed: 8.68,
        },
      ],
    }).exactOptional(),
    TimeStampWithUtcOffset: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'This should represent the location updated timestamp.',
        examples: ['2020-12-25T15:45:28.7537228+00:00'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'delivery-driver-location' })

export type DeliveryDriverLocation = z.infer<typeof DeliveryDriverLocationSchema>

export const DeliveryDriverUnassignedDetailsSchema = z
  .object({
    Comment: z
      .string()
      .meta({
        description: 'This should represent the comment on the unassignment.',
        examples: ['Order was not ready'],
      })
      .exactOptional(),
    DriverContactNumber: z
      .string()
      .meta({
        description: "This should represent the driver's contact number.",
        examples: ['07123456789'],
      })
      .exactOptional(),
    DriverName: z
      .string()
      .meta({
        description: "This should represent the driver's name.",
        examples: ['David McDriverson'],
      })
      .exactOptional(),
    EtaAtDeliveryAddress: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
        examples: ['2020-12-25T16:45:28.7537228+00:00'],
      })
      .exactOptional(),
    EtaAtRestaurant: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
        examples: ['2020-12-25T16:30:28.7537228+00:00'],
      })
      .exactOptional(),
    'Location:': LocationSchema.meta({
      description:
        "This should represent the driver's geographic location (longitude and latitude)",
    }).exactOptional(),
    Reason: z
      .string()
      .meta({
        description:
          "This should represent the delivery partner's reason for unassigning themselves from the order.",
        examples: ['package_not_ready'],
      })
      .exactOptional(),
    TimeStampWithUtcOffset: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'This should represent the driver unassigned timestamp.',
        examples: ['2020-12-25T15:30:28.7537228+00:00'],
      })
      .exactOptional(),
    UnassignedBy: z
      .string()
      .meta({
        description: 'This should represent the actor who triggered unassignment.',
        examples: ['operation'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'delivery-driver-unassigned-details' })

export type DeliveryDriverUnassignedDetails = z.infer<typeof DeliveryDriverUnassignedDetailsSchema>

export const DeliveryEtaMinutesSchema = z
  .object({
    Approximate: z
      .int32()
      .nullable()
      .meta({ description: 'Approximate delivery eta in minutes' })
      .exactOptional(),
    RangeLower: z
      .int32()
      .nullable()
      .meta({ description: 'Lower bound of delivery eta in minutes' })
      .exactOptional(),
    RangeUpper: z
      .int32()
      .nullable()
      .meta({ description: 'Upper bound of delivery eta in minutes' })
      .exactOptional(),
  })
  .nullable()
  .meta({ examples: [{ Approximate: null, RangeLower: 35, RangeUpper: 50 }] })
  .meta({ ref: 'delivery-eta-minutes' })

export type DeliveryEtaMinutes = z.infer<typeof DeliveryEtaMinutesSchema>

export const DeliveryPoolSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the pool, used by operations teams, in reports, etc.' })
      .exactOptional(),
    restaurants: z
      .array(z.number())
      .meta({ description: 'A list of Just Eat restaurant ids served by the delivery pool.' })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'Toronto - West', restaurants: [123, 456] }] })
  .meta({ ref: 'delivery-pool' })

export type DeliveryPool = z.infer<typeof DeliveryPoolSchema>

export const DeliveryPoolHoursSchema = z
  .object({
    friday: z.object({
      closed: z
        .boolean()
        .meta({ description: 'true if the pool is closed for the day' })
        .exactOptional(),
      poolTimes: z
        .array(
          z.object({
            endTime: z.string().meta({ description: 'pool end time for Friday (HH:mm)' }),
            startTime: z.string().meta({ description: 'pool start time for Friday (HH:mm)' }),
          }),
        )
        .meta({ description: 'pool start and end times for the day' }),
    }),
    monday: z.object({
      closed: z
        .boolean()
        .meta({ description: 'true if the pool is closed for the day' })
        .exactOptional(),
      poolTimes: z
        .array(
          z.object({
            endTime: z.string().meta({ description: 'pool end time for Monday (HH:mm)' }),
            startTime: z.string().meta({ description: 'pool start time for Monday (HH:mm)' }),
          }),
        )
        .meta({ description: 'pool start and end times for the day' }),
    }),
    saturday: z.object({
      closed: z
        .boolean()
        .meta({ description: 'true if the pool is closed for the day' })
        .exactOptional(),
      poolTimes: z
        .array(
          z.object({
            endTime: z.string().meta({ description: 'pool end time for Saturday (HH:mm)' }),
            startTime: z.string().meta({ description: 'pool start time for Saturday (HH:mm)' }),
          }),
        )
        .meta({ description: 'pool start and end times for the day' }),
    }),
    sunday: z.object({
      closed: z
        .boolean()
        .meta({ description: 'true if the pool is closed for the day' })
        .exactOptional(),
      poolTimes: z
        .array(
          z.object({
            endTime: z.string().meta({ description: 'pool end time for Sunday (HH:mm)' }),
            startTime: z.string().meta({ description: 'pool start time for Sunday (HH:mm)' }),
          }),
        )
        .meta({ description: 'pool start and end times for the day' }),
    }),
    thursday: z.object({
      closed: z
        .boolean()
        .meta({ description: 'true if the pool is closed for the day' })
        .exactOptional(),
      poolTimes: z
        .array(
          z.object({
            endTime: z.string().meta({ description: 'pool end time for Thursday (HH:mm)' }),
            startTime: z.string().meta({ description: 'pool start time for Thursday (HH:mm)' }),
          }),
        )
        .meta({ description: 'pool start and end times for the day' }),
    }),
    tuesday: z.object({
      closed: z
        .boolean()
        .meta({ description: 'true if the pool is closed for the day' })
        .exactOptional(),
      poolTimes: z
        .array(
          z.object({
            endTime: z.string().meta({ description: 'pool end time for Tuesday (HH:mm)' }),
            startTime: z.string().meta({ description: 'pool start time for Tuesday (HH:mm)' }),
          }),
        )
        .meta({ description: 'pool start and end times for the day' }),
    }),
    wednesday: z.object({
      closed: z
        .boolean()
        .meta({ description: 'true if the pool is closed for the day' })
        .exactOptional(),
      poolTimes: z
        .array(
          z.object({
            endTime: z.string().meta({ description: 'pool end time for Wednesday (HH:mm)' }),
            startTime: z.string().meta({ description: 'pool start time for Wednesday (HH:mm)' }),
          }),
        )
        .meta({ description: 'pool start and end times for the day' }),
    }),
  })
  .meta({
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
  })
  .meta({ ref: 'delivery-pool-hours' })

export type DeliveryPoolHours = z.infer<typeof DeliveryPoolHoursSchema>

export const DeliveryRestaurantslistSchema = z
  .object({
    restaurants: z
      .array(z.number())
      .meta({
        description: 'A list of Just Eat restaurant ids served by the pool.',
        examples: [[10202, 10203]],
      })
      .exactOptional(),
  })
  .meta({ ref: 'delivery-restaurantslist' })

export type DeliveryRestaurantslist = z.infer<typeof DeliveryRestaurantslistSchema>

export const DocumentContentTypeSchema = z
  .enum(['image/jpeg', 'image/png', 'application/pdf', 'application/msword'])
  .meta({
    description:
      'The content type of this document. Can be used by the client to display the file correctly',
  })
  .meta({ ref: 'documentContentType' })

export type DocumentContentType = z.infer<typeof DocumentContentTypeSchema>

export const DocumentMetadataSchema = z
  .object({
    contentType: DocumentContentTypeSchema.meta({
      description: 'Content type of the document',
    }).exactOptional(),
    dateAdded: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the document is added [YYYY-MM-DDThh:mm:ssZ (UTC)]' })
      .exactOptional(),
    documentKey: z
      .string()
      .meta({
        description:
          'Key of document being added. This is the s3 object key that you have already added',
        examples: ['images/signup/menu-1.jpg'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'documentMetadata' })

export type DocumentMetadata = z.infer<typeof DocumentMetadataSchema>

export const DocumentTypeSchema = z
  .enum(['Menu', 'PhotoId', 'AddressProof', 'FsaCertificate', 'Logo', 'OwnershipInfo', 'Shopfront'])
  .meta({ description: 'The type of the document' })
  .meta({ ref: 'documentType' })

export type DocumentType = z.infer<typeof DocumentTypeSchema>

export const DocumentSchema = z
  .object({
    documentMetadata: DocumentMetadataSchema.meta({
      description: 'Metadata of document being added',
    }).exactOptional(),
    documentType: DocumentTypeSchema.meta({
      description: 'Type of document being added',
    }).exactOptional(),
  })
  .meta({ ref: 'document' })

export type Document = z.infer<typeof DocumentSchema>

export const DocumentLinkResponseSchema = z
  .object({
    documentKey: z.string().meta({ description: 'The name of the document' }).exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'Headers that will be passed when calling S3' })
      .exactOptional(),
    href: z
      .string()
      .meta({
        description:
          'The signed URL for S3. It includes the random generated file name which is usually a GUID.',
      })
      .exactOptional(),
    method: z
      .enum(['GET', 'PUT', 'DELETE'])
      .meta({ description: 'The method the client should use when calling S3' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        headers: { 'x-amz-meta-documenttype': 'Menu', 'x-amz-server-side-encryption': 'AES256' },
        href: 'https://s3.eu-west-1.amazonaws.com/uk/restaurants/restaurantId/fileName?X-Amz-Expires=180',
      },
    ],
  })
  .meta({ ref: 'documentLinkResponse' })

export type DocumentLinkResponse = z.infer<typeof DocumentLinkResponseSchema>

export const DocumentRejectionTypeSchema = z
  .enum([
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
  .meta({ description: 'The rejection reason of a document' })
  .meta({ ref: 'documentRejectionType' })

export type DocumentRejectionType = z.infer<typeof DocumentRejectionTypeSchema>

export const DocumentReviewsSchema = z
  .object({
    rejectionReasons: z
      .array(
        z.object({
          comment: z.string().meta({ description: 'Any other review comments' }).exactOptional(),
          type: DocumentRejectionTypeSchema.exactOptional(),
        }),
      )
      .min(0)
      .max(10)
      .meta({ description: 'An array of rejection reasons' })
      .exactOptional(),
  })
  .meta({ ref: 'documentReviews' })

export type DocumentReviews = z.infer<typeof DocumentReviewsSchema>

export const DocumentStateSchema = z
  .enum([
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
  .meta({ description: 'The state of a document' })
  .meta({ ref: 'documentState' })

export type DocumentState = z.infer<typeof DocumentStateSchema>

export const DocumentStateUpdateSchema = z
  .object({
    documentState: DocumentStateSchema.meta({
      description: 'The new state of the document',
    }).exactOptional(),
  })
  .meta({ ref: 'documentStateUpdate' })

export type DocumentStateUpdate = z.infer<typeof DocumentStateUpdateSchema>

export const DriverLocationSchema = z
  .object({
    Location: LocationV2Schema.exactOptional(),
    OrderId: z.string().exactOptional(),
    TimeStamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'driver-location' })

export type DriverLocation = z.infer<typeof DriverLocationSchema>

export const DriverStatusSchema = z
  .object({
    DriverContactNumber: z.string().exactOptional(),
    DriverName: z.string().exactOptional(),
    EstimatedDeliveryTime: z.iso.datetime({ offset: true }).exactOptional(),
    EstimatedPickupTime: z.iso.datetime({ offset: true }).exactOptional(),
    Event: z
      .enum(['DriverAssigned', 'DriverAtRestaurant', 'OnItsWay', 'AtDeliveryAddress', 'Delivered'])
      .exactOptional(),
    OrderId: z.string().exactOptional(),
    TimeStamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'driver-status' })

export type DriverStatus = z.infer<typeof DriverStatusSchema>

export const EmailaddressSchema = z
  .object({
    EmailAddress: z
      .string()
      .meta({ description: 'An email address for an account.' })
      .exactOptional(),
  })
  .meta({ ref: 'emailaddress' })

export type Emailaddress = z.infer<typeof EmailaddressSchema>

export const EstimatedDeliveryTimeSchema = z
  .object({
    DurationInMinutes: z.string().exactOptional(),
    RestaurantReference: z.string().exactOptional(),
  })
  .meta({ ref: 'estimated-delivery-time' })

export type EstimatedDeliveryTime = z.infer<typeof EstimatedDeliveryTimeSchema>

export const EstimatedTimeSchema = z
  .object({
    bestGuess: z.string().meta({ description: 'Your best estimation (hh:mm:ss)' }).exactOptional(),
  })
  .meta({ examples: [{ bestGuess: '00:35:00' }] })
  .meta({ ref: 'estimated-time' })

export type EstimatedTime = z.infer<typeof EstimatedTimeSchema>

export const EtaEstimateSchema = z
  .object({
    bestGuess: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
      })
      .exactOptional(),
    estimatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'This is the time at which you are doing the estimation' })
      .exactOptional(),
  })
  .meta({ ref: 'eta-estimate' })

export type EtaEstimate = z.infer<typeof EtaEstimateSchema>

export const ExtensibleObjectSchema = z.any().meta({ ref: 'extensibleObject' })

export type ExtensibleObject = z.infer<typeof ExtensibleObjectSchema>

export const Fee2Schema = z
  .object({ Type: z.string().exactOptional(), Value: z.number().exactOptional() })
  .meta({ ref: 'fee' })

export type Fee2 = z.infer<typeof Fee2Schema>

export const FulfillmentSchema = z
  .object({
    Method: z.string().exactOptional(),
    PickupTime: z.iso.datetime({ offset: true }).exactOptional(),
    Table: z.string().exactOptional(),
  })
  .meta({ ref: 'fulfillment' })

export type Fulfillment = z.infer<typeof FulfillmentSchema>

export const FulfilmentV2Schema = z
  .object({
    DueAsap: z.boolean().meta({ description: 'If food should be delivered ASAP' }).exactOptional(),
    DueDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the customer expects the food. Time must be in the future' }),
    Method: z.enum(['Delivery', 'Collection']),
  })
  .meta({ examples: [{ DueAsap: false, DueDate: '2020-01-01T09:00:00.000Z', Method: 'Delivery' }] })
  .meta({ ref: 'fulfilment-v2' })

export type FulfilmentV2 = z.infer<typeof FulfilmentV2Schema>

export const HygieneSchemeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Denotes the type of hygiene scheme supported', examples: [1] })
  .meta({ ref: 'hygieneScheme' })

export type HygieneScheme = z.infer<typeof HygieneSchemeSchema>

export const HygieneScoreDetailSchema = z
  .object({
    hasPassed: z
      .boolean()
      .meta({ description: 'Represent if the restaurant has passed the hygiene score criteria' })
      .exactOptional(),
    maximumScore: z
      .union([z.number(), z.string(), z.object({})])
      .nullable()
      .meta({
        description:
          'Represent the maximum hygiene score that can be achieved. Based in the score type value, type of this field can be string or number of in future anything else',
      })
      .exactOptional(),
    requiredScore: z
      .union([z.number(), z.string(), z.object({})])
      .meta({
        description:
          'Represent the hygiene score required to pass hygiene criteria. Based in the score type value, type of this field can be string or number of in future anything else',
      })
      .exactOptional(),
    scheme: HygieneSchemeSchema.meta({
      description: 'Represent the hygiene scheme used by the restaurant',
    }).exactOptional(),
    score: z
      .union([z.number(), z.string(), z.object({})])
      .meta({
        description:
          'Represent the hygiene score achieved by restaurant. Based in the score type value, type of this field can be string or number of in future anything else',
      })
      .exactOptional(),
    scoreType: ScoreTypesSchema.meta({
      description:
        'Represent the type of score data. Value of this field will depend which hygiene method is supported by restaurant.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Details of hygiene rating experience score has contributed to get the segmentation status',
    examples: [
      { hasPassed: true, maximumScore: 5, requiredScore: 3, scheme: 1, score: 5, scoreType: 0 },
    ],
  })
  .meta({ ref: 'hygieneScoreDetail' })

export type HygieneScoreDetail = z.infer<typeof HygieneScoreDetailSchema>

export const InitialRestaurantRequestSchema = z
  .object({
    address: z
      .object({
        city: z
          .string()
          .meta({ description: 'The name of the city the restaurant is located' })
          .exactOptional(),
        lines: z
          .array(z.string())
          .min(1)
          .max(3)
          .meta({ description: 'The address lines the restaurant is located' })
          .exactOptional(),
        postalCode: z
          .string()
          .meta({ description: 'The post code the restaurant is located' })
          .exactOptional(),
      })
      .meta({ description: 'The address of the restaurant' }),
    name: z.string().meta({ description: 'The name of the restaurant' }),
    owner: z
      .object({
        emailAddress: z
          .string()
          .meta({ description: 'The email address of the restaurant owner' })
          .exactOptional(),
        familyName: z
          .string()
          .meta({ description: 'The last name of the restaurant owner' })
          .exactOptional(),
        givenName: z
          .string()
          .meta({ description: 'The first name of the restaurant owner' })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({ description: 'The phone number of the restaurant owner' })
          .exactOptional(),
      })
      .meta({ description: 'The owner of the restaurant' }),
  })
  .meta({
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
  })
  .meta({ ref: 'initialRestaurantRequest' })

export type InitialRestaurantRequest = z.infer<typeof InitialRestaurantRequestSchema>

type Item2Type = {
  Description?: string
  Items?: z.infer<typeof Item2Schema>[]
  OptionReference?: string
  Quantity?: number
  Reference?: string
}

export const Item2Schema: z.ZodType<Item2Type> = z
  .object({
    Description: z.string().exactOptional(),
    Items: z.array(z.lazy(() => Item2Schema)).exactOptional(),
    OptionReference: z.string().exactOptional(),
    Quantity: z.number().exactOptional(),
    Reference: z.string().exactOptional(),
  })
  .meta({ ref: 'item' })

export type Item2 = z.infer<typeof Item2Schema>

type ItemV2Type = {
  Items?: ItemV2Type[]
  Name?: string
  Quantity?: number
  Reference?: string
  UnitPrice?: number
}

export const ItemV2Schema: z.ZodType<ItemV2Type> = z
  .object({
    Items: z.array(z.lazy(() => ItemV2Schema)).exactOptional(),
    Name: z.string().exactOptional(),
    Quantity: z.int().exactOptional(),
    Reference: z.string().exactOptional(),
    UnitPrice: z.int().exactOptional(),
  })
  .meta({ ref: 'item-v2' })

export type ItemV2 = z.infer<typeof ItemV2Schema>

export const ItemsV2Schema = z
  .object({
    Items: z.array(ItemV2Schema).exactOptional(),
    Name: z.string(),
    Quantity: z.int().min(1),
    Reference: z.string().meta({ description: "The item's ID that you hold" }),
    TotalPrice: z.number().meta({ description: 'Price of this item x quantity and all sub items' }),
    UnitPrice: z.int().exactOptional(),
  })
  .meta({ ref: 'items-v2' })

export type ItemsV2 = z.infer<typeof ItemsV2Schema>

export const LateOrderCompensationOptionsSchema = z
  .array(LateOrderCompensationOptionSchema)
  .meta({ ref: 'late-order-compensation-options' })

export type LateOrderCompensationOptions = z.infer<typeof LateOrderCompensationOptionsSchema>

export const LateOrderCompensationQuery2Schema = z
  .object({
    compensationOptions: LateOrderCompensationOptionsSchema.meta({
      description: 'List of possible options for compensation',
    }).exactOptional(),
    orderId: z.string().meta({ description: 'Just Eat order identifier' }).exactOptional(),
    restaurantId: z
      .string()
      .meta({ description: 'Just Eat restaurant identifier' })
      .exactOptional(),
    tenant: z
      .string()
      .meta({ description: 'Tenant (Country) of order restaurant.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'late-order-compensation-query' })

export type LateOrderCompensationQuery2 = z.infer<typeof LateOrderCompensationQuery2Schema>

export const LateOrderQuerySchema = z
  .object({
    orderId: z.string().meta({ description: 'Just Eat order identifier' }).exactOptional(),
    restaurantId: z
      .string()
      .meta({ description: 'Just Eat restaurant identifier' })
      .exactOptional(),
    tenant: z
      .string()
      .meta({ description: 'Tenant (Country) of order restaurant.' })
      .exactOptional(),
  })
  .meta({ examples: [{ OrderId: 'wiej234idf09i29jijgf4', RestaurantId: '110230', Tenant: 'uk' }] })
  .meta({ ref: 'late-order-query' })

export type LateOrderQuery = z.infer<typeof LateOrderQuerySchema>

export const LinesV2Schema = z
  .object({
    LastCardDigits: z.string().exactOptional(),
    Paid: z.boolean().exactOptional(),
    ServiceFee: z.number().exactOptional(),
    Type: z.enum(['Cash', 'Card', 'AccountCredit', 'Voucher']),
    Value: z.number().exactOptional(),
  })
  .meta({ ref: 'lines-v2' })

export type LinesV2 = z.infer<typeof LinesV2Schema>

export const MenuIngestionCompleteSchema = z
  .object({
    correlationId: z
      .string()
      .meta({ description: 'The ID of the execution which has been completed' })
      .exactOptional(),
    fault: z
      .object({
        errors: z
          .array(
            z.object({
              code: z
                .string()
                .meta({ description: 'An alphanumeric code for the error' })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'A description of the error to help you resolve the issue' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Details of errors which caused the fault' })
          .exactOptional(),
        id: z.string().meta({ description: 'A unique ID for the fault' }).exactOptional(),
      })
      .meta({
        description:
          'Details of the fault which caused the menu ingestion to fail. This is only present if menu ingestion did not complete successfully',
      })
      .exactOptional(),
    restaurantId: z.string().meta({ description: 'The Just Eat restaurant ID' }).exactOptional(),
    result: z
      .enum(['success', 'fail'])
      .meta({ description: 'The result of the menu ingestion process' })
      .exactOptional(),
    tenant: z
      .enum(['au', 'dk', 'es', 'ie', 'it', 'no', 'uk', 'nz'])
      .meta({ description: 'Country code for the market the restaurant is in' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The ISO-8601 datetime at which the menu ingestion completed' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'menu-ingestion-complete' })

export type MenuIngestionComplete = z.infer<typeof MenuIngestionCompleteSchema>

export const ObjectSchema = z.object({}).meta({ ref: 'object' })

export type Object = z.infer<typeof ObjectSchema>

export const OnItsWayDetailsSchema = z
  .object({
    EstimatedArrivalTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the customer's address. In other words, it should not just contain the delivery time initially requested by Just Eat.",
        examples: ['2020-12-25T16:45:28.7537228+00:00'],
      })
      .exactOptional(),
    Location: LocationSchema.exactOptional(),
    TimeStampWithUtcOffset: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'This should represent the driver on its ways timestamp.',
        examples: ['2020-12-25T15:30:28.7537228+00:00'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'on-its-way-details' })

export type OnItsWayDetails = z.infer<typeof OnItsWayDetailsSchema>

export const OnItsWayPercentageSchema = z
  .object({
    hasPassed: z
      .boolean()
      .meta({ description: 'Represent if the restaurant has passed the on-its-way threshold' })
      .exactOptional(),
    requiredScore: z
      .number()
      .meta({
        description:
          'Represent the on its way percentage required to pass the on-its-way threshold',
      })
      .exactOptional(),
    score: z
      .number()
      .meta({ description: 'Represent the on-its-way percentage of restaurant' })
      .exactOptional(),
    scoreType: ScoreTypesSchema.meta({
      description:
        'Represent the type of score data. It would always be percentage (1) for on-its-way.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Details of how on its way experience score has contributed to get the segmentation status',
    examples: [{ hasPassed: true, requiredScore: 70, score: 84, scoreType: 1 }],
  })
  .meta({ ref: 'onItsWayPercentage' })

export type OnItsWayPercentage = z.infer<typeof OnItsWayPercentageSchema>

export const OrderAcceptRequestSchema = z
  .object({ TimeAcceptedFor: z.iso.datetime({ offset: true }).exactOptional() })
  .meta({ examples: [{ TimeAcceptedFor: '2018-03-10T14:45:28Z' }] })
  .meta({ ref: 'order-accept-request' })

export type OrderAcceptRequest = z.infer<typeof OrderAcceptRequestSchema>

export const OrderAcceptedSchema = z
  .object({
    AcceptedFor: z.iso.datetime({ offset: true }).exactOptional(),
    Event: z.string().exactOptional(),
    OrderId: z.string().exactOptional(),
  })
  .meta({
    examples: [{ AcceptedFor: '2018-03-10T14:45:28Z', Event: 'OrderAccepted', OrderId: '123456' }],
  })
  .meta({ ref: 'order-accepted' })

export type OrderAccepted = z.infer<typeof OrderAcceptedSchema>

export const OrderCancelRequestSchema = z
  .object({
    Message: z
      .string()
      .meta({ description: 'Reason why this order is being cancelled.' })
      .exactOptional(),
  })
  .meta({ examples: [{ Message: 'Customer requested the order to be cancelled' }] })
  .meta({ ref: 'order-cancel-request' })

export type OrderCancelRequest = z.infer<typeof OrderCancelRequestSchema>

export const OrderCancelled2Schema = z
  .object({
    Event: z.string().exactOptional(),
    OrderId: z.string().exactOptional(),
    Reason: z
      .enum([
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
      ])
      .meta({ description: 'The reason the order was cancelled.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Event: 'OrderCancelled',
        OrderId: 'ijdhpy7bdusgtc28bapspa',
        Reason: 'system_cancelled_other',
      },
    ],
  })
  .meta({ ref: 'order-cancelled' })

export type OrderCancelled2 = z.infer<typeof OrderCancelled2Schema>

export const OrderDueDateRequestSchema = z
  .object({
    DueDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The updated ETA for the order' })
      .exactOptional(),
  })
  .meta({ examples: [{ DueDate: '2019-12-25T14:45:28Z' }] })
  .meta({ ref: 'order-due-date-request' })

export type OrderDueDateRequest = z.infer<typeof OrderDueDateRequestSchema>

export const OrderReadyForPreparationSchema = z
  .object({
    Currency: z.string().exactOptional(),
    Customer: z
      .object({ Id: z.string().exactOptional(), Name: z.string().exactOptional() })
      .exactOptional(),
    CustomerNotes: z.record(z.string(), z.string()).exactOptional(),
    Fulfilment: z
      .object({
        Address: z
          .object({
            City: z.string().exactOptional(),
            Geolocation: LocationSchema.exactOptional(),
            Lines: z.array(z.string()).exactOptional(),
            PostalCode: z.string().exactOptional(),
          })
          .exactOptional(),
        CustomerDueAsap: z.boolean().exactOptional(),
        CustomerDueDate: z.iso.datetime({ offset: true }).exactOptional(),
        Method: z.enum(['Delivery', 'Collection']).exactOptional(),
        PhoneNumber: z.string().exactOptional(),
        PreparationTime: z.string().exactOptional(),
        PrepareFor: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
    IsTest: z.boolean().exactOptional(),
    Items: z.array(ItemV2Schema).exactOptional(),
    OrderId: z.string().exactOptional(),
    Payment: z
      .object({
        Lines: z
          .array(
            z.object({
              Paid: z.boolean().exactOptional(),
              Type: z.enum(['card', 'cash', 'credit', 'other']).exactOptional(),
              Value: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    PlacedDate: z.iso.datetime({ offset: true }).exactOptional(),
    PriceBreakdown: z
      .object({
        Discount: z.number().exactOptional(),
        Fees: z
          .object({
            Delivery: z.number().exactOptional(),
            Other: z.number().exactOptional(),
            ServiceCharge: z.number().exactOptional(),
          })
          .exactOptional(),
        Items: z.number().exactOptional(),
        Taxes: z.number().exactOptional(),
        Tips: z.number().exactOptional(),
      })
      .exactOptional(),
    Restaurant: z
      .object({
        Address: z
          .object({
            City: z.string().exactOptional(),
            Geolocation: LocationSchema.exactOptional(),
            Lines: z.array(z.string()).exactOptional(),
            PostalCode: z.string().exactOptional(),
          })
          .exactOptional(),
        Id: z.string().exactOptional(),
        Name: z.string().exactOptional(),
        PhoneNumber: z.string().exactOptional(),
        Reference: z.string().exactOptional(),
      })
      .exactOptional(),
    TotalPrice: z.number().exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'order-ready-for-preparation' })

export type OrderReadyForPreparation = z.infer<typeof OrderReadyForPreparationSchema>

export const OrderRejectRequestSchema = z
  .object({
    Message: z
      .string()
      .meta({ description: 'Reason why this order is being rejected.' })
      .exactOptional(),
  })
  .meta({ examples: [{ Message: 'Kitchen overloaded' }] })
  .meta({ ref: 'order-reject-request' })

export type OrderRejectRequest = z.infer<typeof OrderRejectRequestSchema>

export const OrderRejectedSchema = z
  .object({
    Event: z.string().exactOptional(),
    RejectedAt: z.iso.datetime({ offset: true }).exactOptional(),
    RejectedBy: z.string().exactOptional(),
    RejectedReason: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        Event: 'OrderRejected',
        RejectedAt: '2018-03-10T14:45:28Z',
        RejectedBy: '123456',
        RejectedReason: 'Kitchen overloaded',
      },
    ],
  })
  .meta({ ref: 'order-rejected' })

export type OrderRejected = z.infer<typeof OrderRejectedSchema>

export const PaymentSchema = z
  .object({
    CardCharges: z.number().exactOptional(),
    CashOnDelivery: z.boolean().exactOptional(),
    DeliveryCharge: z.number().exactOptional(),
    DriverTipValue: z.number().exactOptional(),
    Fees: z.array(Fee2Schema).exactOptional(),
    RestaurantTipValue: z.number().exactOptional(),
    Total: z.number().exactOptional(),
  })
  .meta({ ref: 'payment' })

export type Payment = z.infer<typeof PaymentSchema>

export const RestaurantDetailsSchema = z
  .object({
    Address: z.string(),
    City: z.string().exactOptional(),
    Email: z.string(),
    Id: z.int(),
    Location: LocationSchema,
    Name: z.string(),
    PhoneNumber: z.string().exactOptional(),
    Postcode: z.string().exactOptional(),
  })
  .meta({ ref: 'restaurant-details' })

export type RestaurantDetails = z.infer<typeof RestaurantDetailsSchema>

export const OrderRequestSchema = z
  .object({
    Basket: z.string(),
    Customer: CustomerSchema,
    CustomerNote: z.string().exactOptional(),
    DueDate: z.iso.datetime({ offset: true }),
    EventUpdateUri: z.string().exactOptional(),
    FriendlyOrderReference: z.string().exactOptional(),
    Fulfillment: FulfillmentSchema.exactOptional(),
    IsRds: z.boolean().exactOptional(),
    OrderReference: z.string(),
    PartnerName: z.string().exactOptional(),
    PartnerSubscriptionId: z.int(),
    Payment: PaymentSchema,
    PlacedDate: z.iso.datetime({ offset: true }),
    RestaurantDetails: RestaurantDetailsSchema,
    RestaurantReference: z.string().exactOptional(),
    TimeStampAccepted: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'order-request' })

export type OrderRequest = z.infer<typeof OrderRequestSchema>

export const TaxV2Schema = z
  .object({ Percentage: z.number(), Type: z.string(), Value: z.number() })
  .meta({ ref: 'tax-v2' })

export type TaxV2 = z.infer<typeof TaxV2Schema>

export const PaymentV2Schema = z
  .object({
    Fees: z.array(Fee2Schema).exactOptional(),
    Lines: z.array(LinesV2Schema),
    PaidDate: z.iso.datetime({ offset: true }).exactOptional(),
    Taxes: z.array(TaxV2Schema).exactOptional(),
    Tips: z.array(Fee2Schema).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'payment-v2' })

export type PaymentV2 = z.infer<typeof PaymentV2Schema>

export const RestaurantV2Schema = z
  .xor([
    z.object({ Id: z.int().meta({ description: 'Our restaurant ID' }).exactOptional() }),
    z.object({
      Reference: z
        .string()
        .meta({
          description: 'If we hold a mapping for your restaurant IDs to ours - use your ID here',
        })
        .exactOptional(),
    }),
  ])
  .meta({ ref: 'restaurant-v2' })

export type RestaurantV2 = z.infer<typeof RestaurantV2Schema>

export const OrderRequestV2Schema = z
  .object({
    Customer: CustomerV2Schema,
    CustomerNotes: z
      .object({
        NoteForDelivery: z.string().exactOptional(),
        NoteForRestaurant: z.string().exactOptional(),
      })
      .meta({ examples: [{ NoteForDelivery: 'Red door', NoteForRestaurant: 'Make it spicy' }] })
      .exactOptional(),
    FriendlyOrderReference: z.string().exactOptional(),
    Fulfilment: FulfilmentV2Schema,
    IsTest: z.boolean().exactOptional(),
    Items: z.array(ItemsV2Schema),
    OrderReference: z.string(),
    Payment: PaymentV2Schema,
    Restaurant: RestaurantV2Schema,
    TotalPrice: z.number(),
  })
  .meta({ ref: 'order-request-v2' })

export type OrderRequestV2 = z.infer<typeof OrderRequestV2Schema>

export const OrderStatusRequestSchema = z
  .object({
    Data: z.record(z.string(), z.string()).exactOptional(),
    Message: z.string().exactOptional(),
    Status: z
      .enum(['InKitchen', 'FailedToSendToKitchen', 'Accepted', 'Rejected'])
      .meta({ description: 'The requested new state of the order' }),
    TimeAcceptedFor: z.iso.datetime({ offset: true }).exactOptional(),
    TimeStamp: z.iso.datetime({ offset: true }),
  })
  .meta({ examples: [{ Status: 'Accepted', TimeStamp: '2018-03-10T14:45:28Z' }] })
  .meta({ ref: 'order-status-request' })

export type OrderStatusRequest = z.infer<typeof OrderStatusRequestSchema>

export const OrderTimeUpdatedSchema = z
  .object({
    dayOfWeek: z
      .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
      .meta({ description: 'The day of the week that has been updated.' })
      .exactOptional(),
    lowerBoundMinutes: z
      .int32()
      .meta({ description: 'Order time lower bound value, in minutes.' })
      .exactOptional(),
    restaurantId: z.string().meta({ description: 'The Just Eat restaurant ID' }).exactOptional(),
    serviceType: z
      .enum(['Delivery', 'Collection'])
      .meta({ description: 'Service type of the order time.' })
      .exactOptional(),
    upperBoundMinutes: z
      .int32()
      .meta({ description: 'Order time upper bound value, in minutes.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        dayOfWeek: 'Monday',
        lowerBoundMinutes: 35,
        restaurantId: '123456',
        serviceType: 'Delivery',
        upperBoundMinutes: 50,
      },
    ],
  })
  .meta({ ref: 'order-time-updated' })

export type OrderTimeUpdated = z.infer<typeof OrderTimeUpdatedSchema>

export const OrderScoreDetailSchema = z
  .object({
    hasPassed: z
      .boolean()
      .meta({ description: 'Represent if the restaurant has passed the order score criteria' })
      .exactOptional(),
    maximumScore: z
      .number()
      .meta({
        description: 'Represent the maximum order score that can be achieved by the restaurant',
      })
      .exactOptional(),
    requiredScore: z
      .number()
      .meta({ description: 'Represent the order score required to pass the order score criteria' })
      .exactOptional(),
    score: z
      .number()
      .meta({ description: 'Represent the order score achieved by the restaurant' })
      .exactOptional(),
    scoreType: ScoreTypesSchema.meta({
      description:
        'Represent the type of score data. It would always be number (0) customer experience score.',
    }).exactOptional(),
  })
  .meta({
    description: 'Details of how order score has contributed to get the segmentation status',
    examples: [{ hasPassed: true, maximumScore: 50, requiredScore: 20, score: 48, scoreType: 0 }],
  })
  .meta({ ref: 'orderScoreDetail' })

export type OrderScoreDetail = z.infer<typeof OrderScoreDetailSchema>

export const OrderTimeSchema = z
  .object({
    dayOfWeek: z
      .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
      .meta({ description: 'Day of week for order time' })
      .exactOptional(),
    lowerBoundMinutes: z
      .int32()
      .meta({ description: 'Order time lower bound value, in minutes.' })
      .exactOptional(),
    serviceType: z
      .enum(['Delivery', 'Collection'])
      .meta({ description: 'Service type of the order time' })
      .exactOptional(),
    upperBoundMinutes: z
      .int32()
      .meta({ description: 'Order time upper bound value, in minutes.' })
      .exactOptional(),
  })
  .meta({
    description: 'The object representing order time entry',
    examples: [
      {
        dayOfWeek: 'Monday',
        lowerBoundMinutes: 35,
        serviceType: 'Delivery',
        upperBoundMinutes: 50,
      },
    ],
  })
  .meta({ ref: 'orderTime' })

export type OrderTime = z.infer<typeof OrderTimeSchema>

export const PartnerRestaurantTemporaryOfflineStatusSchema = z
  .object({
    Message: z.string().exactOptional(),
    Status: z.enum(['TempOffline', 'ClosedToday', 'None']).exactOptional(),
  })
  .meta({ examples: [{ Message: 'Too busy', Status: 'TempOffline' }] })
  .meta({ ref: 'partner-restaurant-temporary-offline-status' })

export type PartnerRestaurantTemporaryOfflineStatus = z.infer<
  typeof PartnerRestaurantTemporaryOfflineStatusSchema
>

export const PasswordSchema = z
  .object({
    Password: z
      .string()
      .meta({ description: 'A password for a consumers account.' })
      .exactOptional(),
  })
  .meta({ ref: 'password' })

export type Password = z.infer<typeof PasswordSchema>

export const PatchDeliveryPoolSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the pool, used by operations teams, in reports, etc.' })
      .exactOptional(),
    restaurants: z
      .array(z.number())
      .meta({ description: 'A list of Just Eat restaurant ids served by the delivery pool.' })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'Toronto - North' }] })
  .meta({ ref: 'patch-delivery-pool' })

export type PatchDeliveryPool = z.infer<typeof PatchDeliveryPoolSchema>

export const ProductIdListSchema = z
  .array(z.string().meta({ description: 'Array of partner product identifiers' }))
  .meta({ ref: 'product-id-list' })

export type ProductIdList = z.infer<typeof ProductIdListSchema>

export const ReadyForPickupSchema = z
  .object({
    Event: z.literal('Ready for pickup').exactOptional(),
    Timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'ready-for-pickup' })

export type ReadyForPickup = z.infer<typeof ReadyForPickupSchema>

export const ResolveAttemptedDeliveryCancelSchema = z
  .object({
    ReasonCode: z
      .enum([
        'new_address_not_within_area',
        'unable_to_reprepare',
        'driver_not_available',
        'area_unsafe',
        'customer_doesnt_want_anymore',
      ])
      .meta({ description: 'The reason the order has been cancelled' })
      .exactOptional(),
  })
  .meta({ examples: [{ ReasonCode: 'new_address_not_within_area' }] })
  .meta({ ref: 'resolve-attempted-delivery-cancel' })

export type ResolveAttemptedDeliveryCancel = z.infer<typeof ResolveAttemptedDeliveryCancelSchema>

export const ResolveAttemptedDeliveryRedeliverSchema = z
  .object({
    NewDueDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Updated due date for delivery of the order' })
      .exactOptional(),
    Status: z
      .enum(['driver_at_address', 'repreparing'])
      .meta({ description: 'The current status of the order' })
      .exactOptional(),
  })
  .meta({ examples: [{ NewDueDate: '2018-03-10T14:45:28Z', Status: 'driver_at_address' }] })
  .meta({ ref: 'resolve-attempted-delivery-redeliver' })

export type ResolveAttemptedDeliveryRedeliver = z.infer<
  typeof ResolveAttemptedDeliveryRedeliverSchema
>

export const RestaurantSchema = z
  .object({
    address: z
      .object({
        city: z
          .string()
          .meta({ description: 'The name of the city the restaurant is located' })
          .exactOptional(),
        lines: z
          .array(z.string())
          .min(1)
          .max(3)
          .meta({ description: 'The address lines the restaurant is located' })
          .exactOptional(),
        postalCode: z
          .string()
          .meta({ description: 'The post code the restaurant is located' })
          .exactOptional(),
      })
      .meta({ description: 'The address of the restaurant' })
      .exactOptional(),
    applicationMetadata: z
      .object({
        applicationType: z
          .enum(['Unknown', 'Standard', 'NonStandard'])
          .nullable()
          .meta({ description: 'The type of sign up application i.e. Standard, Non-Standard.' })
          .exactOptional(),
        occupancyType: z
          .enum([
            'Unknown',
            'Single',
            'MultipleBusinessSingleOwnership',
            'MultipleBusinessMultipleOwnership',
            'Other',
          ])
          .nullable()
          .meta({
            description:
              'The nature of occupancy that restaurant is using e.g Single, Multiple businesses under one ownership, Multiple businesses under multiple ownership etc...',
          })
          .exactOptional(),
        premiseType: z
          .enum([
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
          ])
          .nullable()
          .meta({
            description:
              'The type of premises that restaurant is using e.g Pub, Hotel, Stall etc...',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Extra information about the restaurant, like the premises and ownership status',
      })
      .exactOptional(),
    applicationState: ApplicationStateSchema.meta({
      description: 'The current application state of the restaurant',
    }).exactOptional(),
    bankDetails: z
      .object({
        accountHolderName: z
          .string()
          .meta({ description: 'The name on the bank account' })
          .exactOptional(),
        bankAccountNumber: z
          .string()
          .meta({ description: 'The bank account number' })
          .exactOptional(),
        bankName: z.string().meta({ description: 'The name of the bank' }).exactOptional(),
        bankSortCode: z.string().meta({ description: 'The sort code' }).exactOptional(),
      })
      .meta({ description: 'Account holder information for the restaurant' })
      .exactOptional(),
    createdDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the restaurant was created [YYYY-MM-DDThh:mm:ssZ (UTC)]' })
      .exactOptional(),
    fulfilment: z
      .object({
        type: z
          .enum(['DeliveryAndCollection', 'CollectionOnly', 'JustEatDelivery'])
          .meta({ description: 'The delivery type of the restaurant' })
          .exactOptional(),
      })
      .meta({ description: 'The delivery type of the restaurant' })
      .exactOptional(),
    hygiene: z
      .object({ rating: z.string().meta({ description: 'The rating score' }).exactOptional() })
      .meta({ description: 'The food hygiene rating for the restaurant' })
      .exactOptional(),
    lastUpdatedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the restaurant was last updated [YYYY-MM-DDThh:mm:ssZ (UTC)]' })
      .exactOptional(),
    menu: z
      .object({
        requestedCuisines: z
          .array(z.string())
          .min(1)
          .max(2)
          .meta({ description: 'The restaurant cuisines' })
          .exactOptional(),
      })
      .meta({ description: 'The restaurant menu' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the restaurant' }).exactOptional(),
    owner: z
      .object({
        emailAddress: z
          .string()
          .meta({ description: 'The email address of the restaurant owner' })
          .exactOptional(),
        familyName: z
          .string()
          .meta({ description: 'The last name of the restaurant owner' })
          .exactOptional(),
        givenName: z
          .string()
          .meta({ description: 'The first name of the restaurant owner' })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({ description: 'The phone number of the restaurant owner' })
          .exactOptional(),
      })
      .meta({ description: 'The restaurant owner' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'restaurant' })

export type Restaurant = z.infer<typeof RestaurantSchema>

export const RestaurantDetailsUpdatedSchema = z
  .object({
    event: z.literal('RestaurantUpdated').exactOptional(),
    restaurants: z
      .array(
        z.object({
          city: z.string().exactOptional(),
          firstLine: z.string().exactOptional(),
          id: z.number().meta({ description: 'The JUST EAT restaurant id' }).exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          name: z.string().exactOptional(),
          postcode: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    tenant: z
      .string()
      .meta({ description: 'The country the restaurant(s) exists in' })
      .exactOptional(),
  })
  .meta({ ref: 'restaurant-details-updated' })

export type RestaurantDetailsUpdated = z.infer<typeof RestaurantDetailsUpdatedSchema>

export const RestaurantHoursChangedSchema = z
  .object({
    Event: z.literal('OpenHoursForRestaurantChanged').exactOptional(),
    OpenHours: z
      .array(
        z.object({
          CloseTime: z
            .string()
            .meta({
              description:
                'The close time (HH:mm) (Wide clock, i.e. if before start it is following day)',
            })
            .exactOptional(),
          Closed: z
            .boolean()
            .meta({ description: 'The restaurant is closed for the day' })
            .exactOptional(),
          DayOfWeek: z
            .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
            .meta({ description: 'The day of the week the times are for.' })
            .exactOptional(),
          OpenTime: z.string().meta({ description: 'The open time (HH:mm)' }).exactOptional(),
        }),
      )
      .exactOptional(),
    RestaurantReference: z
      .string()
      .meta({ description: 'The JUST EAT Restaurant Id' })
      .exactOptional(),
    Tenant: z
      .string()
      .meta({ description: 'The country the restaurant exists in' })
      .exactOptional(),
  })
  .meta({ ref: 'restaurant-hours-changed' })

export type RestaurantHoursChanged = z.infer<typeof RestaurantHoursChangedSchema>

export const RestaurantInformationUpdatedSchema = z
  .object({
    RestaurantInformationUpdated: z
      .object({
        RestaurantId: z
          .string()
          .meta({ description: 'The JUST EAT Restaurant Id' })
          .exactOptional(),
        RestaurantInfo: z
          .object({
            address: z
              .object({
                city: z.string().exactOptional(),
                firstLine: z.string().exactOptional(),
                location: z
                  .object({ lat: z.number().exactOptional(), lng: z.number().exactOptional() })
                  .exactOptional(),
                postcode: z.string().exactOptional(),
              })
              .exactOptional(),
            allergenPhoneNumber: z.string().exactOptional(),
            allergenUrl: z.string().exactOptional(),
            alternativeOwnerName: z.string().exactOptional(),
            alternativeOwnerNumber: z.string().exactOptional(),
            brandName: z.string().exactOptional(),
            companyNo: z.string().exactOptional(),
            email: z.string().exactOptional(),
            id: z.int().exactOptional(),
            legalName: z.string().exactOptional(),
            logoUrl: z.string().exactOptional(),
            mobileNumber: z.string().exactOptional(),
            name: z.string().exactOptional(),
            openingClosingTimes: z
              .object({
                fridayClosed: z.boolean().exactOptional(),
                fridayClosingTimeOfDay: z.string().exactOptional(),
                fridayOpeningTimeOfDay: z.string().exactOptional(),
                mondayClosed: z.boolean().exactOptional(),
                mondayClosingTimeOfDay: z.string().exactOptional(),
                mondayOpeningTimeOfDay: z.string().exactOptional(),
                saturdayClosed: z.boolean().exactOptional(),
                saturdayClosingTimeOfDay: z.string().exactOptional(),
                saturdayOpeningTimeOfDay: z.string().exactOptional(),
                sundayClosed: z.boolean().exactOptional(),
                sundayClosingTimeOfDay: z.string().exactOptional(),
                sundayOpeningTimeOfDay: z.string().exactOptional(),
                thursdayClosed: z.boolean().exactOptional(),
                thursdayClosingTimeOfDay: z.string().exactOptional(),
                thursdayOpeningTimeOfDay: z.string().exactOptional(),
                tuesdayClosed: z.boolean().exactOptional(),
                tuesdayClosingTimeOfDay: z.string().exactOptional(),
                tuesdayOpeningTimeOfDay: z.string().exactOptional(),
                wednesdayClosed: z.boolean().exactOptional(),
                wednesdayClosingTimeOfDay: z.string().exactOptional(),
                wednesdayOpeningTimeOfDay: z.string().exactOptional(),
              })
              .exactOptional(),
            ownerName: z.string().exactOptional(),
            phoneNumber: z.string().exactOptional(),
            seoName: z.string().exactOptional(),
            signupReference: z.string().exactOptional(),
          })
          .exactOptional(),
        Tenant: z
          .string()
          .meta({ description: 'The country the restaurant exists in' })
          .exactOptional(),
      })
      .exactOptional(),
    event: z.literal('RestaurantInformationUpdated').exactOptional(),
  })
  .meta({ ref: 'restaurant-information-updated' })

export type RestaurantInformationUpdated = z.infer<typeof RestaurantInformationUpdatedSchema>

export const RestaurantOfflineStatus2Schema = z
  .object({
    Event: z.literal('RestaurantOfflineStatus').exactOptional(),
    RestaurantOfflineStatus: RestaurantOfflineStatusSchema.exactOptional(),
    RestaurantReference: z
      .string()
      .meta({ description: 'The JUST EAT Restaurant Id' })
      .exactOptional(),
  })
  .meta({ ref: 'restaurant-offline-status' })

export type RestaurantOfflineStatus2 = z.infer<typeof RestaurantOfflineStatus2Schema>

export const RestaurantStatusSchema = z
  .object({
    Event: z.literal('RestaurantStatusChange').exactOptional(),
    Message: z
      .string()
      .meta({
        description:
          'This field should not be used but has been left in the callback for backwards compatibility purposes',
        deprecated: true,
      })
      .exactOptional(),
    RestaurantReference: z
      .string()
      .meta({ description: 'The JUST EAT Restaurant Id' })
      .exactOptional(),
    Status: z.enum(['online', 'offline']).exactOptional(),
  })
  .meta({ ref: 'restaurant-status' })

export type RestaurantStatus = z.infer<typeof RestaurantStatusSchema>

export const RestaurantEmailAddressSchema = z
  .object({
    emailAddress: z
      .string()
      .meta({
        description: 'The email address of the restaurant that the login link will be sent to',
      })
      .exactOptional(),
  })
  .meta({ ref: 'restaurantEmailAddress' })

export type RestaurantEmailAddress = z.infer<typeof RestaurantEmailAddressSchema>

export const SearchAddressSchema = z
  .object({
    City: z.string().meta({ description: 'City the restaurant is in' }).exactOptional(),
    FirstLine: z
      .string()
      .meta({ description: "First line of the restaurant's address" })
      .exactOptional(),
    Latitude: z.number().meta({ description: 'Latitude of the restaurant' }).exactOptional(),
    Longitude: z.number().meta({ description: 'Longitude of the restaurant' }).exactOptional(),
    Postcode: z.string().meta({ description: 'Postcode of the restaurant' }).exactOptional(),
  })
  .meta({ description: 'The address of the restaurant' })
  .meta({ ref: 'search-address' })

export type SearchAddress = z.infer<typeof SearchAddressSchema>

export const SearchRestaurant2Schema = z
  .object({
    Address: SearchAddressSchema.meta({ description: "The restaurant's address" }).exactOptional(),
    DeliveryEtaMinutes: DeliveryEtaMinutesSchema.meta({
      description: 'Information about the approximate delivery time',
    }).exactOptional(),
    DriveDistance: z
      .number()
      .meta({ description: 'The distance to drive from restaurant to delivery location in miles' })
      .exactOptional(),
    DriveInfoCalculated: z
      .boolean()
      .meta({ description: 'Flag indicating that the driving information has been calculated' })
      .exactOptional(),
    Id: z.number().meta({ description: 'The id of the restaurant' }).exactOptional(),
    IsOpenNowForDelivery: z
      .boolean()
      .meta({ description: 'Indicates the restaurant is now open for delivery' })
      .exactOptional(),
    Name: z.string().meta({ description: 'The name of the restaurant' }).exactOptional(),
    UniqueName: z
      .string()
      .meta({ description: 'The unique name of the restaurant on Just Eat' })
      .exactOptional(),
    Url: z.string().meta({ description: "The URL of the restaurant's menu page" }).exactOptional(),
  })
  .meta({ ref: 'search-restaurant' })

export type SearchRestaurant2 = z.infer<typeof SearchRestaurant2Schema>

export const SearchRestaurantsSchema = z
  .object({
    Restaurants: z
      .array(SearchRestaurant2Schema)
      .meta({ description: 'A list of restaurants matching the search criteria' })
      .exactOptional(),
  })
  .meta({ ref: 'search-restaurants' })

export type SearchRestaurants = z.infer<typeof SearchRestaurantsSchema>

export const SegmentationHistorySchema = z
  .object({
    dateAssessed: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time when the segmentation assessment was made' })
      .exactOptional(),
    hasLocalLegendCriteriaBeenMet: z
      .boolean()
      .meta({
        description:
          'Represents if the restaurant achieved local legend status at that point or not',
      })
      .exactOptional(),
    status: AssessmentStatusTypesSchema.meta({
      description: 'The segmentation status for restaurant',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents list of last four segmentation statuses, sorted reverse chronologically by assessment date.',
    examples: [
      { dateAssessed: '2019-12-31T00:00:00Z', hasLocalLegendCriteriaBeenMet: true, status: 1 },
    ],
  })
  .meta({ ref: 'segmentationHistory' })

export type SegmentationHistory = z.infer<typeof SegmentationHistorySchema>

export const SegmentationHistoryListSchema = z
  .array(SegmentationHistorySchema)
  .meta({
    description:
      'Represents list of last four segmentation statuses, sorted reverse chronologically by assessment date.',
  })
  .meta({ ref: 'segmentationHistoryList' })

export type SegmentationHistoryList = z.infer<typeof SegmentationHistoryListSchema>

export const SegmentationStatusDetailSchema = z
  .object({
    customerExperienceScore: CustomerExperienceScoreDetailSchema.meta({
      description:
        'Details of how customer experience score has contributed to get the segmentation status',
    }).exactOptional(),
    hygiene: HygieneScoreDetailSchema.meta({
      description:
        'Details of hygiene rating experience score has contributed to get the segmentation status',
    }).exactOptional(),
    onItsWayPercentage: OnItsWayPercentageSchema.meta({
      description:
        'Details of how on its way experience score has contributed to get the segmentation status',
    }).exactOptional(),
    orderScore: OrderScoreDetailSchema.meta({
      description: 'Details of how order score has contributed to get the segmentation status',
    }).exactOptional(),
  })
  .meta({ description: 'Represent the details of segmentation status sub-scores' })
  .meta({ ref: 'segmentationStatusDetail' })

export type SegmentationStatusDetail = z.infer<typeof SegmentationStatusDetailSchema>

export const SegmentationStatusSchema = z
  .object({
    details: SegmentationStatusDetailSchema.meta({
      description: 'Represent the details of segmentation status',
    }).exactOptional(),
    id: z.number().meta({ description: 'The JUST EAT restaurant id' }).exactOptional(),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of last status change' })
      .exactOptional(),
    status: AssessmentStatusTypesSchema.meta({
      description: 'The segmentation status for restaurant',
    }).exactOptional(),
  })
  .meta({ ref: 'segmentationStatus' })

export type SegmentationStatus = z.infer<typeof SegmentationStatusSchema>

export const SendToPosFailedSchema = z
  .object({ OrderId: z.string().exactOptional() })
  .meta({ ref: 'send-to-pos-failed' })

export type SendToPosFailed = z.infer<typeof SendToPosFailedSchema>

export const SupportRequest2Schema = z
  .object({
    body: z.string().meta({ description: 'Detail of the request' }).exactOptional(),
    orderid: z
      .string()
      .meta({ description: 'The id of the order this request relates to' })
      .exactOptional(),
    subject: z.string().meta({ description: 'What is this request about?' }).exactOptional(),
  })
  .meta({ ref: 'supportRequest' })

export type SupportRequest2 = z.infer<typeof SupportRequest2Schema>

export const TenantsSchema = z
  .enum(['au', 'ca', 'dk', 'es', 'ie', 'it', 'nz', 'uk'])
  .meta({ ref: 'tenants' })

export type Tenants = z.infer<typeof TenantsSchema>

export const UpdateOrderTimeRequest2Schema = z
  .object({
    lowerBoundMinutes: z
      .int32()
      .meta({ description: 'Order time lower bound value, in minutes.' })
      .exactOptional(),
    upperBoundMinutes: z
      .int32()
      .meta({ description: 'Order time upper bound value, in minutes.' })
      .exactOptional(),
  })
  .meta({
    description: 'Request object for order time update',
    examples: [{ lowerBoundMinutes: 35, upperBoundMinutes: 50 }],
  })
  .meta({ ref: 'updateOrderTimeRequest' })

export type UpdateOrderTimeRequest2 = z.infer<typeof UpdateOrderTimeRequest2Schema>

export const ExpiresAfterHeaderSchema = resolver(z.iso.datetime({ offset: true }))
export const RetryAfterHeaderSchema = resolver(z.string())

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
