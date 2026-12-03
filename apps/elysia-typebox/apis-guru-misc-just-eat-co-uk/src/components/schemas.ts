import { t } from 'elysia'

export const _400ConnectTokenResponseSchema = t.Object({
  error: t.Optional(t.String({ description: 'A description of the error that occurred.' })),
})

export const _400CourierSyncErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Invalid Request', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Invalid Request', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _400LiveMetricsErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Invalid Request', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Invalid Request', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _400MarketplaceRankingErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Invalid Request', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Invalid Request', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _400ZoneProfileErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Invalid Request', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Invalid Request', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _401CourierSyncErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Unauthorized Request', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Unauthorized Request', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _401LiveMetricsErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Unauthorized Request', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Unauthorized Request', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _401MarketplaceRankingErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Unauthorized Request', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Unauthorized Request', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _401ZoneProfileErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Unauthorized Request', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Unauthorized Request', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _404CourierSyncErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Courier Sync not found', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Courier Sync not found', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _404LiveMetricsErrorResponseSchema = t.Object(
  {
    error: t.Optional(
      t.String({ example: 'Live Metrics not found for delivery zone', description: 'Error Title' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Live Metrics not found for delivery zone',
        description: 'Error Message Text',
      }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _404MarketplaceRankingErrorResponseSchema = t.Object(
  {
    error: t.Optional(
      t.String({ example: 'Marketplace Ranking Settings not found', description: 'Error Title' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Marketplace Ranking Settings not found',
        description: 'Error Message Text',
      }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _404ZoneProfileErrorResponseSchema = t.Object(
  {
    error: t.Optional(
      t.String({ example: 'Zone Profile Settings not found', description: 'Error Title' }),
    ),
    message: t.Optional(
      t.String({ example: 'Zone Profile Settings not found', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _4XXErrorSchemaSchema = t.Object(
  {
    fault: t.Optional(
      t.Object({
        errors: t.Optional(
          t.Array(
            t.Object({
              description: t.Optional(
                t.String({
                  description:
                    'Specific details about the error that may assist you in resolving the issue',
                }),
              ),
              errorCode: t.Optional(
                t.String({
                  description:
                    'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                }),
              ),
            }),
          ),
        ),
        faultId: t.String({
          description:
            'A value that helps identify this response back to logs, so we can easily find this specific fault',
        }),
        traceId: t.Optional(
          t.String({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
          }),
        ),
      }),
    ),
  },
  { description: 'A HTTP 4xx error response' },
)

export const _500CourierSyncErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Internal Server Error', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Internal Server Error', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _500ErrorSchemaSchema = t.Object(
  {
    fault: t.Optional(
      t.Object({
        errors: t.Optional(
          t.Array(
            t.Object({
              description: t.Optional(
                t.Literal('Internal Server Error', {
                  description:
                    'If returned, the only value returned will be Internal Server Error"',
                }),
              ),
            }),
          ),
        ),
        faultId: t.String({
          description:
            'A value that helps identify this response back to logs, so we can easily find this specific fault',
        }),
        traceId: t.Optional(
          t.String({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
          }),
        ),
      }),
    ),
  },
  { description: 'A HTTP 500 error response' },
)

export const _500LiveMetricsErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Internal Server Error', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Internal Server Error', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _500MarketplaceRankingErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Internal Server Error', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Internal Server Error', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _500ZoneProfileErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Internal Server Error', description: 'Error Title' })),
    message: t.Optional(
      t.String({ example: 'Internal Server Error', description: 'Error Message Text' }),
    ),
  },
  { description: 'The error object returned when an operation fails' },
)

export const _5XXErrorSchemaSchema = t.Object(
  {
    fault: t.Optional(
      t.Object(
        {
          errors: t.Optional(
            t.Array(
              t.Object({
                description: t.Optional(
                  t.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue',
                  }),
                ),
                errorCode: t.Optional(
                  t.String({
                    description:
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                  }),
                ),
              }),
              { description: 'The list of errors.' },
            ),
          ),
          faultId: t.String({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault',
          }),
          traceId: t.Optional(
            t.String({
              description:
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
            }),
          ),
        },
        { description: 'An object representing the nature of the failure.' },
      ),
    ),
  },
  { description: 'A HTTP 5xx error response' },
)

export const AccountBalanceResponseSchema = t.Object({
  value: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ActiveConsumerOfferSchema = t.Object(
  {
    Type: t.String({ description: 'Contains the offer data type name' }),
    offerId: t.String({ description: 'Unique Identifier for Offer' }),
  },
  { additionalProperties: false },
)

export const PercentSchema = t.Intersect([
  ActiveConsumerOfferSchema,
  t.Object(
    {
      amount: t.Optional(
        t.Number({ format: 'decimal', description: 'The percentage value discount' }),
      ),
      maxQualifyingValue: t.Optional(
        t.Number({
          format: 'decimal',
          description: 'The maximum order value required to be eligible for the offer',
        }),
      ),
      qualifyingValue: t.Optional(
        t.Number({
          format: 'decimal',
          description: 'The minimum order value required to be eligible for the Offer',
        }),
      ),
    },
    { additionalProperties: false },
  ),
])

export const ActiveConsumerOffersByRestaurantSchema = t.Object(
  {
    offers: t.Optional(
      t.Union([
        t.Array(t.Union([ActiveConsumerOfferSchema, PercentSchema]), {
          description: 'A Collection of Active Offers for `RestaurantId`',
        }),
        t.Null(),
      ]),
    ),
    restaurantId: t.Optional(
      t.Union([
        t.String({
          example: '1234567ds',
          description: 'The `RestaurantId` applicable to the Offer',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const ActiveConsumerOffersRequestSchema = t.Object(
  {
    applicableDateTimeUtc: t.Optional(
      t.Union([
        t.Date({
          description:
            'This is to support the basket use case, where\nan Offer may be active and displayed in Search or Menu\nbut could become inactive by the time the consumer\ncompletes the order.',
        }),
        t.Null(),
      ]),
    ),
    consumerId: t.Optional(t.Union([t.String({ description: 'Global Consumer Id' }), t.Null()])),
    restaurantIds: t.Array(t.String(), {
      minItems: 1,
      description:
        'The identifiers of the restaurants. Allows offers to be returned for many restaurants.',
    }),
  },
  {
    additionalProperties: false,
    example: {
      applicableDateTimeUtc: '2021-01-20T19:35:13.643Z',
      consumerId: '1050450174',
      restaurantIds: ['12879', '450174'],
    },
  },
)

export const ActiveConsumerOffersResponseSchema = t.Object(
  {
    activeConsumerOffersByRestaurants: t.Optional(
      t.Union([
        t.Array(ActiveConsumerOffersByRestaurantSchema, {
          description: 'A Collection of Active Offers by Restaurant',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const AddCommentToTicketModelSchema = t.Object(
  {
    description: t.String({
      example: 'Happy to help!',
      description: 'Comment to add to the ticket.',
    }),
    externalId: t.String({
      example: 'slack:1',
      description: 'Scoober job reference, or similar ID used by Scoober to identify this ticket.',
    }),
    requesterEmail: t.Optional(
      t.Union([
        t.String({
          example: 'requester@scoober.com',
          description: 'E-Mail address of the ticket requester.',
        }),
        t.Null(),
      ]),
    ),
    responseUrl: t.String({
      example: 'https://zenbox-api.bob.external.tkwy-staging.io/ticket/reply/response',
      description: 'Where should we respond to with progress on this request?',
    }),
    status: t.Optional(
      t.Union([
        t.String({
          example: 'pending',
          description: 'What status should we set the ticket to: Open, pending or solved.',
        }),
        t.Null(),
      ]),
    ),
    ticketId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1234,
      description: 'The ticket ID to add the comment to.',
    }),
  },
  {
    description:
      'Used when Scoober sends a reply about a support incident, to add to a Just Eat Zendesk ticket',
  },
)

export const AddMenuViewSchema = t.Object({
  anonymousUserId: t.Optional(t.String()),
  app: t.Optional(t.String()),
  gaUserId: t.Optional(t.String()),
  globalUserId: t.Optional(t.String()),
  isSponsored: t.Optional(t.Boolean()),
  latitude: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  longitude: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  menuDisplayedTimestampUtc: t.Optional(t.Union([t.Date(), t.Null()])),
  outcode: t.Optional(t.String()),
  searchDisplayedTimestampUtc: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const AddReplyMessageModelSchema = t.Object(
  {
    city: t.Optional(
      t.Union([
        t.String({
          example: 'london',
          description: 'City this order is located in.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    countryCode: t.Optional(
      t.Union([
        t.String({ example: 'gb', description: '2 letter ISO code this ticket is about.' }),
        t.Null(),
      ]),
    ),
    description: t.String({
      example: 'Happy to help!',
      description: 'Description, i.e.: main body, of the message.',
    }),
    externalId: t.String({
      example: 'slack:1',
      description: 'External ID for this ticket, e.g. Scoober job ID (assigned by them).',
    }),
    reason: t.String({
      example: 'front_line_reason_food_quality_cold_crushed_spilled',
      description: 'Scoober contact reason for this ticket.',
    }),
    restaurantId: t.Optional(
      t.Union([
        t.String({ example: '1234567', description: 'Restaurant Id of the order.' }),
        t.Null(),
      ]),
    ),
    scooberJobId: t.Optional(
      t.Union([
        t.String({ example: '1234', description: 'Scoober job ID for this order.' }),
        t.Null(),
      ]),
    ),
    status: t.String({
      example: 'pending',
      description: 'Status of the ticket. Can be: New, pending, solved.',
    }),
    subject: t.String({ example: 'Scoober Test', description: 'Subject of the message.' }),
    ticketId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1234,
      description: 'Zendesk ticket ID this message is about.',
    }),
  },
  {
    description:
      'Information sent when a Just Eat agent sends a follow up message about a Scoober support ticket to Scoober',
  },
)

export const AdditiveSchema = t.Object(
  { code: t.Optional(t.String({ description: 'Additive code of Takeaway Standard from TMS' })) },
  { additionalProperties: false, example: { code: '10.2' }, description: 'List of Additives' },
)

export const AddressSchema = t.Object(
  {
    address1: t.Optional(
      t.String({ example: '121 17 Ave SW #405', description: "Site's complete street address" }),
    ),
    city: t.Optional(t.String({ example: 'Calgary', description: "City's name" })),
    latitude: t.Optional(
      t.Number({
        format: 'double',
        example: 51.048615,
        description: 'The address latitude coordinate.',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        example: -114.070847,
        description: 'The address longitude coordinate.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Clinic Hospital',
        description: "Site's institution name or commercial name.",
      }),
    ),
    phone: t.Optional(
      t.String({ example: '+1 (222) 2222-2222', description: "Customer's phone number" }),
    ),
    postalCode: t.Optional(t.String({ example: 'T0R 0X1', description: 'Postal code.' })),
    province: t.Optional(t.String({ example: 'Alberta', description: "Province's name" })),
    specialInstructions: t.Optional(
      t.String({
        example: 'Contactless Delivery Please',
        description: 'Special instructions for delivery',
      }),
    ),
    useLatLongAddress: t.Optional(
      t.Boolean({ description: 'When enabled use latitude and longitude address.' }),
    ),
  },
  { description: 'Address information.' },
)

export const AddressGeocodingRequestSchema = t.Object(
  {
    addressLines: t.Array(t.String(), {
      minItems: 1,
      description:
        'Lines of the consumers address, a minimum of 3 is preferred but only 1 is required.',
    }),
  },
  { example: { addressLines: ['2 Fleet Place', 'Fleet Place', 'London', 'EC4M 7RF'] } },
)

export const AllergenSchema = t.Object(
  { code: t.Optional(t.String({ description: 'Allergen code of Takeaway Standard from TMS' })) },
  { additionalProperties: false, example: { code: 'A' }, description: 'List of  Allergens' },
)

export const AppTypeSchema = t.UnionEnum(
  [
    'Orderpad',
    'OrdertrackerDroid',
    'OrdertrackerTouch',
    'Orderbox',
    'OrderDeliveryService',
    'OrderpadDroid',
    'OrderpadTouch',
    'None',
  ],
  { description: 'Application type', default: undefined },
)

export const ApproveCancellationQuerySchema = t.Object(
  {
    fee: t.Optional(
      t.Union([t.Number({ format: 'decimal', description: 'Approved fee' }), t.Null()]),
    ),
    notes: t.Optional(
      t.Union([t.String({ description: 'Notes about this cancellation' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const AttemptedDeliveryResolutionSchema = t.Object(
  {
    cancellationReason: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'new_address_not_within_area',
            'unable_to_reprepare',
            'driver_not_available',
            'area_unsafe',
            'customer_doesnt_want_anymore',
          ],
          { description: 'Reason for cancelling order', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    hasBeenMarkedAsOnItsWay: t.Optional(
      t.Boolean({ description: "Flag to indicate whether redelivery is on it's way" }),
    ),
    redeliveryStatus: t.Optional(
      t.Union([
        t.UnionEnum(['driver_at_address', 'repreparing'], {
          description: 'Status of the redelivery request',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    redeliveryTime: t.Optional(
      t.Union([t.Date({ description: 'Estimated redelivery time in ISO 8601 format' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const AttemptedDeliveryResponseSchema = t.Object(
  {
    isViewed: t.Optional(t.Boolean({ description: 'Has the response been viewed' })),
    message: t.Optional(
      t.Union([t.String({ description: 'Response message from customer' }), t.Null()]),
    ),
    responseType: t.Optional(
      t.Union([
        t.UnionEnum(['response', 'already_delivered'], {
          description: 'Response code from the customer for attempted delivery',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const AttemptedDeliveryQuerySchema = t.Object(
  {
    requestType: t.Optional(
      t.Union([
        t.UnionEnum(['problem_with_address', 'no_answer'], {
          description: 'Type of attempted delivery request',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    resolution: t.Optional(AttemptedDeliveryResolutionSchema),
    response: t.Optional(AttemptedDeliveryResponseSchema),
    timeStamp: t.Optional(
      t.Date({ description: 'DateTime that the query was created in ISO 8601 format' }),
    ),
  },
  { additionalProperties: false },
)

export const AttemptedDeliveryRequestSchema = t.Object(
  {
    reasonCode: t.Optional(
      t.UnionEnum(['problem_with_address', 'no_answer'], {
        description: 'Reason for requesting attempted delivery',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const AttemptedDeliveryResolutionCancellationRequestSchema = t.Object(
  {
    reasonCode: t.Optional(
      t.UnionEnum(
        [
          'new_address_not_within_area',
          'unable_to_reprepare',
          'driver_not_available',
          'area_unsafe',
          'customer_doesnt_want_anymore',
        ],
        { description: 'The reason the order has been cancelled', default: undefined },
      ),
    ),
  },
  { additionalProperties: false },
)

export const AttemptedDeliveryResolutionRedeliveryRequestSchema = t.Object(
  {
    newDueDate: t.Optional(
      t.Union([
        t.Date({
          description: 'New date and time in ISO 8601 format the order is due to be delivered',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['driver_at_address', 'repreparing'], {
          description: 'New status of attempted delivery',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const AuthorizeResponseSchema = t.Object(
  {},
  { description: 'The response object for the `authorize` endpoint.' },
)

export const AutoCompleteSearchResponseItemSchema = t.Object(
  {
    classification: t.Optional(
      t.UnionEnum(['Restaurant', 'Cuisine', 'Dish'], {
        description: 'Grouping to which term belongs',
        default: undefined,
      }),
    ),
    term: t.Optional(t.String({ description: 'Auto-completed search term' })),
  },
  { example: { classification: 'Restaurant', term: 'Pizza Palace' } },
)

export const AutoCompleteSearchResponseSchema = t.Object(
  {
    terms: t.Optional(
      t.Array(AutoCompleteSearchResponseItemSchema, {
        maxItems: 10,
        uniqueItems: false,
        description: 'Ordered list of suggested term completions',
      }),
    ),
  },
  {
    example: {
      terms: [
        { classification: 'Restaurant', term: 'Pizza Palace' },
        { classification: 'Cuisine', term: 'Pizza' },
        { classification: 'Dish', term: 'Large Hawaiian' },
      ],
    },
  },
)

export const TimeSchema = t.Object(
  {
    daysOfTheWeek: t.Optional(
      t.Array(
        t.UnionEnum(
          ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
          { default: undefined },
        ),
        { description: 'The days of the week.' },
      ),
    ),
    fromDateTime: t.Optional(
      t.String({
        description:
          'Time of day the availability begins, in local time, format is ISO 8601 hh:mm:ss',
      }),
    ),
    toDateTime: t.Optional(
      t.String({
        description:
          'Time of day the availability begins, in local time, format is ISO 8601 hh:mm:ss',
      }),
    ),
  },
  {
    example: {
      daysOfTheWeek: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
      fromDateTime: '11:30:00',
      toDateTime: '14:30:00',
    },
  },
)

export const AvailabilitySchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the availability.' })),
    id: t.Optional(
      t.String({ description: 'A unique identifier at menu level for a given availability.' }),
    ),
    name: t.Optional(t.String({ description: 'The name for the availability.' })),
    serviceTypes: t.Optional(
      t.Array(t.UnionEnum(['collection', 'delivery'], { default: undefined }), {
        description:
          'Values can be "collection" or "delivery" and are used to denote what types of service apply to the availability.',
      }),
    ),
    times: t.Optional(
      t.Array(TimeSchema, { description: 'An array of times when the availability is active.' }),
    ),
  },
  {
    example: {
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
  },
)

export const AvailableFulfilmentTimes409ErrorSchema = t.Object(
  {
    fault: t.Optional(
      t.Union([
        t.Object(
          {
            errors: t.Array(
              t.Object(
                {
                  description: t.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                  errorCode: t.UnionEnum(
                    ['FULFILMENT_TIME_BANDS_INVALID', 'FULFILMENT_TIME_BANDS_NOT_FOUND'],
                    {
                      description:
                        'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                      default: undefined,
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
            faultId: t.String({
              description:
                'A value that helps identify this response back to logs, so we can easily find this specific fault.',
            }),
            traceId: t.String({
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
        t.Null(),
      ]),
    ),
  },
  { description: 'An HTTP 409 error response' },
)

export const AvailableTimeSlotsResponseSchema = t.Object(
  {
    available: t.Optional(
      t.Array(
        t.Object(
          {
            from: t.Optional(
              t.String({ format: 'time', description: 'The available offer start time' }),
            ),
            to: t.Optional(
              t.String({ format: 'time', description: 'The available offer end time' }),
            ),
          },
          { description: 'Pair of start and end time of available period to create offer' },
        ),
        { description: 'The collection of available time slots in restaurant local time' },
      ),
    ),
    overlappingOfferIds: t.Optional(
      t.Array(t.String(), { description: 'The collection of overlapped offer ids for same date' }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      available: [
        { from: '12:00:00', to: '12:30:00' },
        { from: '12:30:00', to: '13:00:00' },
      ],
      overlappingOfferIds: ['1', '2'],
    },
  },
)

export const BadItemSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String({ description: 'Name of the item' }), t.Null()])),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Quantity of bad items',
      }),
    ),
    totalCost: t.Optional(
      t.Number({ format: 'decimal', description: 'Total cost of all bad items' }),
    ),
    unitPrice: t.Optional(
      t.Number({ format: 'decimal', description: 'Price of a single item in local currency' }),
    ),
  },
  { additionalProperties: false },
)

export const BadItemsGroupedByIssueSchema = t.Object(
  {
    issue: t.Optional(
      t.Union([
        t.UnionEnum(['Missing', 'Cold', 'Damaged'], {
          description: 'Bad item issue type',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    items: t.Optional(
      t.Union([
        t.Array(BadItemSchema, { description: 'Group of items which have the same issue type' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const BadItemClaimStatusSchema = t.UnionEnum(
  ['Pending', 'Viewed', 'RefundAccepted', 'RefundRefused'],
  { description: 'Current status of a bad item claim', default: undefined },
)

export const BadItemClaimSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ description: 'Id of the claim' }), t.Null()])),
    issues: t.Optional(
      t.Union([
        t.Array(BadItemsGroupedByIssueSchema, { description: 'Bad item issues' }),
        t.Null(),
      ]),
    ),
    refundRefusedReasonCode: t.Optional(
      t.Union([t.String({ description: 'If claim is refused, the reason for refusal' }), t.Null()]),
    ),
    status: t.Optional(BadItemClaimStatusSchema),
    totalCost: t.Optional(
      t.Number({ format: 'decimal', description: 'Total cost of the claim in local currency' }),
    ),
  },
  { additionalProperties: false },
)

export const BadItemClaimUpdateSchema = t.Object(
  {
    comment: t.Optional(t.Union([t.String({ description: 'Additional comment' }), t.Null()])),
    newStatus: t.Optional(BadItemClaimStatusSchema),
    refundRejectedReasonCode: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'If claim is refused, the reason for refusal', default: undefined },
      ),
    ),
  },
  { additionalProperties: false },
)

export const HelpActionSchema = t.Object(
  {
    action: t.Optional(
      t.String({
        description: 'The specific action a button tap invokes.  Content depends on type.',
      }),
    ),
    buttonEvent: t.Optional(
      t.Object(
        {
          action: t.Optional(t.String({ description: 'Google Analytics action' })),
          category: t.Optional(t.String({ description: 'Google Analytics category' })),
          label: t.Optional(t.String({ description: 'Google Analytics label (if any)' })),
          value: t.Optional(t.Number({ description: 'Google Analytics value (if any)' })),
        },
        { description: 'The analytics event to send on tap' },
      ),
    ),
    buttonType: t.Optional(
      t.UnionEnum(
        ['Primary', 'Secondary', 'TextOnly', 'CloseButton', 'Option', 'OptionExtra', 'FoodSafety'],
        { description: 'Display type of button', default: undefined },
      ),
    ),
    data: t.Optional(
      t.Object({}, { description: 'Data to post back (for use with type: ChapiPost).' }),
    ),
    department: t.Optional(
      t.String({ description: 'LiveChat department (for use with type: LiveChat)' }),
    ),
    id: t.Optional(t.String({ description: 'Unique but meaningful id for the action' })),
    notes: t.Optional(
      t.String({ description: 'Notes to pass to LiveChat (for use with type: LiveChat)' }),
    ),
    postText: t.Optional(
      t.Array(t.String(), { description: 'Paragraphs to display after button' }),
    ),
    preText: t.Optional(
      t.Array(t.String(), { description: 'Paragraphs to display before button' }),
    ),
    title: t.Optional(t.String({ description: 'Caption for the button' })),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of action a button tap invokes', default: undefined },
      ),
    ),
  },
  {
    description:
      'Represents a possible action (i.e. button) on personalised help home page or as part of a flow',
  },
)

export const ExperimentEventSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Unique but meaningful id for the experiment' })),
    name: t.Optional(t.String({ description: 'A name that describes the experiment' })),
    parentId: t.Optional(
      t.String({ description: 'The parent experiment id of the current experiment' }),
    ),
    platform: t.Optional(t.String({ description: 'The platform where the experiment comes from' })),
    variantName: t.Optional(
      t.String({ description: 'The name of the variant the user is bucketed into' }),
    ),
    version: t.Optional(t.String({ description: 'The version of the running experiment' })),
  },
  {
    description:
      'Represents a possible experiment event on personalised help attached to customisation or to a Help Action. This will be sent from the client as an ExperimentV2 Google Analytics event',
  },
)

export const FlowStepBaseSchema = t.Object(
  {
    closeButton: t.Optional(HelpActionSchema),
    experimentEvents: t.Optional(
      t.Array(ExperimentEventSchema, {
        description: 'list of experiments running for this client',
      }),
    ),
    screenEvent: t.Optional(
      t.Object({ dataLayer: t.Optional(t.Object({ screenName: t.Optional(t.String()) })) }),
    ),
    title: t.Optional(t.String()),
  },
  { description: 'Abstract base schema for flow steps.' },
)

export const BadItemIssueSelectionStepSchema = t.Intersect(
  [
    FlowStepBaseSchema,
    t.Object({
      actions: t.Optional(
        t.Array(HelpActionSchema, { description: 'Array of actions (i.e. buttons)' }),
      ),
      body: t.Optional(t.Array(t.String(), { description: 'Array of paragraphs for body text' })),
      foodSafetyAction: t.Optional(HelpActionSchema),
      header: t.Optional(t.String({ description: 'Display header' })),
      issueOptionActions: t.Optional(
        t.Array(HelpActionSchema, { description: 'Array of actions that select the issue' }),
      ),
      leaveReviewAction: t.Optional(HelpActionSchema),
    }),
  ],
  {
    description:
      'Flow step used for selecting the issue (e.g. missing / cold) when complaining about order items',
  },
)

export const BadRequestMarketingResponseSchema = t.Unknown()

export const BasketErrorTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const BasketErrorResponseSchema = t.Object(
  {
    ErrorType: t.Optional(BasketErrorTypeSchema),
    InnerErrors: t.Optional(
      t.Array(
        t.Object({ ErrorType: t.Optional(BasketErrorTypeSchema), Message: t.Optional(t.String()) }),
      ),
    ),
    Message: t.Optional(t.String()),
  },
  { description: 'The error object returned when an operation fails' },
)

export const BasketGeoLocationSchema = t.Object({
  Latitude: t.Optional(t.Number({ format: 'decimal' })),
  Longitude: t.Optional(t.Number({ format: 'decimal' })),
})

export const BasketLocationSchema = t.Object({
  GeoLocation: t.Optional(t.Union([BasketGeoLocationSchema, t.Null()])),
  ZipCode: t.Optional(t.String()),
})

export const ExperimentValueSchema = t.Object(
  {
    name: t.String({ description: 'The name of the experiment.' }),
    variant: t.String({
      description:
        'The value that the user has been bucketed into, also known as the variant. For\r\nexample in an A/B test, this would be "A" or "B".',
    }),
  },
  { description: 'Defines data related to an experiment.' },
)

export const BasketProductsRequestSchema = t.Object(
  {
    productIds: t.Array(t.String(), {
      description: "An array of product ids that are in the user's basket.",
    }),
    restaurantId: t.String({
      description: 'The id of the restaurant that the recommendations are for.',
    }),
    userExperimentValues: t.Array(ExperimentValueSchema, {
      description:
        'An array of experiment name/variant values that the user is part of.\r\nIf none of these match the experiment names that the Cross Sell API\r\nknows about, an error will be thrown.',
    }),
  },
  {
    description:
      "Describes a request for product recommendations based on products in a user's basket.",
  },
)

export const BasketTotalsSchema = t.Object({
  SubTotal: t.Optional(t.Number({ format: 'decimal' })),
  Total: t.Optional(t.Number({ format: 'decimal' })),
})

export const CategoryOfferSchema = t.Object({
  CategoryId: t.Optional(t.String()),
  DiscountType: t.Optional(t.String({ description: 'The type of discount' })),
  DiscountValue: t.Optional(t.Number({ format: 'decimal' })),
  OfferId: t.Optional(
    t.Union([
      t.String({
        description: 'The unique identifier of underlying consumer offers, if applicable',
      }),
      t.Null(),
    ]),
  ),
  ProductId: t.Optional(
    t.String({ description: 'The unique identifier of product qualified for discount' }),
  ),
})

export const ModifierSchema = t.Object({
  MaximumAdditionalModifiers: t.Number({ format: 'integer' }),
  ModifierId: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  Quantity: t.Optional(t.Number({ format: 'integer' })),
  TotalPrice: t.Optional(t.Number({ format: 'decimal' })),
})

export const ModifierGroupSchema = t.Object({
  MinimumChoices: t.Number({ format: 'integer' }),
  ModifierGroupId: t.Optional(t.String()),
  Modifiers: t.Optional(t.Array(ModifierSchema)),
})

export const RemovedIngredientSchema = t.Object({ Details: t.Optional(t.String()) })

export const DealProductSchema = t.Object({
  ModifierGroups: t.Optional(t.Union([t.Array(ModifierGroupSchema), t.Null()])),
  Name: t.Optional(t.String()),
  ProductId: t.Optional(t.String()),
  Quantity: t.Optional(t.Number({ format: 'integer' })),
  RemovedIngredients: t.Optional(t.Union([t.Array(RemovedIngredientSchema), t.Null()])),
  TotalPrice: t.Optional(t.Number({ format: 'decimal' })),
  Variation: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DealGroupSchema = t.Object({
  DealGroupId: t.Optional(t.String()),
  Products: t.Optional(t.Array(DealProductSchema)),
})

export const DealSchema = t.Object({
  BasketProductIds: t.Optional(t.Array(t.String())),
  CategoryId: t.Optional(t.String()),
  DealGroups: t.Optional(t.Array(DealGroupSchema)),
  Name: t.Optional(t.String()),
  ProductId: t.Optional(t.String()),
  Quantity: t.Optional(t.Number({ format: 'integer' })),
  TotalPrice: t.Optional(t.Number({ format: 'decimal' })),
  Variation: t.Optional(t.Union([t.String(), t.Null()])),
})

export const PaymentDirectivesSchema = t.Object(
  {
    DisableCashPayment: t.Optional(
      t.Boolean({ description: 'Indicates if cash payment option should be disabled' }),
    ),
  },
  { description: 'The directives for payment component' },
)

export const ProductSchema = t.Object({
  BasketProductIds: t.Optional(t.Array(t.String())),
  CategoryId: t.Optional(t.String()),
  ModifierGroups: t.Optional(t.Union([t.Array(ModifierGroupSchema), t.Null()])),
  Name: t.Optional(t.String()),
  ProductId: t.Optional(t.String()),
  Quantity: t.Optional(t.Number({ format: 'integer' })),
  RemovedIngredients: t.Optional(t.Union([t.Array(RemovedIngredientSchema), t.Null()])),
  TotalPrice: t.Optional(t.Number({ format: 'decimal' })),
  Variation: t.Optional(t.Union([t.String(), t.Null()])),
})

export const InvalidProductSchema = t.Object({
  Name: t.Optional(t.String()),
  ProductId: t.Optional(t.String()),
})

export const ItemDiscountSchema = t.Object(
  {
    discountPercentage: t.Optional(
      t.Number({ format: 'integer', description: 'The discount percentage applied.' }),
    ),
    modifierGroups: t.Optional(
      t.Union([
        t.Array(ModifierGroupSchema, {
          description: 'The collection of preselected modifier groups for the item.',
        }),
        t.Null(),
      ]),
    ),
    productId: t.Optional(
      t.String({ description: 'The unique identifier of the discounted product item.' }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      discountPercentage: 100,
      modifierGroups: [
        {
          MinimumChoices: 1,
          ModifierGroupId: 'modifier111',
          Modifiers: [
            { MaximumAdditionalModifiers: 0, ModifierId: 'NoSugar11', Quantity: 1, TotalPrice: 0 },
          ],
        },
      ],
      productId: 'Lemonade1234',
    },
    title: 'ItemDiscount',
  },
)

export const ItemDiscountPromptSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'The description of offer to show in prompt for customer' }),
    ),
    header: t.Optional(t.String({ description: 'The header to show in prompt for customer' })),
    itemDiscounts: t.Optional(
      t.Array(ItemDiscountSchema, { description: 'The array of items with discounts' }),
    ),
    title: t.Optional(t.String({ description: 'The title to show in prompt for customer' })),
  },
  {
    additionalProperties: false,
    example: {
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
    title: 'ItemDiscountPrompt',
  },
)

export const OfflineProductSchema = t.Object({
  Name: t.Optional(t.String()),
  ProductId: t.Optional(t.String()),
})

export const PromptsSchema = t.Object({
  DiscountApplied: t.Optional(
    t.Union([t.Object({ Amount: t.Optional(t.Number({ format: 'decimal' })) }), t.Null()]),
  ),
  InvalidProducts: t.Optional(t.Array(InvalidProductSchema)),
  ItemDiscounts: t.Optional(
    t.Array(ItemDiscountPromptSchema, {
      description: 'Collection of item discount prompts to be shown customer',
    }),
  ),
  Offers: t.Optional(
    t.Array(
      t.Object({
        DiscountValue: t.Optional(t.Number({ format: 'decimal' })),
        OfferType: t.Optional(t.String()),
        QualifyingValue: t.Optional(t.Number({ format: 'decimal' })),
        ToSpendValue: t.Optional(t.Number({ format: 'decimal' })),
      }),
    ),
  ),
  OfflineProducts: t.Optional(t.Array(OfflineProductSchema)),
  RequiresOther: t.Optional(t.Boolean()),
  SpendMore: t.Optional(
    t.Union([
      t.Object({
        MinimumOrderAmount: t.Optional(t.Number({ format: 'decimal' })),
        ToSpend: t.Optional(t.Number({ format: 'decimal' })),
      }),
      t.Null(),
    ]),
  ),
})

export const RestaurantOfferSchema = t.Object({
  ConsumerSegment: t.String({
    example: 'NewToRestaurant',
    description: 'Consumer Segment to which offer applies',
  }),
  DiscountApplied: t.Number({ format: 'decimal', description: 'The money value discount' }),
  DiscountCode: t.Optional(
    t.Union([
      t.String({
        description: 'The unique code of the discount, acts as a lock object at payment stage',
      }),
      t.Null(),
    ]),
  ),
  DiscountValue: t.Optional(
    t.Number({
      format: 'decimal',
      description: 'The percentage value discount. Returned 0 when offer is not of Percent type',
    }),
  ),
  OfferId: t.String({ description: 'The unique identifier of the offer' }),
  OfferType: t.String({ description: 'The type of the offer' }),
})

export const BasketSummarySchema = t.Object({
  BasketTotals: t.Optional(t.Object({})),
  CategoryOffers: t.Optional(t.Array(CategoryOfferSchema)),
  Deals: t.Optional(t.Array(DealSchema)),
  DeliveryCharge: t.Optional(t.Number({ format: 'decimal' })),
  MaximumAdditionalOrderItems: t.Number({ format: 'integer' }),
  PaymentDirectives: t.Optional(PaymentDirectivesSchema),
  Products: t.Optional(t.Array(ProductSchema)),
  Prompts: t.Optional(PromptsSchema),
  RestaurantOffers: t.Optional(
    t.Array(RestaurantOfferSchema, {
      example: [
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
      description: 'The list of restaurant offers',
    }),
  ),
})

export const BasketResponseSchema = t.Object(
  {
    BasketId: t.Optional(t.String()),
    BasketSummary: t.Optional(BasketSummarySchema),
    CreateDate: t.Optional(
      t.Union([t.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' }), t.Null()]),
    ),
    IsOrderable: t.Optional(t.Boolean()),
    MenuGroupId: t.Optional(t.String()),
    RestaurantSeoName: t.Optional(
      t.Union([
        t.String({
          description:
            'A unique per tenant identifier for a restaurant used for external operations.',
        }),
        t.Null(),
      ]),
    ),
    ServiceType: t.Optional(t.String()),
  },
  { description: 'The response object for all basket endpoints.' },
)

export const BenderErrorResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ description: 'Error Title' })),
    message: t.Optional(t.String({ description: 'Error Message Text' })),
  },
  { description: 'The error object returned when an operation fails' },
)

export const BenderFlexStateTypeSchema = t.UnionEnum(
  ['CODE_RED', 'OPEN', 'SEEKING', 'CLOSED', 'Off'],
  {
    description:
      '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
    default: undefined,
  },
)

export const FlexStateTypeSchema = t.UnionEnum(['CODE_RED', 'OPEN', 'SEEKING'], {
  default: undefined,
})

export const SettingsFlexStatesSchema = t.Object({
  averageAssignableJobLoad: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        description: 'Average assignable Job load for given state type',
      }),
      t.Null(),
    ]),
  ),
  flexStateType: t.Optional(FlexStateTypeSchema),
  triggerUsage: t.Optional(
    t.Number({ format: 'double', description: 'Usage percentage for given state type' }),
  ),
})

export const BenderSettingsSchema = t.Object(
  {
    benderStatus: t.Optional(t.Boolean({ description: 'Bender On/Off Status' })),
    deliveryZoneId: t.Optional(t.String({ description: 'Bender Settings Delivery Zone Id' })),
    protectionThreshold: t.Optional(
      t.Number({ format: 'integer', description: 'Number of hours of Threshold protection' }),
    ),
    settingsFlexStates: t.Optional(SettingsFlexStatesSchema),
    targetUsage: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Minimum target Usage Percentage' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'The bender settings object for all endpoints.' },
)

export const BenderSettingsListSchema = t.Object(
  {
    benderSettingsList: t.Optional(
      t.Array(BenderSettingsSchema, { description: 'List of Bender Settings' }),
    ),
  },
  { description: 'Bender Settings List' },
)

export const BonusTypeSchema = t.Literal('TOP_UP_PROMOTION', {
  description:
    "Types of bonuses that may be granted to the courier. <p>TOP_UP_PROMOTION - In order to calculate top up promotion skip has a database table containing required acceptance rate and top up value for each existing delivery zone, when the courier's order acceptance rate is greater than the required acceptance rate and the total value is lower than top up value for that given delivery zone, the courier will be granted the difference between the top up value and total order value, know as top up promotion.</p>",
})

export const BonusSummarySchema = t.Object(
  {
    type: t.Optional(BonusTypeSchema),
    value: t.Optional(t.Number({ format: 'integer', description: 'Bonus value' })),
  },
  { description: 'The zone profile object for a given delivery zone.' },
)

export const BringOnlineRequestSchema = t.Object(
  {
    comment: t.Optional(
      t.Union([t.String({ description: 'Any additional information' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const CallReceivedOrUpdatedModelSchema = t.Object({
  callSid: t.Optional(t.String({ description: 'UID used by Twilio, identifying a phone call' })),
  callStep: t.Optional(t.String({ description: 'CallStep' })),
  callerId: t.Optional(t.String({ description: "Caller's phone number" })),
  orderId: t.Optional(t.String({ description: 'Legacy/friendly Order ID' })),
  queryType: t.Optional(t.String({ description: 'QueryType' })),
  resolution: t.Optional(t.String({ description: 'Resolution' })),
  status: t.Optional(t.String({ description: 'Contains the status of the order, if known' })),
  tags: t.Optional(
    t.String({
      description:
        'Open-ended tag collection, for on-the-fly adjustment of data slicing; comma separated.',
    }),
  ),
})

export const CallerInformationCallRequestSchema = t.Object({
  accountSid: t.Optional(
    t.String({ description: 'The SID of the Twilio Account that created the Call resource' }),
  ),
  apiVersion: t.Optional(
    t.String({ description: 'The Twilio API version used to start a new TwiML session' }),
  ),
  callSid: t.Optional(
    t.String({ description: 'A unique identifier for the call, generated by Twilio' }),
  ),
  callStatus: t.Optional(t.String({ description: 'A descriptive status for the call' })),
  called: t.Optional(t.String({ description: 'The caller identifier' })),
  calledCountry: t.Optional(t.String({ description: 'The country of the called sender' })),
  calledState: t.Optional(t.String({ description: 'The state of the called sender' })),
  caller: t.Optional(t.String({ description: 'The name or phone number of the caller' })),
  callerCountry: t.Optional(t.String({ description: 'The country of the called sender' })),
  digits: t.Optional(t.String({ description: 'The digits that caller entered on their keypad' })),
  direction: t.Optional(t.String({ description: 'A string describing the direction of the call' })),
  finishedOnKey: t.Optional(
    t.String({
      description: 'Gets or sets a value that caller pressed to submit their digits input',
    }),
  ),
  from: t.Optional(
    t.String({ description: 'The phone number or client identifier to use as the caller id' }),
  ),
  fromCountry: t.Optional(t.String({ description: 'The country of the called sender' })),
  to: t.Optional(
    t.String({ description: 'The phone number, SIP address, or client identifier to call' }),
  ),
  toCountry: t.Optional(t.String({ description: 'The country of the recipient' })),
})

export const CancelOrderResolutionSchema = t.Object({
  ReasonCode: t.Optional(
    t.UnionEnum(
      [
        'NewAddressNotWithinDeliveryArea',
        'UnableToReprepare',
        'DriverNoLongerAvailable',
        'AreaIsUnsafe',
        'CustomerDoesnotWantOrderAnymore',
      ],
      { description: 'The reason the order has been cancelled', default: undefined },
    ),
  ),
})

export const CancellationInitiatedBySchema = t.UnionEnum(
  ['Unknown', 'Restaurant', 'Customer', 'System'],
  { description: 'Who initiated the cancellation', default: undefined },
)

export const CancellationReasonSchema = t.Object(
  {
    code: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          { description: 'Reason for order cancellation', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'Any additional comments' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const CancellationRestaurantTransactionTypeSchema = t.UnionEnum(
  ['Unknown', 'Compensation', 'Fee'],
  { description: 'The transaction type', default: undefined },
)

export const CancellationRestaurantTransactionSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({ format: 'decimal', description: 'The total amount of the transaction' }),
    ),
    percentage: t.Optional(
      t.Number({
        format: 'decimal',
        description: 'The percentage of the order value of the transaction',
      }),
    ),
    type: t.Optional(CancellationRestaurantTransactionTypeSchema),
  },
  { additionalProperties: false },
)

export const CancellationInfoSchema = t.Object(
  {
    canRequestCompensation: t.Optional(
      t.Boolean({ description: 'Can the restaurant claim compensation for this cancellation' }),
    ),
    hasRequestedCompensation: t.Optional(
      t.Boolean({ description: 'Has the restaurant claimed compensation for this cancellation' }),
    ),
    initiatedBy: t.Optional(CancellationInitiatedBySchema),
    reason: t.Optional(CancellationReasonSchema),
    restaurantAware: t.Optional(
      t.Boolean({ description: 'Is restaurant already aware of the cancellation' }),
    ),
    restaurantTransaction: t.Optional(CancellationRestaurantTransactionSchema),
  },
  { additionalProperties: false },
)

export const PolicyEligibilitySchema = t.Object(
  {
    code: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          { description: 'Policy rule name', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    passed: t.Optional(t.Boolean({ description: 'Passed or not' })),
  },
  { additionalProperties: false },
)

export const PolicyFeeSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({ format: 'decimal', description: 'Amount to be returned in local currency' }),
    ),
    justificationCode: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'CancellationOutsideWindow',
            'UnChargeableReason',
            'EmptyAcceptedAt',
            'CancellationInsideWindow',
          ],
          { description: 'Justification code', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    percentage: t.Optional(
      t.Number({ format: 'decimal', description: 'Percentage to be returned' }),
    ),
  },
  { additionalProperties: false },
)

export const PolicyOutcomeSchema = t.Object(
  {
    decision: t.Optional(
      t.Union([
        t.UnionEnum(['Offered', 'Declined'], {
          description: 'Decision after policy run',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    fee: t.Optional(PolicyFeeSchema),
  },
  { additionalProperties: false },
)

export const PolicyResultSchema = t.Object(
  {
    eligibility: t.Optional(
      t.Union([t.Array(PolicyEligibilitySchema, { description: 'Eligibility details' }), t.Null()]),
    ),
    outcome: t.Optional(PolicyOutcomeSchema),
  },
  { additionalProperties: false },
)

export const CancellationResolutionSchema = t.Object(
  {
    at: t.Optional(
      t.Date({ description: 'Creation date and time of the cancellation in ISO 8601 format' }),
    ),
    by: t.Optional(
      t.Union([
        t.UnionEnum(['Agent', 'Restaurant', 'System'], {
          description: 'Role of cancellation requester',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    feeApplied: t.Optional(t.Number({ format: 'decimal', description: 'Approved amount' })),
    notes: t.Optional(t.Union([t.String({ description: 'Additional notes' }), t.Null()])),
    state: t.Optional(
      t.Union([
        t.Literal('Approved', { description: 'State of the cancellation resolution' }),
        t.Null(),
      ]),
    ),
    userName: t.Optional(
      t.Union([t.String({ description: 'User name who created this cancellation' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const CancellationQueryResponseSchema = t.Object(
  {
    comments: t.Optional(t.Union([t.String({ description: 'Additional comments' }), t.Null()])),
    createdAt: t.Optional(
      t.Date({ description: 'Cancellation query creation date and time in ISO 8601 format' }),
    ),
    orderId: t.Optional(t.Union([t.String({ description: 'The id of the order' }), t.Null()])),
    policyResult: t.Optional(PolicyResultSchema),
    reasonCode: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'rest_cancelled_customer_requested',
            'rest_cancelled_customer_absent',
            'rest_cancelled_out_of_stock',
            'rest_cancelled_drivers_unavailable',
            'rest_cancelled_fake_order',
            'rest_cancelled_too_busy',
            'rest_cancelled_other',
          ],
          { description: 'Reason for order cancellation', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    resolution: t.Optional(CancellationResolutionSchema),
    state: t.Optional(
      t.Union([
        t.UnionEnum(['New', 'Offered', 'Declined', 'Approved'], {
          description: 'Cancellation query outcome',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const CategoriesResponseSchema = t.Array(
  t.Object({
    Description: t.Optional(t.String({ description: 'Category description.' })),
    Id: t.Optional(t.String({ description: 'Category identifier.' })),
    Name: t.Optional(t.String({ description: 'Category name.' })),
  }),
  { description: 'Categories of products for given restaurant.' },
)

export const CategoryBaseSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the category.' })),
    id: t.Optional(
      t.String({ description: 'A unique identifier at menu level for a given category.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the category.' })),
  },
  { example: { description: '', id: '3', name: 'Starters' } },
)

export const CategorySchema = t.Intersect(
  [
    CategoryBaseSchema,
    t.Object({
      itemIds: t.Optional(
        t.Array(t.String(), {
          description:
            'The ids of the menu items that are within the category. Each id must be unique within the category.',
        }),
      ),
    }),
  ],
  {
    example: {
      description: '',
      id: '3',
      itemIds: ['65143901', '65143902', '65143903', '65143904', '65143905'],
      name: 'Starters',
    },
  },
)

export const CategoryRequestSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'Id of the Category' })),
    Name: t.Optional(t.String({ description: 'Name of the Category' })),
  },
  { example: { Id: '21', Name: 'Pizzas' } },
)

export const CategoryResponseSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'Id of the Category' })),
    Name: t.Optional(t.String({ description: 'Name of the Category' })),
  },
  { example: { Id: '21', Name: 'Pizzas' } },
)

export const ChangeRestaurantContactsRequestSchema = t.Object(
  {
    ownerMobileNumber: t.Optional(
      t.String({ description: 'Restaurant owner mobile phone number in E.164 format.' }),
    ),
    restaurantEmailAddress: t.Optional(t.String({ description: 'Restaurant email address' })),
    restaurantPhoneNumber: t.Optional(
      t.String({ description: 'Restaurant phone number in E.164 format.' }),
    ),
  },
  {
    example: {
      ownerMobileNumber: '+14151231234',
      restaurantEmailAddress: 'super-kebab@gmail.com',
      restaurantPhoneNumber: '+14151231234',
    },
    description: 'Request containing new restaurant and owner contact details',
  },
)

export const ChangeRestaurantLogoRequestSchema = t.Object(
  {
    fileKey: t.Optional(
      t.String({ description: 'Path to the file that was uploaded to the AWS S3 bucket' }),
    ),
  },
  {
    example: { fileKey: 'ASIASJNB7IVSWQWRLQEQ_logo.jpeg' },
    description: 'Request containing path to new logo file that was  uploaded to AWS S3 bucket',
  },
)

export const ChangeRestaurantMenuItemsRequestSchema = t.Object(
  {
    containsAllergensInfomation: t.Optional(
      t.Boolean({
        description: 'The value indicating whether request has changes of allergen information',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'The message with the details of what needs to be changed in the menu (item/section/category)',
      }),
    ),
  },
  {
    example: {
      containsAllergensInfomation: true,
      message: 'Change name from "Meat burger" to "Vegan burger"',
    },
    description:
      'Request containing information about what to change in the restaurant menu (item/section/category)',
  },
)

export const ChangeRestaurantMenuPricesRequestSchema = t.Object(
  {
    fileKeys: t.Optional(
      t.Array(
        t.String({
          description: 'Path to the file that was uploaded to the certain AWS S3 bucket',
        }),
        {
          description:
            'Array of paths to the updated menu files that Were uploaded to the AWS S3 bucket',
        },
      ),
    ),
    message: t.Optional(
      t.String({ description: 'The message with the details of what prices need to be changed' }),
    ),
  },
  {
    example: {
      fileKeys: ['3c81dq0k9bhj1bn_menu_1.pdf', '1rhj7qhr6fhjgbm_menu_2.pdf'],
      message: 'Change the price of "Meat burger" from 5$ to 7$',
    },
    description: 'Request containing information about restaurant menu price changes',
  },
)

export const CommunicationChannelsSchema = t.UnionEnum(['email', 'sms', 'push'], {
  default: undefined,
})

export const ChannelSubscriptionsSchema = t.Object({
  subscribedChannels: t.Optional(
    t.Array(CommunicationChannelsSchema, {
      description: 'The list of channels that the consumer should only be subscribed to.',
    }),
  ),
})

export const ChannelSubscriptionsWithDerivedFieldSchema = t.Object({
  isDefault: t.Optional(
    t.Boolean({
      description:
        'Are these channel subscriptions the default or have they been set elsewhere. This is a read-only derived field.',
    }),
  ),
  subscribedChannels: t.Optional(
    t.Array(CommunicationChannelsSchema, {
      description: 'The list of channels that are subscribed',
    }),
  ),
})

export const CheckedInStateSchema = t.UnionEnum(['CHECKED_IN', 'NOT_CHECKED_IN'], {
  description: 'The state of a courier on a shift. A courier might be checked in or not.',
  default: undefined,
})

export const Checkout404ErrorSchema = t.Object(
  {
    fault: t.Optional(
      t.Union([
        t.Object(
          {
            errors: t.Array(
              t.Object(
                {
                  description: t.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                  errorCode: t.UnionEnum(['TENANT_NOT_SUPPORTED', 'CHECKOUT_NOT_FOUND'], {
                    description:
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                    default: undefined,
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
            faultId: t.String({
              description:
                'A value that helps identify this response back to logs, so we can easily find this specific fault.',
            }),
            traceId: t.String({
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
        t.Null(),
      ]),
    ),
  },
  { description: 'An HTTP 404 error response' },
)

export const Checkout409ErrorSchema = t.Object(
  {
    fault: t.Optional(
      t.Union([
        t.Object(
          {
            errors: t.Array(
              t.Object(
                {
                  description: t.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                  errorCode: t.Literal('CHECKOUT_INVALID', {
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
            faultId: t.String({
              description:
                'A value that helps identify this response back to logs, so we can easily find this specific fault.',
            }),
            traceId: t.String({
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
        t.Null(),
      ]),
    ),
  },
  { description: 'An HTTP 409 error response' },
)

export const CheckoutActionSchema = t.Object(
  {
    data: t.Record(t.String(), t.String(), {
      example: {
        braintreeDeviceData: 'someescapedjson',
        deviceId: 'somedeviceid',
        nonce: 'acbd2334',
        payerEmail: 'someemail@paypal.com',
        payerId: 'somepaypalpayerid12345',
      },
      description: 'Action data dictionary. Key value pairs required to make payment.',
    }),
    type: t.String({
      description:
        'Identifier for the type of action data for the payment method dependant on paymentOptionType.',
    }),
  },
  {
    description:
      'Action data needed to make payment for payment method in use. This data is dependant on the Payment Service Provider and payment method. When used for checkout where fraud-check is required, device-id, payer email and payer identifier should be provided.',
  },
)

export const CheckoutDefaultErrorSchema = t.Object(
  {
    fault: t.Optional(
      t.Union([
        t.Object(
          {
            errors: t.Array(
              t.Object(
                {
                  description: t.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                },
                { additionalProperties: false },
              ),
              { description: 'List of errors that may assist you in resolving the issues.' },
            ),
            faultId: t.String({
              description:
                'A value that helps identify this response back to logs, so we can easily find this specific fault.',
            }),
            traceId: t.String({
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
        t.Null(),
      ]),
    ),
  },
  { description: 'A default HTTP error response' },
)

export const CheckoutGet400ErrorSchema = t.Object(
  {
    fault: t.Optional(
      t.Union([
        t.Object(
          {
            errors: t.Array(
              t.Object(
                {
                  description: t.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                  errorCode: t.UnionEnum(['TENANT_INVALID', 'CHECKOUT_ID_INVALID'], {
                    description:
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                    default: undefined,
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
            faultId: t.String({
              description:
                'A value that helps identify this response back to logs, so we can easily find this specific fault.',
            }),
            traceId: t.String({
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
        t.Null(),
      ]),
    ),
  },
  { description: 'An HTTP 400 error response' },
)

export const CheckoutIssueSchema = t.Object({
  code: t.UnionEnum(
    [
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
    ],
    { description: 'The issue code', default: undefined },
  ),
})

export const CheckoutGetResponseSchema = t.Object(
  {
    customer: t.Object(
      {
        firstName: t.Optional(
          t.Union([
            t.String({
              minLength: 1,
              maxLength: 100,
              description: "Customer's first name. \n\nAlso known as Given Name(s).\n",
            }),
            t.Null(),
          ]),
        ),
        lastName: t.Optional(
          t.Union([
            t.String({
              minLength: 0,
              maxLength: 100,
              description: "Customer's last name (Optional).\n\nAlso known as Family Name.\n",
            }),
            t.Null(),
          ]),
        ),
        phoneNumber: t.Optional(
          t.Union([
            t.String({
              minLength: 3,
              maxLength: 16,
              description:
                "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
            }),
            t.Null(),
          ]),
        ),
      },
      {
        description:
          'Details of the customer making the purchase.\n\nDetails of the customer will need to be submitted to the service. No default values will be set.\n',
      },
    ),
    fulfilment: t.Object(
      {
        location: t.Optional(
          t.Union([
            t.Object(
              {
                address: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        administrativeArea: t.Optional(
                          t.Union([
                            t.String({
                              minLength: 1,
                              maxLength: 50,
                              description:
                                'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                            }),
                            t.Null(),
                          ]),
                        ),
                        lines: t.Optional(
                          t.Array(
                            t.String({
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
                        locality: t.Optional(
                          t.Union([
                            t.String({
                              minLength: 1,
                              maxLength: 50,
                              description:
                                'The locality of this address.\n\nAlso known as Town or City.\n',
                            }),
                            t.Null(),
                          ]),
                        ),
                        postalCode: t.Optional(
                          t.Union([
                            t.String({
                              minLength: 1,
                              maxLength: 50,
                              description: 'Postal code of this address.',
                            }),
                            t.Null(),
                          ]),
                        ),
                      },
                      {
                        description:
                          'The postal address where the customer wants to receive the order.',
                      },
                    ),
                    t.Null(),
                  ]),
                ),
                geolocation: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        latitude: t.Number({
                          format: 'decimal',
                          description: 'The latitude of the geographical location.',
                        }),
                        longitude: t.Number({
                          format: 'decimal',
                          description: 'The longitude of the geographical location.',
                        }),
                      },
                      {
                        description:
                          'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
                      },
                    ),
                    t.Null(),
                  ]),
                ),
              },
              {
                description:
                  'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
              },
            ),
            t.Null(),
          ]),
        ),
        time: t.Optional(
          t.Union([
            t.Object(
              {
                asap: t.Boolean({
                  description:
                    'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
                }),
                scheduled: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        from: t.String({
                          description:
                            'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                        }),
                        to: t.String({
                          description:
                            'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                        }),
                      },
                      {
                        description:
                          'Scheduled time the customer wants the order to be fulfilled.\n\nIf ASAP is selected and fulfillable, this will be set to the next available fulfilment time.\n',
                      },
                    ),
                    t.Null(),
                  ]),
                ),
              },
              {
                description:
                  'Time the customer wants to receive the order i.e. when order is fulfilled.',
              },
            ),
            t.Null(),
          ]),
        ),
      },
      { description: 'How and when the items will be received by the customer.' },
    ),
    isFulfillable: t.Boolean({ description: 'Whether the proposed order can be placed.' }),
    issues: t.Array(CheckoutIssueSchema, {
      minItems: 0,
      maxItems: 18,
      description:
        'One or more issues associated the proposed order, that may impact whether it can be placed.',
    }),
    restaurant: t.Object(
      {
        availabilityId: t.String({
          description: 'Unique identifier to identify when item(s) are available for ordering.\n',
          deprecated: true,
        }),
        id: t.String({ description: 'Unique identifier for the restaurant.' }),
      },
      { description: 'The restaurant selling the items to be purchased.' },
    ),
    serviceType: t.UnionEnum(['delivery', 'collection'], {
      description: 'How the order will be dispatched.',
      default: undefined,
    }),
  },
  { description: 'Properties apply to all supported country codes, except where specified.' },
)

export const CheckoutIssueAdditionalItemsRequiredSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueAddressLinesRequiredSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueAdministrativeAreaRequiredSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueAgeVerificationFailedSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueDateOfBirthRequiredSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueFirstNameRequiredSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueFulfilmentTimeRequiredSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueFulfilmentTimeUnavailableSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueGeolocationRequiredSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueItemsUnorderableSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueLocalityRequiredSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueLocationUndeliverableSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueMinimumOrderValueNotMetSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object(
    {
      additionalSpendRequired: t.Number({
        format: 'integer',
        description:
          'The amount the customer needs to spend to meet minimum order value. This is in the smallest unit of local currency e.g. pence.',
      }),
      currency: t.String({
        description:
          'The currency in which the value amounts are returned represented in ISO 4217 format.',
      }),
      minimumOrderValue: t.Number({
        format: 'integer',
        description:
          'The minimum order value required to complete an order. This is in the smallest unit of local currency e.g. pence.',
      }),
    },
    { additionalProperties: false },
  ),
])

export const CheckoutIssuePhoneNumberRequiredSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssuePostalCodeRequiredSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueRestaurantNotTakingOrdersSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutIssueServiceTypeUnavailableSchema = t.Intersect([
  CheckoutIssueSchema,
  t.Object({}, { additionalProperties: false }),
])

export const CheckoutRequestSchema = t.Object(
  {
    action: t.Optional(CheckoutActionSchema),
    paymentOptionId: t.Optional(
      t.String({
        description:
          'Token to use for saved card payment. Tokens retrieved from order payment options or basket payment options calls on Public API.',
      }),
    ),
    paymentOptionType: t.UnionEnum(
      [
        'AccountCredit',
        'AndroidPay',
        'ApplePay',
        'Card',
        'Cash',
        'GooglePay',
        'PayPal',
        'SavedCard',
        'VCO',
      ],
      { description: 'Identifier used to determine method of payment.', default: undefined },
    ),
    voucherCode: t.Optional(t.String({ description: 'Voucher code to apply to order.' })),
  },
  { description: 'Details needed to make a payment.' },
)

export const CheckoutResponseSchema = t.Object(
  {
    orderId: t.Optional(t.String({ description: 'The Id of the order.' })),
    result: t.Optional(
      t.UnionEnum(['20000', '40000', '50000'], {
        description:
          'The result of payment attempt. 2xxxx = successful payment. 4xxxxx = validation error, 5xxxx = server error',
        default: undefined,
      }),
    ),
    tenant: t.Optional(t.String({ description: 'The tenant associated with the consumer.' })),
    timestamp: t.Optional(
      t.Date({
        description: 'The UTC timestamp of the date and time that the response was generated at.',
      }),
    ),
  },
  { description: 'The result of a payment attempt.' },
)

export const CheckoutUpdate400ErrorSchema = t.Object(
  {
    fault: t.Optional(
      t.Union([
        t.Object(
          {
            errors: t.Array(
              t.Object(
                {
                  description: t.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                  errorCode: t.UnionEnum(
                    [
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
                    ],
                    {
                      description:
                        'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                      default: undefined,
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
            faultId: t.String({
              description:
                'A value that helps identify this response back to logs, so we can easily find this specific fault.',
            }),
            traceId: t.String({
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
        t.Null(),
      ]),
    ),
  },
  { description: 'An HTTP 400 error response' },
)

export const CheckoutUpdateRequestSchema = t.Object(
  {
    customer: t.Optional(
      t.Union([
        t.Object(
          {
            dateOfBirth: t.Optional(
              t.Union([
                t.String({
                  description:
                    "Customer's date of birth represented in ISO 8601 format. If a time is submitted, it will be ignored.\n\nRequired in Australia (AU) and New Zealand (NZ) only for fulfilling an order that contain items being purchased that require age verification.\n",
                }),
                t.Null(),
              ]),
            ),
            firstName: t.Optional(
              t.Union([
                t.String({
                  minLength: 1,
                  maxLength: 100,
                  description: "Customer's first name. \n\nAlso known as Given Name(s).\n",
                }),
                t.Null(),
              ]),
            ),
            lastName: t.Optional(
              t.Union([
                t.String({
                  minLength: 0,
                  maxLength: 100,
                  description: "Customer's last name (Optional). \n\nAlso known as Family Name.\n",
                }),
                t.Null(),
              ]),
            ),
            phoneNumber: t.Optional(
              t.Union([
                t.String({
                  minLength: 3,
                  maxLength: 16,
                  description:
                    "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'Details of the customer making the purchase.' },
        ),
        t.Null(),
      ]),
    ),
    fulfilment: t.Optional(
      t.Union([
        t.Object(
          {
            location: t.Optional(
              t.Union([
                t.Object(
                  {
                    address: t.Optional(
                      t.Union([
                        t.Object(
                          {
                            administrativeArea: t.Optional(
                              t.Union([
                                t.String({
                                  minLength: 1,
                                  maxLength: 50,
                                  description:
                                    'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                                }),
                                t.Null(),
                              ]),
                            ),
                            lines: t.Optional(
                              t.Union([
                                t.Array(
                                  t.String({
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
                                t.Null(),
                              ]),
                            ),
                            locality: t.Optional(
                              t.Union([
                                t.String({
                                  minLength: 1,
                                  maxLength: 50,
                                  description:
                                    'The locality of this address.\n\nAlso known as Town or City.\n',
                                }),
                                t.Null(),
                              ]),
                            ),
                            postalCode: t.Optional(
                              t.Union([
                                t.String({
                                  minLength: 1,
                                  maxLength: 50,
                                  description: 'Postal code of this address.',
                                }),
                                t.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'The postal address where the customer wants to receive the order.',
                          },
                        ),
                        t.Null(),
                      ]),
                    ),
                    geolocation: t.Optional(
                      t.Union([
                        t.Object(
                          {
                            latitude: t.Number({
                              format: 'decimal',
                              description: 'The latitude of the geographical location.',
                            }),
                            longitude: t.Number({
                              format: 'decimal',
                              description: 'The longitude of the geographical location.',
                            }),
                          },
                          {
                            description:
                              'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
                          },
                        ),
                        t.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
                  },
                ),
                t.Null(),
              ]),
            ),
            time: t.Optional(
              t.Union([
                t.Object(
                  {
                    asap: t.Optional(
                      t.Boolean({
                        description:
                          'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
                      }),
                    ),
                    scheduled: t.Optional(
                      t.Union([
                        t.Object(
                          {
                            from: t.String({
                              description:
                                'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                            }),
                            to: t.String({
                              description:
                                'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                            }),
                          },
                          {
                            description:
                              'Scheduled time the customer wants the order to be fulfilled.\n\nThe scheduled time will be ignored if ASAP is selected.\n',
                          },
                        ),
                        t.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Time the customer wants to receive the order i.e. when order is fulfilled.',
                  },
                ),
                t.Null(),
              ]),
            ),
          },
          { description: 'How and when the items will be received by the customer.' },
        ),
        t.Null(),
      ]),
    ),
    notes: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              note: t.String({
                minLength: 0,
                maxLength: 250,
                description: 'The contents of the note.',
              }),
              type: t.Literal('delivery', { description: 'The type of note.' }),
            },
            { description: 'Instructions about the order that the customer wants to submit.' },
          ),
          {
            minItems: 0,
            maxItems: 1,
            description: 'Instructions about the order that the customer wants to submit.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Properties apply to all supported country codes, except where specified.\n\nWe do not support a PATCH request on the root path and a 400 status code will be returned.\n',
  },
)

export const CheckoutUpdateResponseSchema = t.Object({
  isFulfillable: t.Boolean({ description: 'Whether the proposed order can be placed.' }),
  issues: t.Array(CheckoutIssueSchema, {
    minItems: 0,
    maxItems: 18,
    description:
      'One or more issues associated the proposed order, that may impact whether it can be placed.',
  }),
})

export const ClaimResolutionSchema = t.Union([
  t.Object(
    {
      decision: t.Optional(
        t.UnionEnum(['Accepted', 'PartiallyAccepted', 'Rejected'], {
          description:
            'Indicates whether the claim is accepted, partially accepted or rejected - claim is partially accepted if at least one of the claimed items is accepted',
          default: undefined,
        }),
      ),
      resolvedChannel: t.Optional(
        t.String({ description: 'Channel which was used to resolved the claim' }),
      ),
      resolvedDate: t.Optional(
        t.Date({ description: 'Date when decision on the claim was submitted' }),
      ),
      totalClaimedAccepted: t.Optional(
        t.Number({
          description:
            'Total claimed money accepted by the restaurant in smallest unit of relevant currency',
        }),
      ),
    },
    {
      example: {
        decision: 'Accepted',
        resolvedChannel: 'PartnerCentre',
        resolvedDate: '2020-05-28T06:40:48.1053368+00:00',
        totalClaimedAccepted: 1900,
      },
      description: 'Representation of the decision made about a claim',
    },
  ),
  t.Null(),
])

export const ItemSchema = t.Object(
  {
    additionalContext: t.Optional(
      t.Union([t.String({ description: 'Comment giving additional context' }), t.Null()]),
    ),
    decision: t.Optional(
      t.UnionEnum(['NotDecided', 'Accepted', 'Rejected'], {
        description:
          'Indicates whether decision on the claimed item was made and what was that decision',
        default: undefined,
      }),
    ),
    id: t.Optional(t.String({ description: 'Item identifier' })),
    name: t.Optional(t.String({ description: 'Item name' })),
    quantity: t.Optional(t.Number({ description: 'Quantity of items' })),
    totalClaimed: t.Optional(
      t.Number({ description: 'Total claimed money in smallest unit of relevant currency' }),
    ),
    unitPrice: t.Optional(
      t.Number({ description: 'Price of a single unit in smallest unit of relevant currency' }),
    ),
  },
  {
    example: {
      additionalContext: 'Potato skin was damaged',
      decision: 'Rejected',
      id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
      name: 'Potato skin',
      quantity: 1,
      totalClaimed: 1900,
      unitPrice: 2000,
    },
    description: 'Information about an item in the claim',
  },
)

export const ItemDecisionSchema = t.Object(
  {
    decision: t.Optional(
      t.UnionEnum(['Accepted', 'Rejected'], {
        description: 'Decision made about the item',
        default: undefined,
      }),
    ),
    id: t.Optional(t.String({ description: 'Item identifier' })),
  },
  {
    example: {
      decision: 'Accepted',
      id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
    },
    description: 'Decision on the item',
  },
)

export const JustificationSchema = t.Union([
  t.Object(
    {
      comments: t.Optional(
        t.Union([
          t.String({
            description:
              'Comment from the restaurant owner in case they rejected at least one of the items and want to type their own rejection reason',
          }),
          t.Null(),
        ]),
      ),
      reason: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'One of the predefined reasons', default: undefined },
        ),
      ),
    },
    {
      example: { comments: 'The food was packed properly', reason: 'Other' },
      description: 'The reason of the claim rejection and optional comments from the restaurant',
    },
  ),
  t.Null(),
])

export const OrderClaimRestaurantResponseSchema = t.Union([
  t.Object(
    {
      decision: t.Optional(
        t.UnionEnum(['Accepted', 'Rejected', 'PartiallyAccepted'], {
          description: 'Decision on the claim',
          default: undefined,
        }),
      ),
      items: t.Optional(
        t.Union([
          t.Array(ItemDecisionSchema, { description: 'Decisions on the items of a claim' }),
          t.Null(),
        ]),
      ),
      justification: t.Optional(JustificationSchema),
    },
    {
      example: {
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
      description: 'Restaurant response for the claim',
    },
  ),
  t.Null(),
])

export const OrderClaimSchema = t.Object(
  {
    affectedItems: t.Optional(
      t.Union([
        t.Array(ItemSchema, { description: 'Information about the claimed items' }),
        t.Null(),
      ]),
    ),
    currency: t.Optional(t.String({ description: 'Name of currency in ISO 4217 format' })),
    expirationDate: t.Optional(
      t.Date({
        description:
          'Date when the claim will be accepted automatically in case the owner of the restaurant ignores it',
      }),
    ),
    friendlyOrderReference: t.Optional(
      t.String({ description: 'Just Eat friendly order reference' }),
    ),
    id: t.Optional(t.String({ description: 'Claim identifier' })),
    issueType: t.Optional(
      t.UnionEnum(['Missing', 'Damaged', 'Cold', 'LateOrder', 'FoodNotArrived'], {
        description: 'Type of claim',
        default: undefined,
      }),
    ),
    orderId: t.Optional(t.String({ description: 'Just Eat order identifier' })),
    resolution: t.Optional(ClaimResolutionSchema),
    restaurantResponse: t.Optional(OrderClaimRestaurantResponseSchema),
    state: t.Optional(
      t.UnionEnum(['Open', 'Closed'], {
        description: 'Indicates whether a decision about the claim was made',
        default: undefined,
      }),
    ),
    submittedDate: t.Optional(t.Date({ description: 'Date when the claim was submitted' })),
    totalClaimed: t.Optional(
      t.Number({ description: 'Total claimed money in smallest unit of relevant currency' }),
    ),
  },
  {
    example: {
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
    description: 'Claim information',
  },
)

export const ClaimResponseSchema = OrderClaimSchema

export const ClaimsResponseSchema = t.Object(
  { claims: t.Optional(t.Array(OrderClaimSchema, { description: 'Array with claims' })) },
  {
    example: {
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
    description: 'Response containing claims for a restaurant which match the given filter',
  },
)

export const ClientOrderStateSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The state of the client order', default: undefined },
)

export const CodeTypeSchema = t.UnionEnum([0, 1, 2], { description: '', default: undefined })

export const CollectionActionTypeSchema = t.UnionEnum(['REPLACE', 'APPEND', 'PREPEND', 'REMOVE'], {
  default: undefined,
})

export const CommunicationPreferencesSchema = t.Object({
  marketing: t.Optional(ChannelSubscriptionsWithDerivedFieldSchema),
})

export const CommunicationTypesSchema = t.Literal('marketing')

export const CompensationReasonCodeSchema = t.UnionEnum(
  ['Unknown', 'NotSet', 'BeingPrepared', 'OnItsWay', 'Delivered'],
  { description: 'Compensation reason code', default: undefined },
)

export const CompensationReasonSchema = t.Object(
  {
    code: t.Optional(CompensationReasonCodeSchema),
    comments: t.Optional(t.Union([t.String({ description: 'Additional comments' }), t.Null()])),
    description: t.Optional(
      t.Union([t.String({ description: 'Additional description' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const MarketingErrorSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Specific details about the error that may assist the you in resolving the issue',
      }),
    ),
    errorCode: t.Optional(
      t.String({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MarketingErrorResponseSchema = t.Object(
  {
    errors: t.Optional(
      t.Union([
        t.Array(MarketingErrorSchema, {
          description: 'Underlying errors associated with the error',
        }),
        t.Null(),
      ]),
    ),
    faultId: t.Optional(
      t.String({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'Specific details about the error that may assist the you in resolving the issue',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ConflictMarketingResponseSchema = MarketingErrorResponseSchema

export const ConnectTokenRequestSchema = t.Object({
  acr_values: t.Optional(
    t.String({
      description:
        'Allows passing in additional authentication related information for the `password` grant type - the following  are special proprietary `acr_values`:\n- `idp:name_of_idp` bypasses the login/home realm screen and forwards the user directly to the selected identity provider (if allowed per client configuration)\n- `tenant:name_of_tenant` can be used to pass a tenant name to the token endpoint',
    }),
  ),
  client_id: t.String({ description: 'client identifier' }),
  client_secret: t.Optional(
    t.String({
      description:
        'The client secret - either in the post body, or as a basic authentication header.',
    }),
  ),
  code: t.Optional(
    t.String({
      description: 'The authorization code (required for `authorization_code` grant type)',
    }),
  ),
  code_verifier: t.Optional(t.String({ description: 'PKCE proof key' })),
  device_code: t.Optional(
    t.String({
      description:
        'The device code (required for `urn:ietf:params:oauth:grant-type:device_code` grant type)',
    }),
  ),
  grant_type: t.UnionEnum(
    [
      'authorization_code',
      'client_credentials',
      'password',
      'refresh_token',
      'urn:ietf:params:oauth:grant-type:device_code',
    ],
    {
      description:
        'The grant type which determines the type of flow. A custom value is also allowed.',
      default: undefined,
    },
  ),
  password: t.Optional(
    t.String({ description: 'Resource owner password (required for `password` grant type)' }),
  ),
  redirect_uri: t.Optional(
    t.String({ description: 'Required for the `authorization_code` grant type' }),
  ),
  refresh_token: t.Optional(
    t.String({ description: 'The refresh token (required for `refresh_token` grant type)' }),
  ),
  scope: t.Optional(
    t.String({
      description:
        'One or more registered scopes. If not specified, a token for all explicitly  allowed scopes will be issued.',
    }),
  ),
  username: t.Optional(
    t.String({ description: 'Resource owner username (required for `password` grant type)' }),
  ),
})

export const ConnectTokenResponseSchema = t.Object({
  access_token: t.Optional(
    t.String({
      description:
        'The access token. This is a JSON web token (JWT) encoded as Base64 URL-encoding. This is returned if the `response_type` included `token`.',
    }),
  ),
  expires_in: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of seconds until the access token expires.',
    }),
  ),
  id_token: t.Optional(
    t.String({
      description:
        'An ID token. This is a JSON web token (JWT) encoded as Base64 URL-encoding. \nThis is returned if the `response_type` included `id_token`.',
    }),
  ),
  scope: t.Optional(t.String({ description: 'The original scopes you provided.' })),
  token_type: t.Optional(
    t.String({
      description:
        'This is always `bearer`, and is returned only  when `token` is specified as a `response_type`.',
    }),
  ),
})

export const ConsumerMarketingPreferenceSchema = t.Array(
  t.Object({
    channelName: t.Optional(
      t.UnionEnum(['Email', 'Push', 'Sms'], {
        description: 'The channel name.',
        default: undefined,
      }),
    ),
    dateUpdated: t.Optional(t.Date({ description: 'The date of the marketing preference change' })),
    isSubscribed: t.Optional(t.Boolean({ description: 'Should the channel be subscribed to?' })),
  }),
)

export const ConsumerCreateSchema = t.Object(
  {
    emailAddress: t.String({
      format: 'email',
      maxLength: 160,
      description: "The consumer's email address",
    }),
    firstName: t.String({ maxLength: 160, description: "The consumer's first name" }),
    lastName: t.String({ maxLength: 160, description: "The consumer's last name" }),
    marketingPreferences: t.Optional(ConsumerMarketingPreferenceSchema),
    password: t.Optional(
      t.String({ minLength: 4, maxLength: 160, description: "The consumer's password" }),
    ),
    registrationSource: t.Optional(
      t.UnionEnum(['Native', 'Guest'], {
        description:
          'The registration source of the consumer. Australia and New Zealand only support Guest',
        default: 'Native',
      }),
    ),
  },
  {
    example: {
      emailAddress: 'consumer@just-eat.com',
      firstName: 'Bob',
      lastName: 'Smith',
      password: 'Pa55word',
      registrationSource: 'Native',
    },
  },
)

export const ConsumerCreateResponseSchema = t.Object(
  {
    token: t.String({ description: 'The One Time Access Code (OTAC)' }),
    type: t.Literal('otac', {
      description:
        'The type of token. At the moment, this will only ever be a One Time Access Code (OTAC)\n',
    }),
  },
  { example: { token: 'SKgaDl0wZxnwjNgLxBnU646PDTquWLHOyPuyzidIZIg=', type: 'otac' } },
)

export const ConsumerErrorResponseSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  codeText: t.Optional(t.String()),
})

export const ConsumerSegmentSchema = t.UnionEnum(['All', 'NewToRestaurant'], { default: undefined })

export const ConsumerOfferTypeSchema = t.UnionEnum(['Percent', 'FreeItem', 'Bogof', 'StampCard'], {
  default: undefined,
})

export const ConsumerOffersPrioritySchema = t.Object(
  {
    type: t.UnionEnum(['Exclusive', 'Stackable', 'Universal'], {
      description:
        'All offers are evaluated based on type and priority value in descending order.\nUniversal offers are always executed. Exclusive offers are evaluated after Universal offers, the first Exclusive offer triggered will return effects\nIf an Exclusive offer is triggered, the Stackable offers will be skipped.',
      default: undefined,
    }),
    value: t.Number({
      format: 'integer',
      description:
        'The offers are evaluated based on priority in descending order. The first triggered will return effects',
    }),
  },
  {
    additionalProperties: false,
    example: { type: 'Stackable', value: 1 },
    title: 'ConsumerOffersPriority',
  },
)

export const ConsumerOffersProductCategorySchema = t.Object(
  {
    categoryId: t.String({ description: 'The unique identifier of the product category.' }),
    categoryName: t.Optional(t.String({ description: 'The name of the product category.' })),
    preferableModifierIds: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'The collection of preselected modifiers for the items in category.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    example: { categoryId: 'Pizza1234', categoryName: 'Pizza' },
    title: 'ConsumerOffersProductCategory',
  },
)

export const ConsumerOffersProductSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier of the product.' }),
    preferableModifierIds: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'The collection of preselected modifiers for the item.',
        }),
        t.Null(),
      ]),
    ),
    showModifiersSelectionDialog: t.Optional(
      t.Boolean({
        description: 'Determinate if modifiers selection dialogue will be shown to customer.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { id: '6 Chicken Nuggets', preferableModifierIds: ['ketchupModifierId'] },
    title: 'ConsumerOffersProduct',
  },
)

export const ConsumerOfferQualifyingConditionsSchema = t.Object(
  {
    minimumOrderValue: t.Optional(
      t.Union([
        t.Number({
          format: 'integer',
          description:
            'The minimum order value required to be eligible for the Offer in smallest unit of relevant currency.',
        }),
        t.Null(),
      ]),
    ),
    qualifyingProductCategories: t.Optional(
      t.Union([
        t.Array(ConsumerOffersProductCategorySchema, {
          minItems: 1,
          description:
            'One of the products from category needed to be included in the basket to make offer applicable',
        }),
        t.Null(),
      ]),
    ),
    qualifyingProducts: t.Optional(
      t.Union([
        t.Array(ConsumerOffersProductSchema, {
          minItems: 1,
          description:
            'One of those products needed to be included in the basket to make offer applicable',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    example: {
      minimumOrderValue: 1000,
      qualifyingProductCategories: [{ categoryId: 'Sides111' }],
      qualifyingProducts: [{ id: 'FrenchFriesBig1' }],
    },
    title: 'ConsumerOfferQualifyingConditions',
  },
)

export const ConsumerOfferSchema = t.Object(
  {
    campaignId: t.Optional(
      t.Union([
        t.String({ description: 'The unique identifier of the offer campaign.' }),
        t.Null(),
      ]),
    ),
    consumerSegment: ConsumerSegmentSchema,
    offerId: t.String({ description: 'The unique identifier of the offer.' }),
    offerType: ConsumerOfferTypeSchema,
    priority: ConsumerOffersPrioritySchema,
    qualifyingConditions: t.Optional(ConsumerOfferQualifyingConditionsSchema),
    restaurantId: t.String({
      description: 'The unique identifier of the restaurant providing the offers.',
    }),
  },
  { additionalProperties: false, title: 'ConsumerOffer' },
)

export const ConsumerOfferNotificationSchema = t.Object(
  {
    campaignId: t.Optional(
      t.Union([
        t.String({ description: 'The unique identifier of the offer campaign.' }),
        t.Null(),
      ]),
    ),
    consumerSegment: ConsumerSegmentSchema,
    description: t.Optional(
      t.Union([t.String({ description: 'The description of the offer.' }), t.Null()]),
    ),
    offerId: t.String({ description: 'The unique identifier of the offer.' }),
    offerType: ConsumerOfferTypeSchema,
    restaurantId: t.String({
      description: 'The unique identifier of the restaurant providing the offers.',
    }),
  },
  {
    example: {
      campaignId: 'CheekyTuesday',
      consumerSegment: 'All',
      description: 'Get one free',
      offerId: '12345c',
      offerType: 'Percent',
      restaurantId: '1234567ds',
    },
    title: 'ConsumerOfferNotification',
  },
)

export const ConsumerOfferPromptSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'The description of offer to show in prompt for customer' }),
    ),
    header: t.Optional(
      t.Union([t.String({ description: 'The header to show in prompt for customer' }), t.Null()]),
    ),
    title: t.Optional(t.String({ description: 'The title to show in prompt for customer' })),
  },
  { additionalProperties: false },
)

export const ConsumerOfferStampCardDiscountSchema = t.Object(
  {
    discountCode: t.String({
      description: 'The unique code of the discount, acts as a lock object at payment stage',
    }),
    discountValue: t.Number({
      format: 'integer',
      description: 'The discount value in smallest unit of relevant currency.',
    }),
  },
  { additionalProperties: false },
)

export const ConsumerOfferBogofSchema = t.Intersect(
  [
    ConsumerOfferSchema,
    t.Object(
      {
        productCategories: t.Optional(
          t.Union([
            t.Array(ConsumerOffersProductCategorySchema, {
              minItems: 1,
              description:
                'One of the products from category needed to be included in the basket to make offer applicable.\nThe second occurrence of such product gets 100% discount',
            }),
            t.Null(),
          ]),
        ),
        products: t.Array(ConsumerOffersProductSchema, {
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
    example: {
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
  },
)

export const ConsumerOfferFreeItemSchema = t.Intersect(
  [
    ConsumerOfferSchema,
    t.Object(
      {
        freeProduct: ConsumerOffersProductSchema,
        freeProducts: t.Optional(
          t.Array(ConsumerOffersProductSchema, {
            minItems: 1,
            description: 'One or more of those products gets 100% discount applied',
          }),
        ),
        maximumRedemptions: t.Optional(
          t.Number({
            format: 'integer',
            minimum: 1,
            description: 'The maximum number of discounted items for this offer',
          }),
        ),
        prompt: ConsumerOfferPromptSchema,
        qualifyingProducts: t.Array(ConsumerOffersProductSchema, {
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
    example: {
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
        qualifyingProducts: [{ id: 'BigMacId' }, { id: 'DoubleBigMacId' }, { id: 'BigMacMenuId' }],
      },
      restaurantId: '1234sd',
    },
  },
)

export const ConsumerOfferPercentSchema = t.Intersect(
  [
    ConsumerOfferSchema,
    t.Object(
      {
        amount: t.Number({ format: 'decimal', description: 'The percentage value discount' }),
        qualifyingValue: t.Optional(
          t.Union([
            t.Number({
              format: 'integer',
              description:
                'The minimum order value required to be eligible for the Offer in smallest unit of relevant currency. [Deprecated - use `qualifyingConditions` instead]',
              deprecated: true,
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { example: { amount: 10, qualifyingConditions: { minimumOrderValue: 1500 } } },
)

export const ConsumerOfferStampCardSchema = t.Intersect([
  ConsumerOfferSchema,
  t.Object(
    {
      discounts: t.Array(ConsumerOfferStampCardDiscountSchema, {
        description: 'The list of completed stamp card discounts',
      }),
    },
    { additionalProperties: false },
  ),
])

export const ConsumerOffersBasketItemSchema = t.Object(
  {
    productId: t.Optional(
      t.Union([t.String({ description: 'The `ProductId` of basket item.' }), t.Null()]),
    ),
    quantity: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The quantity of basket item.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    example: { productId: 'BRGR123', quantity: 1 },
    title: 'ConsumerOffersBasketItem',
  },
)

export const ConsumerOffersBasketSchema = t.Object(
  {
    basketItems: t.Optional(
      t.Union([
        t.Array(ConsumerOffersBasketItemSchema, {
          description: 'The collection of the basket items.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'ConsumerOffersBasket' },
)

export const ConsumerOffersNotificationsRequestSchema = t.Object(
  {
    applicableDateTimeUtc: t.Optional(
      t.Union([
        t.Date({
          example: '2021-01-20T19:35:13.643Z',
          description:
            "Overrides the current time for determining whether offers are active.\nEnables offers to be returned that have become\ninactive after the order was added to a consumer's basket.",
        }),
        t.Null(),
      ]),
    ),
    restaurantIds: t.Array(t.String(), {
      minItems: 11,
      maxItems: 150,
      description:
        'The identifiers of the restaurants. Allows offers to be returned for many restaurants.',
    }),
  },
  {
    additionalProperties: false,
    example: {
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
    title: 'ConsumerOffersNotificationsRequest',
  },
)

export const ConsumerOffersNotificationsResponseSchema = t.Object(
  {
    offerNotifications: t.Optional(
      t.Array(ConsumerOfferNotificationSchema, {
        description:
          'Provide consumer offer notifications for given restaurants, containing offer description but not exact details like discount etc.',
      }),
    ),
  },
  {
    title: 'ConsumerOffersNotificationsResponse',
    description: 'Holder of Consumer Offer Notifications',
  },
)

export const ConsumerOffersRequestSchema = t.Object(
  {
    applicableDateTimeUtc: t.Optional(
      t.Date({
        example: '2021-01-20T19:35:13.643Z',
        description:
          'Overrides the current time for determining whether offers are active.\nEnables offers to be returned that for the time in future (e.g. Pre-order)',
      }),
    ),
    consumerId: t.Optional(t.Union([t.String({ description: 'Global Consumer Id' }), t.Null()])),
    consumerOffersBasket: ConsumerOffersBasketSchema,
    restaurantId: t.String({ minLength: 1, description: 'The identifier of the restaurant.' }),
  },
  {
    additionalProperties: false,
    example: {
      applicableDateTimeUtc: '2020-04-20T16:20:00.000Z',
      consumerOffersBasket: { basketItems: [{ productId: 'BRGR123', quantity: 1 }] },
      restaurantId: 'asd12345',
    },
    title: 'ConsumerOffersRequest',
  },
)

export const ConsumerOffersResponseSchema = t.Object(
  {
    offers: t.Optional(
      t.Array(
        t.Union([
          ConsumerOfferFreeItemSchema,
          ConsumerOfferPercentSchema,
          ConsumerOfferStampCardSchema,
          ConsumerOfferBogofSchema,
        ]),
        {
          description:
            'Provide applicable consumer offers based on provided `restaurantId` and basket content.',
        },
      ),
    ),
  },
  {
    example: {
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
          freeProducts: [{ id: '6 Chicken Nuggets', preferableModifierIds: ['ketchupModifierId'] }],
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
    title: 'ConsumerOffersResponse',
    description: 'Holder of consumer offers',
  },
)

export const ConsumerOrderGeopositionSchema = t.Object(
  {
    latitude: t.Optional(t.Number({ format: 'double', description: 'The latitude.' })),
    longitude: t.Optional(t.Number({ format: 'double', description: 'The longitude.' })),
  },
  { description: 'A geoposition.' },
)

export const ConsumerOrderAddressSchema = t.Object(
  {
    addressLines: t.Optional(t.Array(t.String(), { description: 'The lines of the address.' })),
    city: t.Optional(t.String({ description: 'The city or town.' })),
    countryCode: t.Optional(t.String({ description: 'The ISO 3166-1 alpha-2 country code.' })),
    locality: t.Optional(
      t.String({ description: 'The locality, such as a district or suburb, if any.' }),
    ),
    location: t.Optional(ConsumerOrderGeopositionSchema),
    postalCode: t.Optional(t.String({ description: 'The postal code.' })),
    region: t.Optional(
      t.String({ description: 'The region, such as a county, province or state.' }),
    ),
  },
  { description: 'A postal address.' },
)

export const ConsumerOrderApplicationInfoSchema = t.Object(
  {
    clientIdentifier: t.Optional(
      t.String({
        description:
          'The client identifier associated with the order, if any, such as a device Id or IP address.',
      }),
    ),
    feature: t.Optional(
      t.String({ description: 'The name of the Just Eat feature that placed the order.' }),
    ),
    name: t.Optional(
      t.String({ description: 'The name of the application that placed the order.' }),
    ),
    userAgent: t.Optional(
      t.String({ description: 'The User Agent of the client that placed the order.' }),
    ),
    version: t.Optional(
      t.String({ description: 'The version of the application that placed the order.' }),
    ),
  },
  { description: 'Information about an application used to place an order.' },
)

export const ConsumerOrderBulkDiscountSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({ format: 'double', description: 'The amount of the bulk discount.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the bulk discount.' })),
    productTypeId: t.Optional(
      t.String({ description: 'The Id of the product type the discount applies to.' }),
    ),
  },
  { description: 'A bulk discount.' },
)

export const ConsumerOrderDiscountSchema = t.Object(
  {
    amount: t.Optional(t.Number({ format: 'double', description: 'The amount of the discount.' })),
    name: t.Optional(t.String({ description: 'The name of the discount.' })),
  },
  { description: 'A discount.' },
)

export const ConsumerOrderMealAccessorySchema = t.Object(
  {
    accessoryId: t.Optional(t.String({ description: 'The accessory Id.' })),
    name: t.Optional(t.String({ description: 'The name of the accessory.' })),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The quantity of the accessory.',
      }),
    ),
    unitPrice: t.Optional(
      t.Number({ format: 'double', description: 'The unit price of the accessory.' }),
    ),
  },
  { description: 'An accessory for a meal.' },
)

export const ConsumerOrderMealPartSchema = t.Object(
  {
    groupId: t.Optional(t.String({ description: 'The group Id.' })),
    mealPartId: t.Optional(t.String({ description: 'The meal part Id.' })),
    name: t.Optional(t.String({ description: 'The name of the meal part.' })),
    optionalAccessories: t.Optional(
      t.Array(ConsumerOrderMealAccessorySchema, {
        description: 'The optional meal part accessories, if any.',
      }),
    ),
    requiredAccessories: t.Optional(
      t.Array(ConsumerOrderMealAccessorySchema, {
        description: 'The required meal part accessories, if any.',
      }),
    ),
    synonym: t.Optional(t.String({ description: 'The synonym of the meal part.' })),
  },
  { description: 'A part of a meal.' },
)

export const ConsumerOrderBasketItemSchema = t.Object(
  {
    bulkDiscounts: t.Optional(
      t.Array(ConsumerOrderBulkDiscountSchema, { description: 'The bulk discounts, if any.' }),
    ),
    combinedPrice: t.Optional(
      t.Number({
        format: 'double',
        description: 'The combined price for the item, including any accessories and/or discounts.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description for the item.' })),
    discounts: t.Optional(
      t.Array(ConsumerOrderDiscountSchema, { description: 'The discounts, if any.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the item.' })),
    optionalAccessories: t.Optional(
      t.Array(ConsumerOrderMealAccessorySchema, {
        description: 'The optional meal part accessories, if any.',
      }),
    ),
    parts: t.Optional(
      t.Array(ConsumerOrderMealPartSchema, { description: 'The parts of the meal, if any.' }),
    ),
    productId: t.Optional(t.String({ description: 'The product Id.' })),
    requiredAccessories: t.Optional(
      t.Array(ConsumerOrderMealAccessorySchema, {
        description: 'The required meal part accessories, if any.',
      }),
    ),
    synonym: t.Optional(t.String({ description: 'The synonym of the item.' })),
    unitPrice: t.Optional(
      t.Number({ format: 'double', description: 'The unit price for the item.' }),
    ),
  },
  { description: 'An item in a basket.' },
)

export const ConsumerOrderOfferSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The offer Id.' })),
    offerAmount: t.Optional(t.Number({ format: 'double', description: 'The value of the offer.' })),
    offerType: t.Optional(t.String({ description: 'The type of the offer.' })),
    qualifyingValue: t.Optional(
      t.Number({ format: 'double', description: 'The qualifying value for the offer.' }),
    ),
  },
  { description: 'An offer applied to a basket.' },
)

export const ConsumerOrderBasketSummaryItemSchema = t.Recursive((Self) =>
  t.Object(
    {
      accessories: t.Optional(
        t.Array(ConsumerOrderMealAccessorySchema, {
          description: 'The accessories in the basket summary item.',
        }),
      ),
      id: t.Optional(
        t.String({ description: 'The Id of the item, such as a product Id or meal part Id.' }),
      ),
      items: t.Optional(t.Array(Self, { description: 'The items in the basket summary item.' })),
      name: t.Optional(t.String({ description: 'The name of the item.' })),
      price: t.Optional(
        t.Number({
          format: 'double',
          description: 'The price of the item for the associated quantity.',
        }),
      ),
      quantity: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The quantity of the item.',
        }),
      ),
      synonym: t.Optional(t.String({ description: 'The synonym of the item.' })),
      unitPrice: t.Optional(
        t.Number({ format: 'double', description: 'The unit price of the item.' }),
      ),
    },
    { description: 'A summarised item in a basket.' },
  ),
)

export const ConsumerOrderBasketSummarySchema = t.Object(
  {
    items: t.Optional(
      t.Array(ConsumerOrderBasketSummaryItemSchema, {
        description: 'The items in the basket summary.',
      }),
    ),
  },
  { description: 'A summary of the items in the basket for an order.' },
)

export const ConsumerOrderTipItemSchema = t.Object(
  {
    amount: t.Optional(t.Number({ format: 'double', description: 'The cash value of the tip.' })),
    name: t.Optional(t.String({ description: 'The name of the type of the tip.' })),
    value: t.Optional(
      t.Number({
        format: 'double',
        description: 'The value of the tip relative to its type, such as the percentage.',
      }),
    ),
  },
  { description: 'A tip.' },
)

export const ConsumerOrderBasketInfoSchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The ISO-4217 currency code associated with the basket.' }),
    ),
    discounts: t.Optional(
      t.Record(t.String(), t.Number({ format: 'double' }), {
        description: 'The discounts applied to the basket, if any.',
      }),
    ),
    fees: t.Optional(
      t.Record(t.String(), t.Number({ format: 'double' }), {
        description: 'The fees applied to the basket, if any.',
      }),
    ),
    items: t.Optional(
      t.Array(ConsumerOrderBasketItemSchema, { description: 'The items in the basket.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Arbitrary metadata about the basket.' }),
    ),
    offers: t.Optional(
      t.Array(ConsumerOrderOfferSchema, {
        description: 'The offer discounts applied to the basket.',
      }),
    ),
    subtotal: t.Optional(
      t.Number({
        format: 'double',
        description: 'The subtotal for the basket before any discounts or fees.',
      }),
    ),
    summary: t.Optional(ConsumerOrderBasketSummarySchema),
    tips: t.Optional(
      t.Record(t.String(), ConsumerOrderTipItemSchema, {
        description: 'The tips associated with the basket.',
      }),
    ),
    total: t.Optional(
      t.Number({ format: 'double', description: 'The total value of the basket.' }),
    ),
  },
  { description: 'Information about the items in the basket for an order.' },
)

export const ConsumerOrderConsumerInfoSchema = t.Object(
  {
    contactNumber: t.Optional(t.String({ description: "The consumer's contact number." })),
    deliveryAddress: t.Optional(ConsumerOrderAddressSchema),
    email: t.Optional(t.String({ description: "The consumer's email address." })),
    id: t.Optional(t.String({ description: 'The consumer Id.' })),
    name: t.Optional(t.String({ description: "The consumer's name." })),
    timeZone: t.Optional(
      t.String({ description: 'The IANA time zone Id the consumer is located in.' }),
    ),
  },
  { description: 'Information about a consumer.' },
)

export const ConsumerOrderConsumerReviewSchema = t.Object(
  {
    comments: t.Optional(
      t.String({ description: 'Any comments left by the consumer in the review.' }),
    ),
    scores: t.Optional(
      t.Record(t.String(), t.Number({ format: 'double' }), {
        description: 'The scores given for the scored attributes of the review by the consumer.',
      }),
    ),
  },
  { description: "A consumer's review of an order." },
)

export const ConsumerOrderCuisineInfoSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The Id of the cuisine.' })),
    name: t.Optional(t.String({ description: 'The name of the cuisine.' })),
    rank: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ranking for the cuisine.',
      }),
    ),
  },
  { description: 'Information about a restaurant cuisine.' },
)

export const ConsumerOrderDateTimeRangeSchema = t.Object(
  {
    end: t.Optional(t.Date({ description: 'The end of the range.' })),
    start: t.Optional(t.Date({ description: 'The start of the range.' })),
  },
  { description: 'A range of date and time values.' },
)

export const ConsumerOrderLinkSchema = t.Object(
  {
    href: t.Optional(t.String({ description: 'The URL of the link.' })),
    templated: t.Optional(
      t.Boolean({ description: 'A value indicating whether the URL is templated.' }),
    ),
  },
  { description: 'A link to an API resource.' },
)

export const ConsumerOrderErrorResponseSchema = t.Object(
  {
    _links: t.Optional(
      t.Record(t.String(), ConsumerOrderLinkSchema, {
        description: 'The links information, if any.',
      }),
    ),
    detail: t.Optional(t.Object({}, { description: 'The optional error detail.' })),
    errorCode: t.Optional(t.String({ description: 'The API error code, if any.' })),
    errorId: t.Optional(t.String({ description: 'The error Id.' })),
    fingerprint: t.Optional(t.String({ description: 'The error fingerprint, if available.' })),
    message: t.Optional(t.String({ description: 'The error message.' })),
    requestId: t.Optional(t.String({ description: 'The request Id, if available.' })),
    statusCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status code.',
      }),
    ),
    timestamp: t.Optional(t.Date({ description: 'The timestamp of the error.' })),
    version: t.Optional(
      t.String({ description: 'The version of the API that generated the error.' }),
    ),
  },
  { description: 'An error response.' },
)

export const ConsumerOrderImageSchema = t.Object(
  {
    height: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The optional height of the image, in pixels.',
        }),
        t.Null(),
      ]),
    ),
    imageType: t.Optional(t.String({ description: 'The type of the image, such as a logo.' })),
    uri: t.Optional(t.String({ description: 'The URI of the image.' })),
    width: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The optional width of the image, in pixels.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'An image.' },
)

export const ConsumerOrderOrderInfoSchema = t.Object(
  {
    canReorder: t.Optional(
      t.Boolean({ description: 'A value indicating whether the order can be re-ordered.' }),
    ),
    createdAt: t.Optional(t.Date({ description: 'The date and time the order was created.' })),
    isAsap: t.Optional(
      t.Boolean({
        description:
          'A value indicating whether the order should be fulfilled as soon as possible.',
      }),
    ),
    isForDelivery: t.Optional(
      t.Boolean({ description: 'A value indicating whether the order is for delivery.' }),
    ),
    notes: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Any notes associated with the order given by the consumer.',
      }),
    ),
  },
  { description: 'Additional information about an order.' },
)

export const ConsumerOrderPaymentItemSchema = t.Object(
  {
    cardType: t.Optional(t.String({ description: 'The card type, such as VISA, if used.' })),
    deferredFee: t.Optional(
      t.Number({ format: 'double', description: 'The deferred fee value, if any.' }),
    ),
    fee: t.Optional(t.Number({ format: 'double', description: 'The payment fee, if any.' })),
    lastCardDigits: t.Optional(
      t.String({ description: 'The last digits of a payment card, if used.' }),
    ),
    paymentMethod: t.Optional(
      t.UnionEnum(
        ['None', 'Cash', 'Card', 'AccountCredit', 'Voucher', 'PayPal', 'Interac', 'ApplePay'],
        { description: 'The payment method, such as cash or card.', default: undefined },
      ),
    ),
    pspName: t.Optional(
      t.String({ description: 'The name of the Payment Service Provider, if any.' }),
    ),
    transactionReference: t.Optional(
      t.String({ description: 'The transaction reference, if any.' }),
    ),
    value: t.Optional(t.Number({ format: 'double', description: 'The payment value.' })),
    voucherCode: t.Optional(t.String({ description: 'The voucher code used, if any.' })),
  },
  { description: 'An individual payment.' },
)

export const ConsumerOrderTaxItemSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the tax.' })),
    rate: t.Optional(t.Number({ format: 'double', description: 'The tax rate.' })),
    value: t.Optional(t.Number({ format: 'double', description: 'The value of the tax due.' })),
  },
  { description: 'A tax item.' },
)

export const ConsumerOrderTotalsSchema = t.Object(
  {
    accountCredits: t.Optional(
      t.Number({
        format: 'double',
        description: 'The total amount of account credit(s) applied to the order.',
      }),
    ),
    complimentary: t.Optional(
      t.Number({
        format: 'double',
        description: 'The total amount of promotional credit(s) applied to the order.',
      }),
    ),
    discounts: t.Optional(
      t.Number({
        format: 'double',
        description: 'The total amount of discount(s) applied to the order.',
      }),
    ),
    fees: t.Optional(
      t.Number({ format: 'double', description: 'The total amount of fees applied to the order.' }),
    ),
    subtotal: t.Optional(
      t.Number({ format: 'double', description: 'The subtotal for the order.' }),
    ),
    taxes: t.Optional(
      t.Number({
        format: 'double',
        description: 'The total amount of taxes applied to the order.',
      }),
    ),
    tips: t.Optional(
      t.Number({ format: 'double', description: 'The total amount of tips applied to the order.' }),
    ),
    totalPaid: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The total paid for the order, after taking into account credit, vouchers etc.',
      }),
    ),
    totalToPay: t.Optional(
      t.Number({ format: 'double', description: 'The total to pay for the order.' }),
    ),
    vouchers: t.Optional(
      t.Number({
        format: 'double',
        description: 'The total amount of any voucher(s) applied to the order.',
      }),
    ),
  },
  { description: 'A class containing payment totals.' },
)

export const ConsumerOrderPaymentInfoSchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The ISO-4217 currency code associated with the payment.' }),
    ),
    fees: t.Optional(
      t.Record(t.String(), t.Number({ format: 'double' }), {
        description: 'The amount of fees applied to the order.',
      }),
    ),
    paidAt: t.Optional(
      t.Union([
        t.Date({ description: 'The date and time the order was paid for, if known.' }),
        t.Null(),
      ]),
    ),
    payments: t.Optional(
      t.Array(ConsumerOrderPaymentItemSchema, { description: 'The individual payment(s).' }),
    ),
    taxes: t.Optional(
      t.Record(t.String(), ConsumerOrderTaxItemSchema, {
        description: 'The taxes applied to the order.',
      }),
    ),
    totals: t.Optional(ConsumerOrderTotalsSchema),
  },
  { description: 'Information about a payment.' },
)

export const ConsumerOrderRestaurantCapabilitySchema = t.Object(
  {
    isCapable: t.Optional(
      t.Boolean({
        description:
          'A value indicating whether the restaurant is capable of fulfilling the capability.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Arbitrary metadata about the capability.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the capability.' })),
  },
  { description: 'A capability of a restaurant.' },
)

export const ConsumerOrderRestaurantInfoSchema = t.Object(
  {
    capabilities: t.Optional(
      t.Record(t.String(), ConsumerOrderRestaurantCapabilitySchema, {
        description: 'The capabilities of the restaurant.',
      }),
    ),
    contactNumber: t.Optional(
      t.String({ description: 'The contact telephone number for the restaurant.' }),
    ),
    cuisines: t.Optional(
      t.Array(ConsumerOrderCuisineInfoSchema, {
        description: 'The cuisines associated with the restaurant.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'The display name of the restaurant.' })),
    id: t.Optional(t.String({ description: 'The Id of the restaurant.' })),
    images: t.Optional(
      t.Record(t.String(), ConsumerOrderImageSchema, {
        description: 'The images associated with the restaurant.',
      }),
    ),
    isClosed: t.Optional(
      t.Boolean({ description: 'A value indicating whether the restaurant is currently closed.' }),
    ),
    isOffline: t.Optional(
      t.Boolean({ description: 'A value indicating whether the restaurant is currently offline.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Arbitrary metadata about the restaurant.' }),
    ),
    nextClosesAt: t.Optional(
      t.Union([
        t.Date({ description: 'The date and time the restaurant next closes, if open.' }),
        t.Null(),
      ]),
    ),
    nextOpensAt: t.Optional(
      t.Union([
        t.Date({ description: 'The date and time the restaurant next opens, if closed.' }),
        t.Null(),
      ]),
    ),
    postalAddress: t.Optional(ConsumerOrderAddressSchema),
    seoName: t.Optional(t.String({ description: 'The SEO name of the restaurant.' })),
    timeZone: t.Optional(
      t.String({ description: 'IANA time zone Id the restaurant is located in.' }),
    ),
  },
  { description: 'Information about a restaurant.' },
)

export const ConsumerOrderReviewInfoSchema = t.Object(
  {
    averageScore: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'The average score for the attributes of the review.',
        }),
        t.Null(),
      ]),
    ),
    canReview: t.Optional(
      t.Boolean({ description: 'A value indicating whether the order can be reviewed.' }),
    ),
    comments: t.Optional(
      t.String({ description: 'Any comments left by the consumer in the review.' }),
    ),
    isReviewed: t.Optional(
      t.Boolean({ description: 'A value indicating whether the order has been reviewed.' }),
    ),
    maximumScore: t.Optional(
      t.Number({
        format: 'double',
        description: 'The maximum score that can be given to an attribute of the review.',
      }),
    ),
    ratingCode: t.Optional(t.String({ description: 'The rating code for the review.' })),
    scores: t.Optional(
      t.Record(t.String(), t.Number({ format: 'double' }), {
        description: 'The scores given for the scored attributes of the review.',
      }),
    ),
  },
  { description: 'Information about the review for an order.' },
)

export const ConsumerOrderStatusHistoryItemSchema = t.Object(
  {
    confidence: t.Optional(t.String({ description: 'The confidence level of the status.' })),
    dueDate: t.Optional(
      t.Union([
        t.Date({
          description: 'The due date at the date and time associated with the timestamp, if any.',
        }),
        t.Null(),
      ]),
    ),
    reason: t.Optional(
      t.String({
        description:
          "The reason for the order's status, if known.\nIf your client does not understand this reason, assume that it has no value.",
      }),
    ),
    timestamp: t.Optional(
      t.Date({ description: 'The timestamp associated with this order status.' }),
    ),
    value: t.Optional(
      t.String({
        description: 'The order status at the date and time associated with the timestamp.',
      }),
    ),
  },
  { description: 'Information about the status of an order at a specific point in time.' },
)

export const ConsumerOrderStatusNotificationsInfoSchema = t.Object(
  {
    channelKey: t.Optional(
      t.String({ description: 'The key for the status updates notification channel, if any.' }),
    ),
    channelName: t.Optional(
      t.String({ description: 'The name of the status updates notification channel.' }),
    ),
    providerName: t.Optional(
      t.String({
        description: 'The name of the status updates notification provider, such as PubNub.',
      }),
    ),
  },
  { description: 'Status updates notification information for an order.' },
)

export const ConsumerOrderTrackingInfoSchema = t.Object(
  {
    channelKey: t.Optional(t.String({ description: 'The key for the tracking channel, if any.' })),
    channelName: t.Optional(t.String({ description: 'The name of the tracking channel.' })),
    providerName: t.Optional(
      t.String({ description: 'The name of the tracking provider, such as PubNub.' }),
    ),
  },
  { description: 'Tracking information for an order.' },
)

export const ConsumerOrderUpcomingStatusItemSchema = t.Object(
  {
    sortOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The sort order of the upcoming status.',
      }),
    ),
    value: t.Optional(t.String({ description: 'The upcoming status for the order.' })),
  },
  { description: 'Information about an upcoming status an order is expected to reach.' },
)

export const ConsumerOrderStatusInfoSchema = t.Object(
  {
    confidence: t.Optional(
      t.String({ description: "The confidence level of the order's status." }),
    ),
    currentDueDate: t.Optional(
      t.Union([t.Date({ description: 'The current due date of the order, if any.' }), t.Null()]),
    ),
    delay: t.Optional(t.String({ description: 'How delayed the order is.' })),
    estimatedCompletion: t.Optional(ConsumerOrderDateTimeRangeSchema),
    expectPreorderNotificationAt: t.Optional(
      t.Union([
        t.Date({
          description: 'The date and time the restaurant is expected to accept a preorder, if any.',
        }),
        t.Null(),
      ]),
    ),
    finishedAt: t.Optional(
      t.Union([
        t.Date({
          description: 'The date and time the order was finished, if completed successfully.',
        }),
        t.Null(),
      ]),
    ),
    history: t.Optional(
      t.Array(ConsumerOrderStatusHistoryItemSchema, {
        description: "The history of the order's statuses, if available.",
      }),
    ),
    initialDueDate: t.Optional(
      t.Union([t.Date({ description: 'The initial due date of the order, if any.' }), t.Null()]),
    ),
    isActive: t.Optional(
      t.Boolean({
        description: 'A value indicating whether the status of the order may change further.',
      }),
    ),
    isDelayed: t.Optional(
      t.Boolean({ description: 'A value indicating whether the order is delayed.' }),
    ),
    isDueDateDynamic: t.Optional(
      t.Boolean({
        description:
          'A value indicating whether the current due date was determined\ndynamically, for example from the current location of a delivery driver.',
      }),
    ),
    isRecent: t.Optional(
      t.Boolean({ description: 'A value indicating whether the order is a recent order.' }),
    ),
    notifications: t.Optional(ConsumerOrderStatusNotificationsInfoSchema),
    statusReason: t.Optional(
      t.String({
        description:
          'The reason for the status of the order, if known.\nIf your client does not understand this status reason, assume that it has no value.',
      }),
    ),
    timeZone: t.Optional(t.String({ description: 'IANA time zone Id associated with the order.' })),
    tracking: t.Optional(ConsumerOrderTrackingInfoSchema),
    upcoming: t.Optional(
      t.Array(ConsumerOrderUpcomingStatusItemSchema, {
        description: 'The expected upcoming order statuses for the order, if known.',
      }),
    ),
    value: t.Optional(t.String({ description: 'The current status of the order.' })),
  },
  { description: 'Information about the status of an order.' },
)

export const ConsumerOrderOrderSchema = t.Object(
  {
    _links: t.Optional(
      t.Record(t.String(), ConsumerOrderLinkSchema, {
        description: 'The links information, if any.',
      }),
    ),
    application: t.Optional(ConsumerOrderApplicationInfoSchema),
    basket: t.Optional(ConsumerOrderBasketInfoSchema),
    consumer: t.Optional(ConsumerOrderConsumerInfoSchema),
    friendlyId: t.Optional(t.String({ description: 'The friendly order Id.' })),
    id: t.Optional(t.String({ description: 'The Id of the order.' })),
    information: t.Optional(ConsumerOrderOrderInfoSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Arbitrary metadata about the order.' }),
    ),
    payment: t.Optional(ConsumerOrderPaymentInfoSchema),
    restaurant: t.Optional(ConsumerOrderRestaurantInfoSchema),
    review: t.Optional(ConsumerOrderReviewInfoSchema),
    status: t.Optional(ConsumerOrderStatusInfoSchema),
    tenant: t.Optional(t.String({ description: 'The tenant associated with the order.' })),
    timestamp: t.Optional(
      t.Date({
        description: 'The UTC timestamp of the date and time that the response was generated at.',
      }),
    ),
  },
  { description: 'An order.' },
)

export const ConsumerOrderPaginationInfoSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The current number of results.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), ConsumerOrderLinkSchema, { description: 'The pagination links.' }),
    ),
    token: t.Optional(
      t.String({ description: 'The pagination token for the next page of results, if any.' }),
    ),
    total: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The total number of results, if known.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Pagination information for a request.' },
)

export const ConsumerOrderOrderHistorySchema = t.Object(
  {
    _links: t.Optional(
      t.Record(t.String(), ConsumerOrderLinkSchema, {
        description: 'The links information, if any.',
      }),
    ),
    _pagination: t.Optional(ConsumerOrderPaginationInfoSchema),
    consumerId: t.Optional(t.String({ description: 'The Id of the consumer.' })),
    orders: t.Optional(
      t.Array(ConsumerOrderOrderSchema, { description: "The consumer's orders." }),
    ),
    tenant: t.Optional(t.String({ description: 'The tenant associated with the consumer.' })),
    timestamp: t.Optional(
      t.Date({
        description: 'The UTC timestamp of the date and time that the response was generated at.',
      }),
    ),
  },
  { description: 'The order history of a consumer.' },
)

export const ConsumerOrderOrderStatusSchema = t.Object(
  {
    consumerId: t.Optional(
      t.String({ description: 'The Id of consumer associated with the order.' }),
    ),
    id: t.Optional(t.String({ description: 'The Id of the order.' })),
    isForDelivery: t.Optional(
      t.Boolean({ description: 'A value indicating whether the order is for delivery.' }),
    ),
    restaurantName: t.Optional(
      t.String({ description: 'The name of the restaurant associated with the order.' }),
    ),
    status: t.Optional(ConsumerOrderStatusInfoSchema),
    tenant: t.Optional(t.String({ description: 'The tenant associated with the order.' })),
    timestamp: t.Optional(
      t.Date({
        description: 'The UTC timestamp of the date and time that the response was generated at.',
      }),
    ),
  },
  { description: 'The status of an order.' },
)

export const ConsumerOrderReorderResponseSchema = t.Object(
  {
    basketId: t.Optional(t.String({ description: 'The basket Id.' })),
    menuId: t.Optional(t.String({ description: 'The menu Id.' })),
    restaurantId: t.Optional(t.String({ description: 'The restaurant Id.' })),
    restaurantSeoName: t.Optional(t.String({ description: 'The restaurant SEO name.' })),
    serviceType: t.Optional(
      t.String({ description: 'The service type, such as collection or delivery.' }),
    ),
    tenant: t.Optional(t.String({ description: 'The tenant.' })),
    unavailableProductIds: t.Optional(
      t.Array(t.String(), { description: 'The unavailable product Ids.' }),
    ),
  },
  { additionalProperties: false, description: 'A reorder response.' },
)

export const ConsumerOrdersPlacementLinkSchema = t.Object(
  {
    href: t.Optional(t.String({ description: 'The URL of the link.' })),
    templated: t.Optional(
      t.Boolean({ description: 'A value indicating whether the URL is templated.' }),
    ),
  },
  { additionalProperties: false, description: 'A link to an API resource.' },
)

export const ConsumerOrdersPlacementErrorResponseSchema = t.Object(
  {
    _links: t.Optional(
      t.Record(t.String(), ConsumerOrdersPlacementLinkSchema, {
        description: 'The links information, if any.',
      }),
    ),
    detail: t.Optional(
      t.Union([t.Object({}, { description: 'The optional error detail.' }), t.Null()]),
    ),
    errorCode: t.Optional(t.String({ description: 'The API error code.' })),
    errorId: t.Optional(t.String({ description: 'The API error Id.' })),
    fingerprint: t.Optional(
      t.Union([t.String({ description: 'The error fingerprint, if available.' }), t.Null()]),
    ),
    message: t.Optional(t.Union([t.String({ description: 'The error message.' }), t.Null()])),
    requestId: t.Optional(
      t.Union([t.String({ description: 'The request Id, if available.' }), t.Null()]),
    ),
    statusCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status code.',
      }),
    ),
    timestamp: t.Optional(t.Date({ description: 'The timestamp of the error.' })),
    version: t.Optional(
      t.Union([
        t.String({ description: 'The version of the API that generated the error.' }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    example: {
      _links: {},
      errorCode: 'ErrorCode',
      errorId: 'c9e62582-4dbe-4eac-a982-b3fa2cb04fa0',
      message: 'An error occurred.',
      requestId: '8000024c-0002-fe00-b63f-84710c7967bb',
      statusCode: 500,
      timestamp: '2019-04-16T17:52:50.000Z',
      version: '1.0.1012 (377c04c)',
    },
    description: 'An error response.',
  },
)

export const ConsumerOrdersPlacementReferralStateSchema = t.UnionEnum(['None', 'ReferredByWeb'], {
  description: 'Order referral source',
  default: undefined,
})

export const ConsumerOrdersPlacementRequestV1Schema = t.Object(
  {
    applicationId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The Id of application that is placing the order.',
    }),
    applicationName: t.Optional(
      t.Union([
        t.String({ description: 'The name of application that is placing the order.' }),
        t.Null(),
      ]),
    ),
    applicationVersion: t.String({
      description: 'The version of application that is placing the order.',
    }),
    basketId: t.String({ description: 'The basket Id.' }),
    customerNotes: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description:
            'Dictionary of the customer notes to add to the order. The keys of the dictionary are the notes capabilities that the restaurant has.',
        }),
        t.Null(),
      ]),
    ),
    deviceId: t.String({
      description: 'The identifier/ip of the device that is placing the order.',
    }),
    deviceName: t.String({ description: 'The name of the device that is placing the order.' }),
    referralState: t.Optional(ConsumerOrdersPlacementReferralStateSchema),
    removedIngredientsEnabled: t.Optional(
      t.Boolean({
        description: 'A value indicating whether the basket contains removed ingredients.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
    description: 'An object representing the request to place an order for a given basket Id.',
  },
)

export const ConsumerOrdersPlacementRequestV2Schema = t.Object(
  {
    basketId: t.String({ description: 'The basket Id.' }),
    customerNotes: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description:
            'Dictionary of the customer notes to add to the order. The keys of the dictionary are the notes capabilities that the restaurant has.',
        }),
        t.Null(),
      ]),
    ),
    referralState: t.Optional(ConsumerOrdersPlacementReferralStateSchema),
  },
  {
    additionalProperties: false,
    example: {
      basketId: 'basket_gh23i_PS4_',
      customerNotes: {
        NoteForDriver: 'Call me when you get here',
        NoteForRestaurant: 'No mayonnaise',
      },
      referralState: 'ReferredByWeb',
    },
    description: 'An object representing the request to place an order for a given basket Id.',
  },
)

export const ConsumerOrdersPlacementResponseSchema = t.Object(
  {
    friendlyOrderId: t.Optional(t.String({ description: 'The friendly order Id.' })),
    orderId: t.Optional(t.String({ description: 'The id of the order.' })),
  },
  { additionalProperties: false, description: 'An order placement response.' },
)

export const ConsumerStatusSchema = t.UnionEnum([0, 1, 2], { description: '', default: undefined })

export const CourierFeedbackRequestSchema = t.Object(
  {
    additionalComment: t.Optional(
      t.Union([
        t.String({
          maxLength: 210,
          description: 'An additional free form comment accompanying the feedback',
        }),
        t.Null(),
      ]),
    ),
    isPositiveFeedback: t.Boolean({
      description: 'A flag to determine if the feedback is overall positive',
    }),
    reasons: t.Optional(
      t.Array(t.String(), { description: 'A list of reasons describing the feedback' }),
    ),
  },
  {
    example: {
      additionalComment: 'Went above and beyond',
      isPositiveFeedback: true,
      reasons: ['had thermal bag', 'friendly'],
    },
  },
)

export const CourierStatusSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'The courier application status. A courier could have one of these status associated with their application, here is a brief example of each status. <p>`ON-BOARDING` - Courier is actively trying to be on-boarded and will progress through the courier on-boarding program</p><p>`STALLED` - Courier has not proceeded with a step inside the courier on-boarding program for 14 days and will not to proceed further</p><p>`SURPLUS` - Zone has been closed for On-boarding; courier cannot proceed until zone on-boarding re-opens</p><p>`ACTIVE` - Courier has interacted with the app within the last two weeks and will be automatically scheduled based on their availability, receive notifications and may complete orders</p><p>`INACTIVE` - Courier has not interacted with the app for at least two weeks, and will not be scheduled for shifts. May interact with the app to convert their status to active, and be eligible for shifts and deliveries</p><p>`RELIABILITY_ISSUES` - No longer in use, historically account was suspended due to frequent flakes or rejected orders</p><p>`VEHICLE_ISSUES` - Account suspended due to reported vehicle problems, but may reactivate by contacting courier support</p><p>`INCIDENT_ISSUES` - Account suspended indefinitely due to significant concern (used exclusively by Incidents team)</p><p>`OTHER_ACCOUNT_ISSUES` - General account suspension, usually in connection with problems not categorised under regular courier status</p><p>`EXPIRED_DOCUMENTS` - General account suspension, typically for expired right to work documentation</p><p>`REJECTED` - Applicant did not meet minimum requirements for access to the network</p><p>`WITHDRAWN` - Applicant decided not to proceed with onboarding</p><p>`BANNED` - Courier’s access to the network was revoked following escalation</p><p>`LEFT_NETWORK` - Courier voluntarily left the network</p>',
    default: undefined,
  },
)

export const JobStatusSchema = t.UnionEnum(
  [
    'UNASSIGNED',
    'ASSIGNED_PENDING_ACCEPTED',
    'ASSIGNED',
    'ACCEPTED',
    'PARKING',
    'ARRIVED',
    'ENTERED',
    'COMPLETED',
  ],
  { description: 'All possible job status during a delivery process.', default: undefined },
)

export const OrderCancelledSchema = t.Object(
  {
    cancellationTime: t.Optional(
      t.Number({
        format: 'integer',
        example: 1593444834,
        description: 'Current timestamp for the cancelled order.',
      }),
    ),
    collectJobStatus: t.Optional(JobStatusSchema),
    courierId: t.Optional(
      t.String({
        example: '53c3afb5-fcs5-4941-be6d-2179f812sc8d',
        description: 'Courier identifier for the cancelled order.',
      }),
    ),
    deliveryId: t.Optional(
      t.String({
        example: '53c3afb5-fcs5-4941-be6d-2179f812sc8d',
        description: 'Deliver identifier for the cancelled order.',
      }),
    ),
    isAlcoholDelivery: t.Optional(
      t.Boolean({ description: 'The cancelled order contains alcoholic products when true.' }),
    ),
    isCashPayment: t.Optional(
      t.Boolean({ description: 'The cancelled order was cash payment when true.' }),
    ),
    orderNumber: t.Optional(
      t.String({ example: '10113445', description: 'Order number for the cancelled order.' }),
    ),
    restaurantName: t.Optional(
      t.String({ example: 'MacDonalds', description: 'Restaurant name for the cancelled order.' }),
    ),
  },
  { description: 'The order cancelled object holds the details of a cancelled order.' },
)

export const DoNotUseStatusSchema = t.UnionEnum(
  ['IN_USE', 'NOT_IN_USE', 'UNRESPONSIVE', 'PAUSE_ORDERS', 'CANCELLATION'],
  { description: 'The usability status of a courier', default: undefined },
)

export const SyncFlexStateTypeSchema = t.UnionEnum(['CODE_RED', 'OPEN', 'SEEKING', 'CLOSED'], {
  description:
    '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
  default: undefined,
})

export const CourierZoneFlexStateSchema = t.Object(
  {
    deliveryZoneId: t.Optional(
      t.String({
        example: '53c3afb5-fcs5-4941-be6d-2179f812sc8d',
        description: 'Delivery zone identifier for flex state.',
      }),
    ),
    deliveryZoneName: t.Optional(
      t.String({ example: 'Winnipeg SW', description: 'Delivery zone name for flex state.' }),
    ),
    flexAvailable: t.Optional(t.Boolean({ description: 'Flex states are enabled when true' })),
    flexStateType: t.Optional(SyncFlexStateTypeSchema),
  },
  {
    description:
      'The courier zone flex state object, contains the flex state type and the flex availability status for a given delivery zone.',
  },
)

export const FeesSchema = t.Object(
  {
    bonuses: t.Optional(
      t.Array(BonusSummarySchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'List of bonuses that may be granted to the courier under specific situations.',
      }),
    ),
    deliveryFee: t.Optional(
      t.Number({
        format: 'integer',
        example: 500,
        description: 'Delivery fee paid by the customer',
      }),
    ),
    driveScoreSubsidy: t.Optional(
      t.Number({
        format: 'integer',
        example: 200,
        description: 'Drive score subsidy paid to courier',
      }),
    ),
    jobPay: t.Optional(
      t.Number({
        format: 'integer',
        example: 100,
        description:
          'Job pay is the sum of the pay components subsidy, drive score subsidy and delivery fee.',
      }),
    ),
    reimbursements: t.Optional(
      t.Number({
        format: 'integer',
        example: 100,
        description:
          'Reimbursements paid to courier. This might occur in the event of an order cancellation, order other refundable reasons.',
      }),
    ),
    subsidy: t.Optional(
      t.Number({ format: 'integer', example: 90, description: 'Skip subsidy paid to courier' }),
    ),
    tip: t.Optional(
      t.Number({
        format: 'integer',
        example: 180,
        description: 'Tip the courier might get from customers when an order is placed',
      }),
    ),
  },
  { description: 'The calculated courier payment components.' },
)

export const JobTypeSchema = t.UnionEnum(['COLLECT', 'DELIVER'], {
  description:
    'The job type classifies the type of job assigned to the courier. When an order is placed by the customer, two jobs are created for the courier, a collect job and a deliver job, basically the courier have to complete both jobs, first the collect job, which is the one where the order is collected from the restaurant and the deliver job as the job of delivering the order to the customer.',
  default: undefined,
})

export const SyncPaymentTypeSchema = t.UnionEnum(['PAID', 'UNPAID'], {
  description: 'The order payment status.',
  default: undefined,
})

export const JobDetailsSchema = t.Object(
  {
    alcoholDelivery: t.Optional(
      t.Boolean({ description: 'The order contains alcoholic products when true.' }),
    ),
    amount: t.Optional(
      t.Number({
        format: 'integer',
        example: 0,
        description:
          "The courier's balance regarding the job. When cash orders happen usually the courier pays out of his pocket, that would add credit to him until he's paid in full.",
      }),
    ),
    courierId: t.Optional(
      t.String({
        example: '61376a78-12e1-4f11-bba2-2097a65s2d75',
        description: 'Courier identifier for the job details',
      }),
    ),
    deliveryId: t.Optional(
      t.String({
        example: '61376a78-12e1-4f11-bba2-2097a65s2d75',
        description: 'Delivery identifier for the job.',
      }),
    ),
    destination: t.Optional(AddressSchema),
    distance: t.Optional(
      t.Number({
        format: 'integer',
        description: 'The distance between the courier location and the job destination.',
      }),
    ),
    fees: t.Optional(FeesSchema),
    groceryDelivery: t.Optional(
      t.Boolean({ description: 'The order contains grocery delivery when true.' }),
    ),
    jobType: t.Optional(JobTypeSchema),
    orderNumber: t.Optional(
      t.String({
        example: '10113045',
        description: 'Incrementing number generated for each particular order.',
      }),
    ),
    paymentType: t.Optional(SyncPaymentTypeSchema),
    restaurantName: t.Optional(
      t.String({ example: 'MacDonalds', description: "Restaurant's name." }),
    ),
    status: t.Optional(JobStatusSchema),
    time: t.Optional(
      t.Number({ format: 'long', example: 1593444834, description: 'Job creation time stamp.' }),
    ),
  },
  { description: 'The details of a job which may be assigned to a courier for delivery.' },
)

export const OrderAcceptanceTimesSchema = t.Object(
  {
    currentSystemTimestamp: t.Optional(
      t.Number({
        format: 'integer',
        example: 1593444834,
        description: 'The time the delivery offer was made to the courier.',
      }),
    ),
    expirationTimestamp: t.Optional(
      t.Number({
        format: 'integer',
        example: 1593444834,
        description:
          'The time when the offer to the courier will expire. Usually the courier has 60 seconds to accept a new offer.',
      }),
    ),
    viewedTimestamp: t.Optional(
      t.Number({
        format: 'integer',
        example: 1593444834,
        description: 'The time the delivery offer was viewed by the courier',
      }),
    ),
  },
  { description: 'The acceptance times used to present the offer to the courier.' },
)

export const ShiftTypeSchema = t.UnionEnum(
  ['REGULAR', 'ON_CALL', 'OVERFLOW', 'ALCOHOL_ELIGIBLE', 'UNKNOWN'],
  { description: 'The types of shifts available for the couriers.', default: undefined },
)

export const VehicleSchema = t.UnionEnum(['CAR', 'BICYCLE', 'TRICYCLE', 'VAN', 'TRUCK'], {
  description: 'All The types of vehicle available.',
  default: undefined,
})

export const ShiftSchema = t.Object(
  {
    deliveryZoneId: t.Optional(
      t.String({
        example: '53c3afb5-fcs5-4941-be6d-2179f812sc8d',
        description: 'Delivery zone id the shift was created for.',
      }),
    ),
    endDate: t.Optional(
      t.Number({ format: 'integer', description: 'Timestamp for when the shift was ended.' }),
    ),
    id: t.Optional(
      t.String({
        example: '53c3afb5-fcs5-4941-be6d-2179f812sc8d',
        description: 'Shift identifier.',
      }),
    ),
    shiftType: t.Optional(ShiftTypeSchema),
    startDate: t.Optional(
      t.Number({ format: 'integer', description: 'Timestamp for when the shift was started.' }),
    ),
    vehicle: t.Optional(VehicleSchema),
  },
  { description: 'The shift object associated with a courier on a courier sync payload update.' },
)

export const TopUpPromotionSchema = t.Object(
  {
    currentAcceptanceRate: t.Optional(
      t.Number({
        format: 'integer',
        example: 9500,
        description: 'The current order acceptance rate calculated for the courier.',
      }),
    ),
    requiredAcceptanceRate: t.Optional(
      t.Number({
        format: 'integer',
        example: 8000,
        description:
          'The required acceptance rate the courier should have to be eligible for top up bonus subsidy.',
      }),
    ),
    showAcceptanceRate: t.Optional(
      t.Boolean({ description: 'Enables showing the courier acceptance rate when true' }),
    ),
  },
  { description: 'The zone profile object for a given delivery zone.' },
)

export const CourierSyncSchema = t.Object(
  {
    cancelledOrderSummaries: t.Optional(
      t.Array(OrderCancelledSchema, {
        minItems: 1,
        maxItems: 1,
        description: 'List with a summary of all the cancelled orders associated with the courier.',
      }),
    ),
    checkedInState: t.Optional(CheckedInStateSchema),
    doNotUseStatus: t.Optional(DoNotUseStatusSchema),
    earlyCheckoutAvailable: t.Optional(
      t.Boolean({
        description: 'The possibility of an early checkout of the shift is available when true.',
      }),
    ),
    firstName: t.Optional(
      t.String({
        example: 'John',
        description:
          'First name of the courier in which the updated sync payload was requested for.',
      }),
    ),
    flexStateForAssignedZones: t.Optional(
      t.Array(CourierZoneFlexStateSchema, {
        minItems: 2,
        maxItems: 2,
        description:
          'List of flex state types for each delivery zone the courier is currently on a delivery process or have already delivered orders.',
      }),
    ),
    isLiveFlexStatesAvailable: t.Optional(
      t.Boolean({ description: 'The live flex states are enabled when true.' }),
    ),
    jobs: t.Optional(
      t.Array(JobDetailsSchema, {
        minItems: 2,
        maxItems: 2,
        description: 'The list of jobs assigned to the courier.',
      }),
    ),
    lastName: t.Optional(
      t.String({
        example: 'Doe',
        description:
          'Last name of the courier in which the updated sync payload was requested for.',
      }),
    ),
    localSaveSeconds: t.Optional(
      t.Number({
        format: 'integer',
        example: 5,
        description:
          'Static value with the amount of seconds the application is supposed to save a fresh courier location. The logic implemented expects the application to save a new location when the elapsed seconds is greater equal than local send seconds.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'John Doe',
        description: 'Name of the courier in which the updated sync payload was requested for.',
      }),
    ),
    orderAcceptanceTimes: t.Optional(OrderAcceptanceTimesSchema),
    remainingJobs: t.Optional(
      t.Number({
        format: 'integer',
        example: 2,
        description: 'Amount of remaining jobs assignable to the courier.',
      }),
    ),
    serverGateMeters: t.Optional(
      t.Number({
        format: 'integer',
        example: 0,
        description:
          'Static value with the distance in meters the application is supposed to send a fresh location to the server. The logic implemented expects the application to send a new location to the server when the distance to the previous location is greater equal than server gate meters.',
      }),
    ),
    serverSendSeconds: t.Optional(
      t.Number({
        format: 'integer',
        example: 60,
        description:
          'Static value with the amount of seconds the application is supposed to send a fresh location to the server. The logic implemented expects the application to send a new location to the server when the elapsed seconds is greater equal than server send seconds.',
      }),
    ),
    shift: t.Optional(ShiftSchema),
    status: t.Optional(CourierStatusSchema),
    timestamp: t.Optional(
      t.Number({
        format: 'long',
        example: 1593444834,
        description: 'Current timestamp for the courier sync updated payload.',
      }),
    ),
    timezone: t.Optional(
      t.String({
        example: 'GMT-6',
        description: 'Time zone in which the courier shift was started.',
      }),
    ),
    topUpPromotion: t.Optional(TopUpPromotionSchema),
    totalDeliveries: t.Optional(
      t.Number({
        format: 'integer',
        example: 11,
        description: 'Number of deliveries completed by the courier.',
      }),
    ),
  },
  {
    description:
      'The courier sync payload holds the updated values for deliveries, personal information, location and shifts associated with a particular courier.',
  },
)

export const CreateAttemptedDeliveryQuerySchema = t.Object(
  {
    ReasonCode: t.Optional(
      t.UnionEnum(['ProblemWithAddress', 'NoAnswer'], {
        description: 'The reason the attempted delivery event was created',
        default: undefined,
      }),
    ),
  },
  { example: { ReasonCode: 'ProblemWithAddress' } },
)

export const CreateCancellationQuerySchema = t.Object(
  {
    comments: t.Optional(t.Union([t.String({ description: 'Additional comments' }), t.Null()])),
    reasonCode: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'rest_cancelled_customer_requested',
            'rest_cancelled_customer_absent',
            'rest_cancelled_out_of_stock',
            'rest_cancelled_drivers_unavailable',
            'rest_cancelled_fake_order',
            'rest_cancelled_too_busy',
            'rest_cancelled_other',
          ],
          { description: 'Reason for order cancellation', default: undefined },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const CreateModifierSchema = t.Object({
  ModifierId: t.Optional(t.String()),
  Quantity: t.Optional(t.Number({ format: 'integer' })),
})

export const CreateModifierGroupSchema = t.Object({
  ModifierGroupId: t.Optional(t.String()),
  Modifiers: t.Optional(t.Array(CreateModifierSchema)),
})

export const CreateRemovedIngredientSchema = t.Object({ Details: t.Optional(t.String()) })

export const CreateProductSchema = t.Object({
  Date: t.Optional(t.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  ModifierGroups: t.Optional(t.Union([t.Array(CreateModifierGroupSchema), t.Null()])),
  ProductId: t.Optional(t.String()),
  Quantity: t.Optional(t.Number({ format: 'integer' })),
  RemovedIngredients: t.Optional(t.Union([t.Array(CreateRemovedIngredientSchema), t.Null()])),
})

export const CreateDealGroupSchema = t.Object({
  DealGroupId: t.Optional(t.String()),
  Products: t.Optional(t.Array(CreateProductSchema)),
})

export const CreateDealSchema = t.Object({
  Date: t.Optional(t.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  DealGroups: t.Optional(t.Array(CreateDealGroupSchema)),
  ProductId: t.Optional(t.String()),
  Quantity: t.Optional(t.Number({ format: 'integer' })),
})

export const CreateGeoLocationSchema = t.Object({
  Latitude: t.Optional(t.Number({ format: 'decimal' })),
  Longitude: t.Optional(t.Number({ format: 'decimal' })),
})

export const CreateLocationSchema = t.Object({
  GeoLocation: t.Optional(t.Union([CreateGeoLocationSchema, t.Null()])),
  ZipCode: t.Optional(t.String()),
})

export const VariationModifierResponseSchema = t.Object(
  {
    AdditionalPrice: t.Optional(
      t.Number({ format: 'double', description: 'The additional price' }),
    ),
    ModifierGroupId: t.Optional(t.String({ description: 'Id of the modifier group' })),
    Selected: t.Optional(
      t.Boolean({ description: 'Whether this modifier is permitted on this variation' }),
    ),
    VariationId: t.Optional(t.String({ description: 'Id of the variation' })),
    VariationName: t.Optional(t.String({ description: 'Name of the variation' })),
  },
  {
    example: {
      AdditionPrice: 12.34,
      ModifierGroupId: '2',
      Selected: true,
      VariationId: '3',
      VariationName: 'Large',
    },
  },
)

export const UpdateModifierRequestSchema = t.Object(
  {
    AdditionPrice: t.Optional(t.Number({ format: 'double', description: 'Additional price' })),
    Id: t.Optional(t.String({ description: 'Id' })),
    Name: t.Optional(t.String({ description: 'Name' })),
    Variations: t.Optional(
      t.Array(VariationModifierResponseSchema, {
        uniqueItems: false,
        description: 'Variations permitted',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const UpdateModifierGroupRequestSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'Id' })),
    Modifiers: t.Optional(
      t.Array(UpdateModifierRequestSchema, {
        uniqueItems: false,
        description: 'Modifiers within this group',
      }),
    ),
    Name: t.Optional(t.String({ description: 'Name' })),
  },
  {
    example: {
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
  },
)

export const UpdateMenuItemVariationRequestSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'Id' })),
    Name: t.Optional(t.String({ description: 'Name' })),
    Price: t.Optional(t.Number({ format: 'double', description: 'Price' })),
  },
  { example: { Id: '12', Name: 'Extra-mega-large', Price: 50 } },
)

export const CreateMenuItemRequestSchema = t.Object(
  {
    Category: t.Optional(CategoryRequestSchema),
    Description: t.Optional(t.String({ description: 'Description of the Menu Item' })),
    HasAllergens: t.Optional(t.Boolean({ description: 'Whether the menu item has any allergens' })),
    Labels: t.Optional(
      t.Array(t.String(), { uniqueItems: false, description: 'Labels of the Menu Item' }),
    ),
    Name: t.String({ description: 'Name of the Menu Item' }),
    OptionGroups: t.Optional(
      t.Array(UpdateModifierGroupRequestSchema, {
        uniqueItems: false,
        description: 'A list of options groups of the Menu Item',
      }),
    ),
    PreferenceGroups: t.Optional(
      t.Array(UpdateModifierGroupRequestSchema, {
        uniqueItems: false,
        description: 'A list of preference groups of the Menu Item',
      }),
    ),
    ReceiptNumber: t.Optional(
      t.String({ description: 'The Receipt number or kitchen number of the Menu Item' }),
    ),
    Variations: t.Optional(
      t.Array(UpdateMenuItemVariationRequestSchema, {
        uniqueItems: false,
        description: 'Any variations of the Menu Item',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const CreateMessageModelSchema = t.Object(
  {
    city: t.Optional(
      t.Union([
        t.String({
          example: 'london',
          description: 'City this order is located in.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    countryCode: t.Optional(
      t.Union([
        t.String({
          example: 'gb',
          description: '2 letter ISO code for the country this ticket is about.',
        }),
        t.Null(),
      ]),
    ),
    description: t.String({
      example: 'Scoober Test',
      description: 'Description, main body, of the message to send.',
    }),
    reason: t.String({
      example: 'front_line_reason_food_quality_cold_crushed_spilled',
      description: 'Scoober contact reason for this ticket.',
    }),
    restaurantId: t.Optional(
      t.Union([
        t.String({ example: '1234567', description: 'Restaurant Id of the order.' }),
        t.Null(),
      ]),
    ),
    scooberJobId: t.Optional(
      t.Union([t.String({ example: 'en', description: 'Scoober job ID, if known.' }), t.Null()]),
    ),
    status: t.String({ example: 'new', description: 'Status of the Zendesk ticket.' }),
    subject: t.String({ example: 'Scoober Test', description: 'Subject of the message to send.' }),
    ticketId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1234,
      description: 'Zendesk ticket ID this message is about.',
    }),
  },
  { description: 'Information needed to create a message for the Scoober ops team' },
)

export const CreateOffersRequestSchema = t.Object(
  {
    daysOfWeek: t.Optional(
      t.Array(
        t.UnionEnum(
          ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          { default: undefined },
        ),
        { uniqueItems: true, description: 'Days of week to run the offer' },
      ),
    ),
    endDate: t.Optional(t.Union([t.Date({ description: 'The date when offer ends' }), t.Null()])),
    endTime: t.Optional(
      t.Union([
        t.String({ format: 'time', description: 'Timestamp when offer ends during the day' }),
        t.Null(),
      ]),
    ),
    freeProducts: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            id: t.Optional(t.String({ description: 'The unique identifier of the product.' })),
            modifiers: t.Optional(
              t.Union([
                t.Array(
                  t.Object({
                    modifierId: t.Optional(
                      t.String({ description: 'The unique identifier of the modifier.' }),
                    ),
                    quantity: t.Optional(
                      t.Integer({
                        format: 'int32',
                        minimum: -2147483648,
                        maximum: 2147483647,
                        description: 'The required quantity of the modifier.',
                      }),
                    ),
                  }),
                  { description: 'The collection of preselected modifiers for the item.' },
                ),
                t.Null(),
              ]),
            ),
          }),
          { description: 'The product that gets 100% discount applied' },
        ),
        t.Null(),
      ]),
    ),
    offerDescription: t.Optional(
      t.Union([t.String({ description: 'The description of the offer.' }), t.Null()]),
    ),
    offerTemplateId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Internal id of offer template',
      }),
    ),
    qualifyingProductIds: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'One of those products needed to be included in the collection of products to make offer applicable',
        }),
        t.Null(),
      ]),
    ),
    qualifyingValue: t.Optional(
      t.Union([
        t.Object(
          {
            currency: t.Optional(t.String({ description: 'Currency code in ISO 4217 format' })),
            value: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Smallest unit of local currency',
              }),
            ),
          },
          { description: 'Minimum qualifying value for offer to be applied' },
        ),
        t.Null(),
      ]),
    ),
    startDate: t.Optional(
      t.Union([t.Date({ description: 'The date when offer starts' }), t.Null()]),
    ),
    startTime: t.Optional(
      t.Union([
        t.String({ format: 'time', description: 'Timestamp when offer starts during the day' }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      daysOfWeek: ['Monday', 'Friday'],
      endDate: '2019-09-03',
      endTime: '13:00:00',
      offerDescription: 'This is offer description',
      offerTemplateId: 333,
      qualifyingValue: { currency: 'GBP', value: 1000 },
      startDate: '2019-08-06',
      startTime: '12:00:00',
    },
    description: 'The request object for creating of new offer group.',
  },
)

export const CreateOrderDetailsSchema = t.Object({ Location: t.Optional(CreateLocationSchema) })

export const CreateRequestSchema = t.Object(
  {
    Deals: t.Optional(
      t.Union([
        t.Array(CreateDealSchema, { description: 'All deals to added to new basket.' }),
        t.Null(),
      ]),
    ),
    MenuGroupId: t.Optional(t.String()),
    OrderDetails: t.Optional(CreateOrderDetailsSchema),
    Products: t.Optional(
      t.Union([
        t.Array(CreateProductSchema, { description: 'All products to added to new basket.' }),
        t.Null(),
      ]),
    ),
    RestaurantSeoName: t.Optional(
      t.Union([
        t.String({
          description:
            'A unique per tenant identifier for a restaurant used for external operations.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'The request object for creating a basket.' },
)

export const CreateRestaurantCompensationQuerySchema = t.Object(
  {
    Comments: t.Optional(t.String({ description: 'Any other comments to add to the request' })),
    ReasonCode: t.Optional(
      t.UnionEnum(['NotSet', 'BeingPrepared', 'OnItsWay', 'Delivered', 'Unknown'], {
        description: 'The reason why compensation is due',
        default: undefined,
      }),
    ),
  },
  { example: { Comments: 'Driver had just left the restaurant', ReasonCode: 'OnItsWay' } },
)

export const CreateSupportTicketRequestSchema = t.Object(
  {
    message: t.Optional(t.String({ description: 'The message with the support details' })),
    subject: t.Optional(t.String({ description: 'Subject of the ticket' })),
    type: t.Optional(t.String({ description: 'Type the ticket belongs to' })),
  },
  {
    example: {
      message: 'Change weekly budget',
      subject: 'Top Placement - Interest',
      type: 'top_placement__interest',
    },
    description: 'Request containing support ticket information',
  },
)

export const CreateTicketModelSchema = t.Object(
  {
    city: t.Optional(
      t.Union([
        t.String({
          example: 'london',
          description: 'City of the delivery in question of this ticket.',
        }),
        t.Null(),
      ]),
    ),
    country: t.Optional(
      t.Union([
        t.String({
          example: 'gb',
          description:
            '2 letter ISO code of the country this pertains to. Will be inferred from queried API.',
        }),
        t.Null(),
      ]),
    ),
    courier: t.Optional(
      t.Union([
        t.String({ example: 'scoober', description: 'Courier who created this query.' }),
        t.Null(),
      ]),
    ),
    description: t.String({
      example: 'Scoober Test',
      description: 'Description (main body) of the ticket.',
    }),
    externalId: t.String({
      example: 'slack:1',
      description:
        'We will note this as incident/ticket/query ID used by the calling party and include it for their future reference.',
    }),
    language: t.Optional(
      t.Union([
        t.String({
          example: 'en',
          description:
            '2 letter ISO code of the language for the ticket. Will be inferred from queried API.',
        }),
        t.Null(),
      ]),
    ),
    reason: t.String({
      example: 'delivery__spilled_food',
      description: 'Scoober reason code for the creation of this ticket.',
    }),
    requesterEmail: t.Optional(
      t.Union([
        t.String({
          example: 'requester@scoober.com',
          description: 'Ticket requester e-mail address.',
        }),
        t.Null(),
      ]),
    ),
    requesterName: t.Optional(
      t.Union([t.String({ example: 'scoober', description: 'Ticket requester name.' }), t.Null()]),
    ),
    responseUrl: t.String({
      example: 'https://zenbox-api.bob.external.tkwy-staging.io/ticket/response',
      description: 'Where should we respond to with progress on this request?',
    }),
    scooberJobId: t.Optional(
      t.Union([
        t.String({ example: '1234', description: 'Scoober job ID for this order.' }),
        t.Null(),
      ]),
    ),
    senderType: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['internal'],
          description: 'Scoober transmits a sender type value.',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.Union([
        t.String({
          example: 'new',
          description:
            'Ticket status to set on creation of this ticket. Possible values: New, pending, solved.',
        }),
        t.Null(),
      ]),
    ),
    subject: t.String({ example: 'Scoober Test', description: 'Subject of the ticket.' }),
  },
  {
    description:
      'Information needed to create a ticket on the Just Eat Zendesk instance for a Scoober delivery support incident',
  },
)

export const CurrentUserResponseSchema = t.Object(
  {
    accountType: t.Optional(
      t.UnionEnum(['Registered', 'Guest'], {
        description: 'The account type of the consumer.',
        default: undefined,
      }),
    ),
    email: t.Optional(
      t.Union([
        t.String({ format: 'email', description: "The consumer's email address." }),
        t.Null(),
      ]),
    ),
    firstName: t.Optional(
      t.Union([t.String({ description: "The consumer's first name." }), t.Null()]),
    ),
    globalUserId: t.Optional(
      t.Union([t.String({ description: 'Global identifier for consumer and tenant.' }), t.Null()]),
    ),
    lastName: t.Optional(
      t.Union([t.String({ description: "The consumer's last name." }), t.Null()]),
    ),
  },
  {
    example: {
      accountType: 'Registered',
      email: 'example@just-eat.com',
      firstName: 'Bob',
      globalUserId: '8It2lEaJjG82nJtxO00Iab0CoF0=',
      lastName: 'Smith',
    },
  },
)

export const CustomerOrderDetailsErrorTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const CustomerOrderDetailsErrorResponseSchema = t.Object(
  {
    ErrorType: t.Optional(CustomerOrderDetailsErrorTypeSchema),
    Exceptions: t.Optional(
      t.Array(t.String(), { description: 'List of exceptions thrown during the request' }),
    ),
    Message: t.Optional(t.String({ description: 'Detailed message on the error thrown' })),
  },
  {
    example: {
      ErrorType: 'OrderTimeNotFound',
      Exceptions: [],
      Message: 'Order Time not found for Basket example-basket-id',
    },
    description: 'The error object returned when an operation fails',
  },
)

export const CustomisationResponseSchema = t.Object(
  {
    config: t.Optional(
      t.Object({
        liveChatEnabled: t.Optional(t.Boolean({ description: 'Should we enable Live Chat' })),
        personalisedHelpEnabled: t.Optional(
          t.Boolean({ description: 'Should we show Personalised Help' }),
        ),
      }),
    ),
    experimentEvents: t.Optional(
      t.Array(ExperimentEventSchema, {
        description: 'list of experiments running for this client',
      }),
    ),
    helpSessionId: t.Optional(t.String({ description: 'Unique id for this help session' })),
    personalisation: t.Optional(
      t.Object({
        callRestaurantAction: t.Optional(HelpActionSchema),
        dataLayer: t.Optional(
          t.Object({}, { description: 'Key/values to be passed to analytics' }),
        ),
        orderActions: t.Optional(
          t.Array(HelpActionSchema, { description: 'Actions pertaining to the order' }),
        ),
        topLevelActions: t.Optional(
          t.Array(HelpActionSchema, {
            description: 'Top-level actions not necessarily pertaining to the order',
          }),
        ),
      }),
    ),
  },
  {
    example: {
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
    description: 'Information about initial options to show to user',
  },
)

export const CustomisationResponseWebSchema = t.Object(
  {
    config: t.Optional(
      t.Object(
        {
          liveChatEnabled: t.Optional(t.Boolean({ description: 'Should we enable Live Chat' })),
          personalisedHelpEnabled: t.Optional(
            t.Boolean({ description: 'Should we show Personalised Help' }),
          ),
        },
        { description: 'General config / feature toggles' },
      ),
    ),
    helpSessionId: t.Optional(t.String({ description: 'Unique id for this help session' })),
    order: t.Optional(
      t.Object(
        {
          friendlyReference: t.Optional(
            t.String({ description: 'Friendly order id.  Usually numeric' }),
          ),
          id: t.Optional(t.String({ description: 'Alphanumeric order id' })),
          status: t.Optional(
            t.Object(
              {
                dateText: t.Optional(
                  t.String({ description: 'The date / time to display to the customer' }),
                ),
                isActive: t.Optional(t.Boolean({ description: 'Is this an active order?' })),
                isFinishedWithNegativeOutcome: t.Optional(
                  t.Boolean({
                    description: 'Is this order in a final, unhappy (e.g. Cancelled) state?',
                  }),
                ),
                isFinishedWithPositiveOutcome: t.Optional(
                  t.Boolean({ description: 'Is this order in a final, happy, state?' }),
                ),
                isForDelivery: t.Optional(
                  t.Boolean({
                    description: 'Is this a delivery order (as opposed to collection)?',
                  }),
                ),
                preAcceptance: t.Optional(
                  t.Boolean({
                    description: 'Is this order still awaiting acceptance from a restaurant?',
                  }),
                ),
                preamble: t.Optional(
                  t.String({ description: "Friendly 'preamble' text to display to the customer" }),
                ),
                statusText: t.Optional(
                  t.String({ description: 'Friendly text to display to the customer' }),
                ),
                value: t.Optional(t.String({ description: 'The consumer status of the order' })),
              },
              { description: 'Information related to the status of the order' },
            ),
          ),
        },
        { description: "The customer's most recent or specified order" },
      ),
    ),
    personalisation: t.Optional(
      t.Object(
        {
          callRestaurantAction: t.Optional(HelpActionSchema),
          dataLayer: t.Optional(
            t.Object({}, { description: 'Key/values to be passed to analytics' }),
          ),
          orderActions: t.Optional(
            t.Array(HelpActionSchema, { description: 'Actions pertaining to the order' }),
          ),
          topLevelActions: t.Optional(
            t.Array(HelpActionSchema, {
              description: 'Top-level actions not necessarily pertaining to the order',
            }),
          ),
        },
        { description: 'The actions that are relevant to this customer / order' },
      ),
    ),
    restaurant: t.Optional(
      t.Object(
        {
          name: t.Optional(t.String({ description: 'Name of the restaurant' })),
          telephone: t.Optional(t.String({ description: "Restaurant's telephone number" })),
          thumbnail: t.Optional(
            t.String({ description: "URI for the restaurant's thumbnail image" }),
          ),
        },
        { description: 'The restaurant of the most recent or specified order' },
      ),
    ),
    user: t.Optional(
      t.Object(
        {
          isLoggedIn: t.Optional(t.Boolean({ description: 'Is the user currently logged in?' })),
          name: t.Optional(t.String({ description: "The user's name" })),
        },
        { description: 'The current user' },
      ),
    ),
  },
  {
    example: {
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
    description: 'Information about initial options to show to user',
  },
)

export const DayOfWeekSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6], {
  description: '',
  default: undefined,
})

export const DealItemVariationSchema = t.Object(
  {
    additionPrice: t.Optional(
      t.Number({
        format: 'int32',
        description:
          'Selecting this modifier will increase the base price of the variation by this amount in the minor unit of the currency.',
      }),
    ),
    dealItemVariationId: t.Optional(
      t.String({ description: 'A referenced variation id that can be a part of a deal group.' }),
    ),
    maxChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of times this deal item variation can be chosen within a given deal group.',
      }),
    ),
    minChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum number of times this deal item variation can be chosen within a given deal group.',
      }),
    ),
  },
  { example: { additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 } },
)

export const DeliveryDriverInfoSchema = t.Object(
  {
    arrivalTimeAtRestaurant: t.Optional(
      t.Union([
        t.Date({ description: 'The ISO-8601 datetime arrival time of the driver' }),
        t.Null(),
      ]),
    ),
    deliveryState: t.Optional(
      t.Union([
        t.UnionEnum(['Accepted', 'TransmissionFailed'], {
          description: 'Current state of the delivery',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    driverContactNumber: t.Optional(
      t.Union([t.String({ description: "The driver's contact telephone number" }), t.Null()]),
    ),
    driverName: t.Optional(
      t.Union([t.String({ description: "The driver's first name" }), t.Null()]),
    ),
    dynamicArrivalEstimate: t.Optional(
      t.Union([
        t.Date({ description: 'The ISO-8601 datetime dynamic estimated arrival of the driver' }),
        t.Null(),
      ]),
    ),
    estimatedArrivalTime: t.Optional(
      t.Union([
        t.Date({ description: 'The ISO-8601 datetime estimated arrival of the driver' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DeliveryFeeSchema = t.Object({
  deliveryCharge: t.Optional(
    t.Object(
      {
        currency: t.Optional(t.String({ description: 'Currency code in ISO 4217 format' })),
        value: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Smallest unit of local currency',
          }),
        ),
      },
      { description: 'base delivery charge for a given zone' },
    ),
  ),
  freeDelivery: t.Optional(
    t.Object(
      {
        currency: t.Optional(t.String({ description: 'Currency code in ISO 4217 format' })),
        value: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Smallest unit of local currency',
          }),
        ),
      },
      { description: 'Free delivery over order price' },
    ),
  ),
  minimumOrder: t.Optional(
    t.Object(
      {
        currency: t.Optional(t.String({ description: 'Currency code in ISO 4217 format' })),
        value: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Smallest unit of local currency',
          }),
        ),
      },
      { description: 'Minimum order value' },
    ),
  ),
  smallOrderCharge: t.Optional(
    t.Object(
      {
        currency: t.Optional(t.String({ description: 'Currency code in ISO 4217 format' })),
        value: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Smallest unit of local currency',
          }),
        ),
      },
      { description: 'delivery charge for orders that has order value less then `minimumOrder`' },
    ),
  ),
  zoneId: t.Optional(t.String({ description: 'Id of assigned zone' })),
  zoneName: t.Optional(t.String({ description: 'Name of assigned zone' })),
})

export const DeliveryZoneSchema = t.Object(
  {
    deliveryMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'geographical zone generated by SKIP, based on delivery minutes.',
      }),
    ),
    unboundedZone: t.Optional(
      t.Object(
        {
          coordinates: t.Optional(
            t.Array(
              t.Object({
                coordinates: t.Optional(
                  t.Array(
                    t.Object({
                      latitude: t.Optional(
                        t.Number({ format: 'decimal', description: 'geographical point latitude' }),
                      ),
                      longitude: t.Optional(
                        t.Number({
                          format: 'decimal',
                          description: 'geographical point longitude',
                        }),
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
    zoneId: t.Optional(t.String({ description: 'id of the zone' })),
  },
  {
    example: {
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
  },
)

export const VoucherTypeSchema = t.UnionEnum([0, 1, 2], {
  description: 'Type of voucher',
  default: undefined,
})

export const DiscountSchema = t.Object(
  {
    Amount: t.Optional(t.Number({ format: 'decimal', description: 'The amount of discount' })),
    VoucherType: t.Optional(VoucherTypeSchema),
  },
  { additionalProperties: false },
)

export const DiscoveryResponseAvailabilitySchema = t.Object({
  availableFrom: t.Optional(
    t.Date({
      description:
        "Date and time the restaurant is available from. Format - 'yyyy-dd-MMTHH:mm:ssZ'",
    }),
  ),
})

export const DiscoveryResponseAvailabilitiesSchema = t.Object({
  canPreOrder: t.Optional(t.Boolean({ description: 'If the restaurant is in a pre order state' })),
  isOpen: t.Optional(
    t.Boolean({
      description:
        'If the restaurant is in an open state. This also assumes it is accepting orders',
    }),
  ),
  nextAvailability: t.Optional(DiscoveryResponseAvailabilitySchema),
  serviceType: t.Optional(
    t.UnionEnum(['Unknown', 'Delivery', 'Collection'], {
      description: 'The type of service the restaurant availability is',
      default: undefined,
    }),
  ),
})

export const DiscoveryResponseCuisineSchema = t.Object({
  name: t.Optional(t.String({ description: 'Display name of the cuisine' })),
  seoName: t.Optional(
    t.String({ description: 'Sanitized name of the cuisine, compatible with URLs' }),
  ),
})

export const DiscoveryResponseItemSchema = t.Object(
  {
    availabilities: t.Optional(
      t.Array(DiscoveryResponseAvailabilitiesSchema, {
        description: 'Availabilities of the restaurant',
      }),
    ),
    cuisines: t.Optional(
      t.Array(DiscoveryResponseCuisineSchema, { description: 'Cuisines of the restaurant' }),
    ),
    name: t.Optional(t.String({ description: 'Display name of the restaurant' })),
    restaurantId: t.Optional(t.String({ description: 'Id of the restaurant' })),
  },
  {
    example: {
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
  },
)

export const DiscoveryResponseSchema = t.Object(
  {
    searchResults: t.Optional(
      t.Array(DiscoveryResponseItemSchema, {
        description: 'Restaurants serving the requested area',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const DueTimeChangeSchema = t.Object(
  {
    newTimeDue: t.Optional(
      t.Date({ description: 'New DateTime of the order due in ISO 8601 format' }),
    ),
  },
  { additionalProperties: false },
)

export const EposStateSchema = t.UnionEnum(
  ['None', 'Failed', 'FailedAcknowledged', 'FailedDismissed'],
  { description: 'Current state of sending Order to EPOS system', default: undefined },
)

export const ExperimentContextSchema = t.Object(
  {
    Client: t.Optional(
      t.UnionEnum(['Web', 'Android', 'iOS', 'Mobile', 'All', 'Test'], {
        description: 'Type of client making the request.',
        default: undefined,
      }),
    ),
    ClientVersion: t.Optional(t.String({ description: 'The version of the experiment client.' })),
    Culture: t.Optional(t.String({ description: 'Culture of the request.' })),
    IsBetaClient: t.Optional(t.Boolean({ description: 'Client is a beta instance.' })),
    UserAgent: t.Optional(t.String({ description: 'Browser user agent.' })),
    UserBucket: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Representation of how the user has been partitioned into experiments.',
      }),
    ),
  },
  {
    example: {
      Client: 'Web',
      ClientVersion: '2.0.0.1390',
      Culture: 'en-GB',
      IsBetaClient: false,
      UserAgent: 'Mozilla/5.0 (Windows NT 6.1; Win64; x64; rv:47.0) Gecko/20100101 Firefox/47.0',
      UserBucket: '047850da-ccb3-491f-b5a5-43f186e4344b',
    },
  },
)

export const ExperimentErrorResponseSchema = t.Object(
  { Message: t.Optional(t.String()) },
  { description: 'The error object returned when an operation fails' },
)

export const ExperimentResultResponseSchema = t.Object(
  {
    AssociatedTicket: t.Optional(t.String({ description: 'Associated jira experiment ticket.' })),
    Name: t.Optional(t.String({ description: 'The experiment name.' })),
    ParentTicket: t.Optional(t.String({ description: 'Parent jira experiment ticket.' })),
    Partition: t.Optional(t.String({ description: 'Experiment partition.' })),
    Version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Version number of the experiment.',
      }),
    ),
  },
  {
    example: {
      AssociatedTicket: 'EX-1234',
      Name: 'webexperiment',
      ParentTicket: 'EX-123',
      Partition: 'variant1',
      Version: 2,
    },
  },
)

export const ExperimentResultsResponseSchema = t.Object(
  {
    Active: t.ReadonlyOptional(
      t.Record(t.String(), ExperimentResultResponseSchema, {
        description: 'The active (enabled) experiments.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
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
  },
)

export const ExternalSearchResponseSchema = t.Object({
  Restaurants: t.Optional(
    t.Array(
      t.Object({
        Address: t.Optional(
          t.Object({
            City: t.Optional(t.String()),
            FirstLine: t.Optional(t.String()),
            Latitude: t.Optional(t.Number()),
            Longitude: t.Optional(t.Number()),
            Postcode: t.Optional(t.String()),
          }),
        ),
        DeliveryEtaMinutes: t.Optional(
          t.Object({
            Approximate: t.Optional(t.Number()),
            RangeLower: t.Optional(t.Number()),
            RangeUpper: t.Optional(t.Number()),
          }),
        ),
        DriveDistance: t.Optional(t.Number()),
        DriveInfoCalculated: t.Optional(t.Boolean()),
        Id: t.Optional(t.Number()),
        IsOpenNow: t.Optional(t.Boolean()),
        IsOpenNowForDelivery: t.Optional(t.Boolean()),
        Name: t.Optional(t.String()),
        UniqueName: t.Optional(t.String()),
        Url: t.Optional(t.String()),
      }),
    ),
  ),
})

export const ServiceTypeFeeConfigurationSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({
        format: 'integer',
        description:
          'The value to apply to the basket for this Fee in the smallest unit of currency',
      }),
    ),
  },
  {
    example: { amount: 5 },
    description: 'Distinct values which are configured for a particular service type',
  },
)

export const FeeSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'A description of what the Fee is' })),
    serviceTypes: t.Optional(
      t.Object(
        {
          collection: t.Optional(ServiceTypeFeeConfigurationSchema),
          default: t.Optional(ServiceTypeFeeConfigurationSchema),
          delivery: t.Optional(ServiceTypeFeeConfigurationSchema),
        },
        {
          description:
            'Contains Service type specific fee values. If set, default can be used to apply a fee to as yet unspecified service types',
        },
      ),
    ),
  },
  {
    example: {
      description: 'A charge for bags in delivery',
      serviceTypes: { collection: { amount: 5 }, default: { amount: 0 }, delivery: { amount: 10 } },
    },
    description: 'The object which encapsulates a Fee',
  },
)

export const TextAndActionsStepSchema = t.Intersect(
  [
    FlowStepBaseSchema,
    t.Object({
      actions: t.Optional(
        t.Array(HelpActionSchema, { description: 'Array of actions (i.e. buttons)' }),
      ),
      body: t.Optional(t.Array(t.String(), { description: 'Array of paragraphs for body text' })),
      header: t.Optional(t.String({ description: 'Display header' })),
    }),
  ],
  { description: "'Default' flow step, consisting of text and next-step actions" },
)

export const ItemSelectionStepSchema = t.Intersect(
  [
    FlowStepBaseSchema,
    t.Object({
      actions: t.Optional(
        t.Array(HelpActionSchema, { description: 'Array of actions (i.e. buttons)' }),
      ),
      body: t.Optional(t.Array(t.String(), { description: 'Array of paragraphs for body text' })),
      header: t.Optional(t.String({ description: 'Display header' })),
      items: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String({ description: 'Unique id of item' })),
            name: t.Optional(t.String({ description: 'Name of item' })),
            price: t.Optional(t.String({ description: 'Formatted price of item' })),
          }),
          { description: 'Array of items in order to choose from' },
        ),
      ),
    }),
  ],
  { description: 'Flow step used for selecting problematic items' },
)

export const RequestCsatStepSchema = t.Intersect(
  [FlowStepBaseSchema, t.Object({ quitFlowAction: t.Optional(HelpActionSchema) })],
  { description: 'Flow step used for asking if customer was satisfied with flow' },
)

export const LateOrderUpdateReceivedStepSchema = t.Intersect(
  [
    FlowStepBaseSchema,
    t.Object({
      actions: t.Optional(
        t.Array(HelpActionSchema, { description: 'Array of actions (i.e. buttons)' }),
      ),
      header: t.Optional(t.String({ description: 'Display header' })),
      message: t.Optional(t.String({ description: 'Message from restaurant' })),
      messageHeader: t.Optional(
        t.String({ description: 'Header for the message from restaurant' }),
      ),
      newDueDate: t.Optional(t.Date({ description: 'New expected due date' })),
    }),
  ],
  {
    description:
      "Flow step used to display the restaurant's response to a customer's Late Order update request",
  },
)

export const FlowStepSchema = t.Union(
  [
    TextAndActionsStepSchema,
    ItemSelectionStepSchema,
    BadItemIssueSelectionStepSchema,
    RequestCsatStepSchema,
    LateOrderUpdateReceivedStepSchema,
  ],
  { description: 'The possible steps that can be returned as part of flows' },
)

export const FlowResponseSchema = t.Object(
  {
    modals: t.Optional(
      t.Record(t.String(), FlowStepSchema, {
        description: 'Dictionary of strings to `FlowStepResponses`',
      }),
    ),
    stepResponse: t.Optional(
      t.Object({
        data: t.Optional(FlowStepSchema),
        type: t.Optional(
          t.UnionEnum(
            [
              'TextAndActions',
              'ItemSelection',
              'BadItemIssueSelection',
              'RequestCsat',
              'LateOrderUpdateReceived',
            ],
            { default: undefined },
          ),
        ),
      }),
    ),
  },
  {
    example: {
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
  },
)

export const GeneratePresignedFIleUploadUrlRequestSchema = t.Object(
  {
    fileName: t.Optional(
      t.String({ description: 'The name of file that will be uploaded to the AWS S3 bucket' }),
    ),
    fileSizeInBytes: t.Optional(
      t.Number({
        format: 'int32',
        description: 'The size of file that will be uploaded to the AWS S3 bucket, in bytes',
      }),
    ),
  },
  {
    example: { fileName: 'menu.pdf', fileSizeInBytes: 4574745 },
    description:
      'Request that contains information about file that will be uploaded to an AWS S3 bucket',
  },
)

export const GeneratePresignedFIleUploadUrlResponseSchema = t.Object(
  {
    fields: t.Optional(
      t.Object(
        {
          'Content-Type': t.Optional(t.String({ description: 'Content-Type of uploaded file' })),
          Policy: t.Optional(
            t.String({
              description:
                'The Base64 encoded security policy that describes what is permitted in the request',
            }),
          ),
          'X-Amz-Algorithm': t.Optional(
            t.String({
              description: 'The signing algorithm that you used to calculate the signature.',
            }),
          ),
          'X-Amz-Credential': t.Optional(
            t.String({
              description:
                'a string of the following form `<aws-access-key-id>/<date>/<aws-region>/<aws-service>/aws4_request`',
            }),
          ),
          'X-Amz-Date': t.Optional(
            t.String({ description: 'The date value specified in the ISO8601 formatted string.' }),
          ),
          'X-Amz-Security-Token': t.Optional(t.String({ description: 'AWS account token' })),
          'X-Amz-Signature': t.Optional(
            t.String({ description: 'The HMACSHA256 hash of the security policy' }),
          ),
          bucket: t.Optional(
            t.String({ description: 'Name of the bucket in which file will be uploaded' }),
          ),
          key: t.Optional(
            t.String({ description: 'File name that will be obtained after uploading' }),
          ),
        },
        { description: 'Request metadata to make upload to S3 bucket' },
      ),
    ),
    url: t.Optional(
      t.String({ description: 'The URL of the bucket in which file will be uploaded' }),
    ),
  },
  {
    example: {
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
    description:
      'Response that provides all needed metadata to build signed request to upload file to AWS S3 bucket from a client application',
  },
)

export const GeoLocationSchema = t.Object(
  {
    accuracy: t.Optional(
      t.Number({ format: 'double', description: 'How accurate the location is' }),
    ),
    heading: t.Optional(t.Number({ format: 'double', description: 'The direction of travel' })),
    latitude: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'The latitude component of the location' }),
        t.Null(),
      ]),
    ),
    longitude: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'The longitude component of the location' }),
        t.Null(),
      ]),
    ),
    speed: t.Optional(t.Number({ format: 'double', description: 'The speed of travel' })),
  },
  { additionalProperties: false },
)

export const GeometrySchema = t.Object(
  {
    coordinates: t.Optional(
      t.Array(t.Number({ format: 'double' }), {
        minItems: 2,
        maxItems: 2,
        description: 'first element of the array represents longitude, second latitude',
      }),
    ),
    type: t.Optional(t.String({ description: 'type of primitive' })),
  },
  {
    example: { coordinates: [-0.10358, 51.51469], type: 'Point' },
    description: 'Geometry information for consumers location',
  },
)

export const GetAvailableFulfilmentTimesResponseSchema = t.Object({
  asapAvailable: t.Boolean({
    description: 'If the option to fulfil an order as soon as possible is available.',
  }),
  times: t.Array(
    t.Object(
      {
        from: t.Date({ description: 'Start time represented in ISO 8601 UTC (Zulu Time).' }),
        to: t.Date({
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
})

export const GetDeliveryFeesResponseSchema = t.Object(
  {
    deliveryFees: t.Optional(
      t.Array(DeliveryFeeSchema, { description: 'restaurant delivery fees' }),
    ),
  },
  {
    example: {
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
  },
)

export const GetDeliveryZonesResponseSchema = t.Object(
  {
    deliveryZones: t.Optional(
      t.Array(DeliveryZoneSchema, {
        maxItems: 5,
        uniqueItems: true,
        description:
          'restaurant delivery zones. Maximum `deliveryZones` response size should be less than 20KB',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const GetSettingsResponseSchema = t.Object(
  {
    deliveryAreaFeatureState: t.Optional(
      t.UnionEnum(['Unreleased', 'Disabled', 'Enabled'], {
        description: 'Delivery area feature state.',
        default: undefined,
      }),
    ),
    deliveryFeesFeatureState: t.Optional(
      t.UnionEnum(['Unreleased', 'Disabled', 'Enabled'], {
        description: 'Delivery fees feature state.',
        default: undefined,
      }),
    ),
    isRestaurantWhiteListed: t.Optional(
      t.Boolean({
        description:
          "We are going to use smooth 'delivery fees' feature rollout. So, in the first iteration feature will be available for a several restaurants.",
      }),
    ),
  },
  {
    example: {
      deliveryAreaFeatureState: 'Enabled',
      deliveryFeesFeatureState: 'Unreleased',
      isRestaurantWhiteListed: true,
    },
  },
)

export const SupportRequestTypeSchema = t.Recursive((Self) =>
  t.Object(
    {
      name: t.Optional(t.String({ description: 'Human readable name' })),
      subTypes: t.Optional(t.Array(Self, { description: 'Possible sub-types of request' })),
      value: t.Optional(
        t.String({ description: 'Type value which will be used for Zendesk ticket as a tag' }),
      ),
    },
    { description: 'Object that represents type/sub-type of request' },
  ),
)

export const GetSupportRequestTypesResponseSchema = t.Array(SupportRequestTypeSchema, {
  example: [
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
  description: 'Array of types request belongs to',
})

export const SupportRequestSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The Id of the request' })),
    status: t.Optional(
      t.UnionEnum(['new', 'open', 'closed', 'pending', 'solved', 'hold', 'deleted'], {
        description: 'Request status',
        default: undefined,
      }),
    ),
    subject: t.Optional(t.String({ description: 'Request subject' })),
    submittedDate: t.Optional(t.Date({ description: 'Request placed date' })),
  },
  { description: 'Object that represents support request' },
)

export const GetSupportRequestsResponseSchema = t.Object(
  {
    paging: t.Optional(
      t.Object(
        {
          count: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'The total number of results',
            }),
          ),
        },
        { description: 'Consists of pagination information' },
      ),
    ),
    requests: t.Optional(
      t.Array(SupportRequestSchema, { description: 'List of restaurant support requests' }),
    ),
  },
  {
    example: {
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
    description: 'Response representing support requests from restaurant',
  },
)

export const GiftCardsErrorResponseSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  codeText: t.Optional(t.String()),
})

export const GroupTypeSchema = t.UnionEnum([0, 1, 2], { description: '', default: undefined })

export const IgnoredRestaurantIdsSchema = t.Object(
  {
    ignoredRestaurantIds: t.Optional(
      t.Array(t.String(), {
        description: 'A list of restaurant ids that were present in a request but were ignored.',
      }),
    ),
  },
  { example: { ignoredRestaurantIds: ['123', '456'] } },
)

export const IngredientsSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Name of ingredient' })) },
  { additionalProperties: false, example: { name: 'wasser' }, description: 'List of ingredients' },
)

export const InternalServerErrorMarketingResponseSchema = MarketingErrorResponseSchema

export const LateOrderCompensationOptionSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({ format: 'decimal', description: 'Cost of the option in local currency' }),
    ),
    isRecommended: t.Optional(
      t.Boolean({ description: 'Whether this option is the recommended option' }),
    ),
  },
  { additionalProperties: false },
)

export const LateOrderCompensationResponseSchema = t.Object(
  {
    acceptedAmount: t.Optional(
      t.Union([
        t.Number({ format: 'decimal', description: 'The amount of compensation if accepted' }),
        t.Null(),
      ]),
    ),
    isAccepted: t.Optional(
      t.Boolean({ description: 'Has the late order compensation request been accepted' }),
    ),
    rejectedReasonCode: t.Optional(
      t.Union([
        t.UnionEnum(
          ['ExtraItem', 'StuckInTraffic', 'BusierThanExpected', 'BadWeather', 'UnexpectedProblems'],
          { description: 'The rejection reason if not accepted', default: undefined },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const LateOrderCompensationQuerySchema = t.Object(
  {
    compensationOptions: t.Optional(
      t.Union([
        t.Array(LateOrderCompensationOptionSchema, {
          description: 'List of possible options for compensation',
        }),
        t.Null(),
      ]),
    ),
    isViewed: t.Optional(t.Boolean({ description: 'Has this compensation query been viewed' })),
    queryId: t.Optional(
      t.Union([t.String({ description: 'The ID of the late order compensation query' }), t.Null()]),
    ),
    response: t.Optional(LateOrderCompensationResponseSchema),
  },
  { additionalProperties: false },
)

export const LateOrderCompensationResolutionRequestSchema = t.Object(
  {
    acceptedAmount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Accepted compensation amount' }),
        t.Null(),
      ]),
    ),
    isAccepted: t.Optional(t.Boolean({ description: 'Is compensation accepted' })),
    rejectedReasonCode: t.Optional(
      t.Union([
        t.UnionEnum(
          ['ExtraItem', 'StuckInTraffic', 'BusierThanExpected', 'BadWeather', 'UnexpectedProblems'],
          { description: 'Reason code for rejection', default: undefined },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const LateOrderCompensationRestaurantResolutionSchema = t.Object(
  {
    acceptedAmount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The monetary amount of compensation granted, in cents/pence. Required when `isAccepted = true`.',
      }),
    ),
    isAccepted: t.Optional(
      t.Boolean({
        description:
          'Flag to indicate whether a compensation request has been accepted or rejected.',
      }),
    ),
    orderId: t.Optional(
      t.String({
        description: 'The ID of the late order compensation request that this response relates to.',
      }),
    ),
    rejectedReasonCode: t.Optional(
      t.UnionEnum(
        ['BadTraffic', 'BadWeather', 'BusierThanExpected', 'CompensatedWithItem', 'NoReason'],
        {
          description:
            "\n- `BadTraffic` : The driver was stuck in heavy traffic, sorry.\n- `BadWeather` : The bad weather was delaying our deliveries, sorry.\n- `BusierThanExpected` : Our restaurant was busier than we expected.\n- `CompensatedWithItem` : We gave you something from the menu free of charge to make up for it.\n- `NoReason` : We're really sorry your order was late. We hope you enjoyed your food.",
          default: undefined,
        },
      ),
    ),
  },
  { example: { acceptedAmount: 500, isAccepted: true, orderId: '69rqfxyfze2gjzf5nusdcw' } },
)

export const LateOrderInfoSchema = t.Object(
  {
    isLateOrder: t.Optional(t.Boolean({ description: 'Is there a late order request' })),
    lateOrderProcessed: t.Optional(
      t.Boolean({ description: 'Has the late order request been processed by the restaurant' }),
    ),
  },
  { additionalProperties: false },
)

export const LateOrderRequestSchema = t.Object(
  {
    additionalMinutesToAdd: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Amount of minutes added',
        }),
        t.Null(),
      ]),
    ),
    lateOrderStatus: t.Optional(
      t.Union([
        t.UnionEnum(['None', 'Preparing', 'OnItsWay', 'Delivered'], {
          description: 'Reason to adding minutes',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const LateOrderRestaurantResponseSchema = t.Object({
  additionalDeliveryTimeToAddMinutes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The amount of time to add to the current delivery estimate in minutes',
    }),
  ),
  lateOrderStatus: t.Optional(
    t.UnionEnum(['Preparing', 'OnItsWay', 'Delivered'], {
      description: 'The updated later order query status',
      default: undefined,
    }),
  ),
})

export const LegacyTempOfflineStatusSchema = t.UnionEnum(
  [
    'Unset',
    'None',
    'TempOffline',
    'ClosedToday',
    'ClosedDueToEvent',
    'FailedJctConnection',
    'NoTrOverride',
    'IgnoredOrders',
  ],
  {
    description:
      '\n- `Unset` : Legacy value meaning online.\n- `None` : Legacy value meaning online.\n- `TempOffline` : The restaurant will go temporarily offline, typically for an undetermined amount of time (no end date).\n- `ClosedToday` : The restaurant will closed for the day and the event will end the next morning.\n- `ClosedDueToEvent` : The restaurant will go offline for an event (e.g. a holiday), these events will typically have an end time.\n- `FailedJctConnection` : The restaurant will go offline due to the POS device losing connection.\n- `NoTrOverride` : The restaurant will go offline for another reason that the restaurant cannot override.\n- `IgnoredOrders` : The restaurant will go offline due to ignoring orders.',
    default: 'ClosedDueToEvent',
  },
)

export const OfflineItemsResponseSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Item identifier.' })),
    nextAvailableAt: t.Optional(
      t.Date({
        description: 'Time when item(s) will be brought back online (ISO-8601 Date Time UTC).',
      }),
    ),
    type: t.Optional(t.String({ description: 'Item type identifier.' })),
  },
  { example: { id: '111', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'variation' } },
)

export const ListOfOfflineItemsResponseSchema = t.Object(
  {
    offlineItems: t.Optional(
      t.Array(OfflineItemsResponseSchema, {
        description: 'List of offline items for a given restaurant.',
      }),
    ),
    paging: t.Optional(
      t.Object(
        {
          cursors: t.Optional(
            t.Object(
              {
                after: t.Optional(
                  t.String({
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
    example: {
      offlineItems: [
        { id: '111', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'variation' },
        { id: '222', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'variation' },
        { id: '888', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'modifier' },
        { id: '999', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'modifier' },
      ],
      paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
    },
  },
)

export const LiveMetricsSchema = t.Object(
  {
    aajlTimestamp: t.Optional(
      t.Number({
        format: 'integer',
        example: 1585260360000,
        description:
          'Timestamp for the average assignable job load retrieved for a given delivery zone.',
      }),
    ),
    currentAajl: t.Optional(
      t.Number({
        format: 'double',
        example: 0.7,
        description: 'Average assignable job load retrieved for a given delivery zone.',
      }),
    ),
    marketplaceRank: t.Optional(
      t.Number({
        format: 'integer',
        example: -2,
        description: 'Current marketplace rank value retrieved for a given delivery zone.',
      }),
    ),
    marketplaceRankStatus: t.Optional(t.Boolean({ description: 'Marketplace On/Off status' })),
    throttlingStatus: t.Optional(t.Boolean({ description: 'Zone Throttling On/Off status' })),
    zoneThrottling: t.Optional(
      t.Number({
        format: 'integer',
        example: 15,
        description: 'Current zone throttling value retrieved for a given delivery zone.',
      }),
    ),
  },
  { description: 'The live metrics object for a given delivery zone.' },
)

export const ManufacturerSchema = t.Object(
  {
    brand: t.Optional(t.Union([t.String({ description: 'Brand name' }), t.Null()])),
    city: t.Optional(t.Union([t.String({ description: 'City' }), t.Null()])),
    manufacturer: t.Optional(t.Union([t.String({ description: 'Manufacturer name' }), t.Null()])),
    origin: t.Optional(t.Union([t.String({ description: 'Country' }), t.Null()])),
    postalCode: t.Optional(t.Union([t.String({ description: 'Postal Code' }), t.Null()])),
    streetAddress: t.Optional(t.Union([t.String({ description: 'Street Address' }), t.Null()])),
  },
  {
    example: {
      brand: 'Coca-Cola Zero',
      city: 'Anderlecht',
      manufacturer: 'Coca-Cola Erfrischungsgetränke AG, Postfach 67 01 56, 10207 Berlin',
      origin: 'Deutschland',
      postalCode: '1070',
      streetAddress: 'Bergense Steenweg 1424',
    },
  },
)

export const MarketingContentResponseSchema = t.Object(
  {
    selected: t.Optional(
      t.Array(t.String(), {
        description:
          "The set of 'select' properties from the request that meet the following criteria: \n  1) The user has data for the property\n  2) The data for the given user is present in the 'accepted values' specified in the request.",
      }),
    ),
  },
  {
    example: {
      anotherField: 'another value',
      selected: ['subjectLine', 'anotherField'],
      subjectLine: 'humor',
    },
  },
)

export const MarketingReportResponseSchema = t.Record(
  t.String(),
  t.Object({
    dataExtractionDateUTC: t.Optional(
      t.Date({ description: 'The UTC datetime that the report data was extracted from BigQuery' }),
    ),
    reportData: t.Optional(t.Unknown()),
  }),
  {
    example: {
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
    description: 'The report data and the extraction date',
  },
)

export const MarketplaceRankSchema = t.Object(
  {
    aajl: t.Optional(
      t.Number({ format: 'integer', example: 1, description: 'Average Assignable Job Load' }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Status of the corresponding rank' })),
    rank: t.Optional(
      t.Number({
        format: 'integer',
        example: -20,
        description: 'Rank position of Average Assignable Job Load',
      }),
    ),
  },
  { description: 'The marketplace rank object used to build a Ranking for a given delivery zone.' },
)

export const MarketplaceRankingSettingsSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: 'fc71ee27-608f-4223-b2ea-2774eb83c6b4',
        description: 'Delivery Zone Id',
      }),
    ),
    marketplaceRankingStatus: t.Optional(t.Boolean({ description: 'Marketplace On/Off Status' })),
    ranks: t.Optional(
      t.Array(MarketplaceRankSchema, {
        minItems: 9,
        maxItems: 9,
        description:
          'Array of marketplace rank objects used to build a Ranking for a given delivery zone.',
      }),
    ),
  },
  { description: 'The marketplace ranking settings object for all endpoints.' },
)

export const MarketplaceRankingSettingsListSchema = t.Object(
  {
    marketplaceRankSettingsList: t.Optional(
      t.Array(MarketplaceRankingSettingsSchema, {
        minItems: 3,
        maxItems: 3,
        description: 'List of Marketplace Ranking Settings',
      }),
    ),
  },
  { description: 'Marketplace Ranking Settings List' },
)

export const MenuBaseSchema = t.Object(
  {
    currency: t.Optional(
      t.String({
        description:
          'The currency of the items on the menu in ISO 4217 format, i.e. GBP, EUR or AUD',
      }),
    ),
    description: t.Optional(t.String({ description: 'A top level description for the menu.' })),
    name: t.Optional(t.String({ description: 'The name of the restaurant.' })),
    restaurantId: t.Optional(
      t.String({ description: 'A unique identifier at tenant level for a given restaurant.' }),
    ),
  },
  {
    example: {
      currency: 'GBP',
      description: 'My excellent menu',
      name: 'My Restaurant',
      restaurantId: '100059',
    },
  },
)

export const MenuItemBaseSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the menu item.' })),
    id: t.Optional(t.String({ description: 'A unique identifier at menu level for a menu item.' })),
    labels: t.Optional(
      t.Array(t.UnionEnum(['hot', 'vegetarian', 'alcohol'], { default: undefined }), {
        minItems: 0,
        maxItems: 3,
        description: 'Used to toggle front end icons for the available labels.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the menu item.' })),
    requireOtherProducts: t.Optional(
      t.Boolean({
        description:
          'Cannot be selected as a stand alone item, it has to be ordered with other items. Typically this will apply to menu items within drinks and dessert categories.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['menuItem', 'deal'], {
        description: 'Indicates whether this is a regular meal item or a deal item.',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      description: '',
      id: '65143901',
      labels: [],
      name: 'Flat Bread and Dips (Pick any 2 Dips)',
      requireOtherProducts: false,
      type: 'menuItem',
    },
  },
)

export const MenuDealGroupBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'A unique identifier at menu level for a deal group.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the deal group.' })),
    numberOfChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How many deal item variations must be selected to satisfy this deal group.',
      }),
    ),
  },
  { example: { id: '23435309-2', name: 'Choose your pizzas', numberOfChoices: 2 } },
)

export const MenuDealGroupSchema = t.Intersect(
  [
    MenuDealGroupBaseSchema,
    t.Object({
      dealItemVariations: t.Optional(
        t.Array(DealItemVariationSchema, {
          description:
            'The ids of the variations that can be selected in order to satisfy this deal group.',
        }),
      ),
      id: t.Optional(
        t.String({ description: 'A unique identifier at menu level for a deal group.' }),
      ),
      name: t.Optional(t.String({ description: 'The name of the deal group.' })),
      numberOfChoices: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'How many deal item variations must be selected to satisfy this deal group.',
        }),
      ),
    }),
  ],
  {
    example: {
      dealItemVariations: [
        { additionPrice: 0, dealItemVariationId: '8547121', maxChoices: 1, minChoices: 0 },
        { additionPrice: 0, dealItemVariationId: '3547157', maxChoices: 1, minChoices: 0 },
        { additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 },
      ],
      id: '23435309-2',
      name: 'Choose your pizzas',
      numberOfChoices: 2,
    },
  },
)

export const MenuModifierSchema = t.Object(
  {
    additionPrice: t.Optional(
      t.Number({
        format: 'int32',
        description:
          'Selecting this modifier will increase the base price of the variation by this amount in the minor unit of the currency.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'A unique identifier relative to the menu for a modifier.' }),
    ),
    maxChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of times this modifier can be chosen within a given modifier group.',
      }),
    ),
    minChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum number of times this modifier can be chosen within a given modifier group.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the modifier.' })),
  },
  {
    example: {
      additionPrice: 200,
      id: '854600',
      maxChoices: 1,
      minChoices: 0,
      name: 'Stuffed Crust',
    },
  },
)

export const MenuModifierGroupSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'A unique identifier relative to the menu for a modifier group.' }),
    ),
    maxChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of modifiers that must be selected to satisfy this modifier group.',
      }),
    ),
    minChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum number of modifiers that must be selected to satisfy this modifier group.',
      }),
    ),
    modifiers: t.Optional(
      t.Array(MenuModifierSchema, {
        description: 'The modifiers that can be selected to satisfy this modifier group.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'A name for the modifier group, usually phrased as a question, e.g. Would you like any extras?',
      }),
    ),
  },
  {
    example: {
      id: '8547130-req-1',
      maxChoices: 1,
      minChoices: 1,
      modifiers: [
        { additionPrice: 0, id: '854500', maxChoices: 1, minChoices: 0, name: 'Classic Crust' },
        { additionPrice: 200, id: '854600', maxChoices: 1, minChoices: 0, name: 'Stuffed Crust' },
      ],
      name: 'Choose your crust',
    },
  },
)

export const VariationSchema = t.Object(
  {
    availabilityIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Maps to an availability item, availabilities determines which days and times the item can be sold.',
      }),
    ),
    basePrice: t.Optional(
      t.Number({
        format: 'int32',
        description: 'The base price of this variation in the minor unit of the currency.',
      }),
    ),
    dealGroupsIds: t.Optional(
      t.Array(t.String(), {
        description: 'Maps to the deal groups that are applicable to this variation.',
      }),
    ),
    dealOnly: t.Optional(
      t.Boolean({
        description:
          'This flag indicates the variation is only available as part of a deal, the item will not be displayed as a stand alone menu item.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'A unique identifier at menu level for a variation, can be shared with parent menu item id.',
      }),
    ),
    kitchenNumber: t.Optional(
      t.String({
        description:
          'Identifies the item with a number on the physical menu that the kitchen understand e.g. on a Chinese menu number 16 could correspond to "BBQ ribs"',
      }),
    ),
    modifierGroupsIds: t.Optional(
      t.Array(t.String(), {
        description: 'Maps to the modifier groups that are applicable to this variation.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the variation.' })),
    type: t.Optional(
      t.UnionEnum(['noVariation', 'variation'], {
        description:
          "Denotes the type of variation, `Variation` if there's multiple variations of the parent `menuitem`, `NoVariation` if there's only one",
        default: undefined,
      }),
    ),
  },
  {
    example: {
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
  },
)

export const MenuItemSchema = t.Intersect(
  [
    MenuItemBaseSchema,
    t.Object({
      dealGroups: t.Optional(
        t.Array(MenuDealGroupSchema, { description: 'A set of deal groups for this menu item.' }),
      ),
      imageUrl: t.Optional(t.String({ description: 'A menu item image URL.' })),
      modifierGroups: t.Optional(
        t.Array(MenuModifierGroupSchema, {
          description: 'A set of modifier groups for this menu item.',
        }),
      ),
      variations: t.Optional(
        t.Array(VariationSchema, { description: 'A set of variations of this menu item.' }),
      ),
    }),
  ],
  {
    example: {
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
            { additionPrice: 0, id: '835341', maxChoices: 2, minChoices: 0, name: 'Taramasalata' },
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
  },
)

export const MenuSchema = t.Intersect(
  [
    MenuBaseSchema,
    t.Object({
      availabilities: t.Optional(
        t.Array(AvailabilitySchema, {
          description:
            'A set of availabilities that can later be referenced by individual menu items.',
        }),
      ),
      categories: t.Optional(
        t.Array(CategorySchema, { description: 'A set of categories that appear on the menu.' }),
      ),
      items: t.Optional(
        t.Array(MenuItemSchema, { description: 'All of the menu items within the menu.' }),
      ),
    }),
  ],
  {
    example: {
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
                { additionPrice: 0, dealItemVariationId: '1577341', maxChoices: 1, minChoices: 0 },
              ],
              id: '23435309-1',
              name: 'Choose your base',
              numberOfChoices: 1,
            },
            {
              dealItemVariations: [
                { additionPrice: 0, dealItemVariationId: '8547121', maxChoices: 1, minChoices: 0 },
                { additionPrice: 0, dealItemVariationId: '3547157', maxChoices: 1, minChoices: 0 },
                { additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 },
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
                { additionPrice: 0, dealItemVariationId: '9750011', maxChoices: 1, minChoices: 0 },
                { additionPrice: 0, dealItemVariationId: '9750021', maxChoices: 1, minChoices: 0 },
                { additionPrice: 0, dealItemVariationId: '23435309', maxChoices: 1, minChoices: 0 },
              ],
              id: '33445308-1',
              name: 'Choose your pizza',
              numberOfChoices: 1,
            },
            {
              dealItemVariations: [
                { additionPrice: 13, dealItemVariationId: '6537130', maxChoices: 1, minChoices: 0 },
                { additionPrice: 0, dealItemVariationId: '6537140', maxChoices: 1, minChoices: 0 },
                { additionPrice: 0, dealItemVariationId: '7739164', maxChoices: 1, minChoices: 0 },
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
                { additionPrice: 0, id: '835700', maxChoices: 1, minChoices: 0, name: 'Sourdough' },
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
                { additionPrice: 50, id: '1002', maxChoices: 1, minChoices: 0, name: 'Red Onion' },
                { additionPrice: 50, id: '1003', maxChoices: 1, minChoices: 0, name: 'Pepperoni' },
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
                { additionPrice: 50, id: '1002', maxChoices: 2, minChoices: 0, name: 'Red Onion' },
                { additionPrice: 50, id: '1003', maxChoices: 4, minChoices: 2, name: 'Pepperoni' },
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
                { additionPrice: 70, id: '1002', maxChoices: 2, minChoices: 0, name: 'Red Onion' },
                { additionPrice: 70, id: '1003', maxChoices: 2, minChoices: 0, name: 'Pepperoni' },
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
                { additionPrice: 50, id: '1002', maxChoices: 2, minChoices: 1, name: 'Red Onion' },
                { additionPrice: 50, id: '1003', maxChoices: 2, minChoices: 0, name: 'Pepperoni' },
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
  },
)

export const ModifierResponseSchema = t.Object(
  {
    AdditionPrice: t.Optional(t.Number({ format: 'double', description: 'The additional price' })),
    DefaultChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The default number of options allowed to be selected',
      }),
    ),
    Id: t.Optional(t.String({ description: 'Id of the modifier' })),
    MaxChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of options allowed to be selected',
      }),
    ),
    MinChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum number of options allowed to be selected',
      }),
    ),
    Name: t.Optional(t.String({ description: 'Name of the modifier' })),
    RemovePrice: t.Optional(t.Number({ format: 'double', description: 'The cost to remove' })),
    Variations: t.Optional(
      t.Array(VariationModifierResponseSchema, {
        uniqueItems: false,
        description: 'The variations to which this modifiers applies',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const ModifierGroupResponseSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'Id of Modifier Group' })),
    MaxChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of options allowed to be selected',
      }),
    ),
    MinChoices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum number of options allowed to be selected',
      }),
    ),
    Modifiers: t.Optional(
      t.Array(ModifierResponseSchema, {
        uniqueItems: false,
        description: 'A list of modifiers within the group',
      }),
    ),
    Name: t.Optional(t.String({ description: 'Name of Modifier Group' })),
  },
  {
    example: {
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
  },
)

export const VariationResponseSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'Id' })),
    Name: t.Optional(t.String({ description: 'Name' })),
    OptionGroupIds: t.Optional(
      t.Array(t.String(), {
        uniqueItems: false,
        description: 'List of option group ids applicable to this variation',
      }),
    ),
    PreferenceGroupIds: t.Optional(
      t.Array(t.String(), {
        uniqueItems: false,
        description: 'List of preference group ids applicable to this variation',
      }),
    ),
    Price: t.Optional(t.Number({ format: 'double', description: 'Price' })),
    Type: t.Optional(t.String({ description: 'Type' })),
  },
  {
    example: {
      Id: '32',
      Name: 'Large',
      OptionGroupIds: ['1'],
      PreferenceGroupIds: ['12', '32'],
      Price: 12.32,
    },
  },
)

export const MenuEditResponseSchema = t.Object(
  {
    CategoryId: t.Optional(t.String({ description: 'Id of the category of the menu item' })),
    CategoryName: t.Optional(t.String({ description: 'Name of the category of the menu item' })),
    Description: t.Optional(t.String({ description: 'Description of the menu item' })),
    EditType: t.Optional(
      t.UnionEnum(['Add', 'Edit', 'Delete', 'None'], {
        description: 'Action being applied to the menu item',
        default: undefined,
      }),
    ),
    Labels: t.Optional(
      t.Array(t.String(), { uniqueItems: false, description: 'Labels for the menu item' }),
    ),
    MenuItemId: t.Optional(t.String({ description: 'Id of the menu item' })),
    MenuItemName: t.Optional(t.String({ description: 'Name of the menu item' })),
    OptionGroups: t.Optional(
      t.Array(ModifierGroupResponseSchema, {
        uniqueItems: false,
        description: 'Option groups available for the menu item',
      }),
    ),
    PreferenceGroups: t.Optional(
      t.Array(ModifierGroupResponseSchema, {
        uniqueItems: false,
        description: 'Preference groups available for the menu item',
      }),
    ),
    ReceiptNumber: t.Optional(
      t.String({ description: 'Receipt or kitchen number of the menu item' }),
    ),
    Variations: t.Optional(
      t.Array(VariationResponseSchema, {
        uniqueItems: false,
        description: 'Variations applicable to the menu item',
      }),
    ),
  },
  {
    example: {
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
        { Id: '5', Name: 'Small', OptionGroupIds: ['1'], PreferenceGroupIds: ['32'], Price: 8.99 },
      ],
    },
  },
)

export const MenuAllEditsResponseSchema = t.Array(MenuEditResponseSchema, {
  uniqueItems: false,
  example: [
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
  description: 'All pending changes',
})

export const MergedProductSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ description: 'The id of the product' }), t.Null()])),
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description: 'Deprecated, not in use',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    isOffline: t.Optional(t.Boolean({ description: 'Is this product offline?' })),
    name: t.Optional(t.Union([t.String({ description: 'Product name' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProductGroupSchema = t.Object(
  {
    products: t.Optional(
      t.Union([t.Array(MergedProductSchema, { description: 'List of products' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const MenuCategorySchema = t.Object(
  {
    description: t.ReadonlyOptional(
      t.Union([t.String({ description: 'Description of category', readOnly: true }), t.Null()]),
    ),
    name: t.ReadonlyOptional(
      t.Union([t.String({ description: 'Name of category', readOnly: true }), t.Null()]),
    ),
    productGroups: t.ReadonlyOptional(
      t.Union([
        t.Array(ProductGroupSchema, { description: 'Product group', readOnly: true }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const MenuIngestionResponseSchema = t.Object(
  {
    correlationId: t.Optional(
      t.String({ description: 'An ID for the asynchronous operation to ingest the menu' }),
    ),
  },
  { example: { correlationId: '64bef5ee-7265-47f8-9aee-28bc74f00b13' } },
)

export const MenuItemDetailsResponseSchema = t.Object(
  {
    Category: t.Optional(CategoryResponseSchema),
    Description: t.Optional(t.String({ description: 'Description of the menu item' })),
    HasPendingChange: t.Optional(
      t.Boolean({ description: 'Whether the item has pending changes' }),
    ),
    Id: t.Optional(t.String({ description: 'Id of the menu item' })),
    IsDeal: t.Optional(t.Boolean({ description: 'Is a deal' })),
    Labels: t.Optional(
      t.Array(t.String(), { uniqueItems: false, description: 'Labels of the menu item' }),
    ),
    Name: t.Optional(t.String({ description: 'Name of the menu item' })),
    OptionGroups: t.Optional(
      t.Array(ModifierGroupResponseSchema, {
        uniqueItems: false,
        description: 'Option groups of the menu item',
      }),
    ),
    PreferenceGroups: t.Optional(
      t.Array(ModifierGroupResponseSchema, {
        uniqueItems: false,
        description: 'Preference groups of the menu item',
      }),
    ),
    ReceiptNumber: t.Optional(
      t.String({ description: 'The receipt or kitchen number of the menu item' }),
    ),
    Variations: t.Optional(
      t.Array(VariationResponseSchema, {
        uniqueItems: false,
        description: 'Variations applicable to the menu item',
      }),
    ),
  },
  {
    example: {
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
        { Id: '5', Name: 'Small', OptionGroupIds: ['1'], PreferenceGroupIds: ['32'], Price: 8.99 },
      ],
    },
  },
)

export const MenuItemResponseSchema = t.Object(
  {
    Description: t.Optional(t.String({ description: 'Description of the menu item' })),
    HasPendingChange: t.Optional(
      t.Boolean({ description: 'Whether the item has pending changes' }),
    ),
    Id: t.Optional(t.String({ description: 'Id of the menu item' })),
    IsDeal: t.Optional(t.Boolean({ description: 'Is a deal' })),
    Labels: t.Optional(
      t.Array(t.String(), { uniqueItems: false, description: 'Labels of the menu item' }),
    ),
    Name: t.Optional(t.String({ description: 'Name of the menu item' })),
    ReceiptNumber: t.Optional(
      t.String({ description: 'The receipt or kitchen number of the menu item' }),
    ),
    Variations: t.Optional(
      t.Array(VariationResponseSchema, {
        uniqueItems: false,
        description: 'Variations applicable to the menu item',
      }),
    ),
  },
  {
    example: {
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
        { Id: '5', Name: 'Small', OptionGroupIds: ['1'], PreferenceGroupIds: ['32'], Price: 8.99 },
      ],
    },
  },
)

export const MenuItemVariationResponseSchema = t.Object(
  {
    MenuItemId: t.Optional(t.String({ description: 'Id of the menu item' })),
    PreferenceGroupsIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        uniqueItems: false,
        description: 'List of Preference Group Ids',
      }),
    ),
    UnitsOfferedInDealGroup: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Units offered in deal group',
      }),
    ),
    VariationId: t.Optional(t.String({ description: 'Id of the variation' })),
  },
  {
    example: {
      MenuItemId: '1',
      PreferenceGroupsIds: [4, 5],
      UnitsOfferedInDealGroup: 3,
      VariationId: '9',
    },
  },
)

export const MenuRecommendationsRequestSchema = t.Object(
  {
    orderRequestDetails: t.Object(
      {
        dayOfWeek: t.Optional(
          t.UnionEnum(
            ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
            {
              description: 'The day of the week that the order is placed for.',
              default: undefined,
            },
          ),
        ),
        orderedForTime: t.Optional(
          t.String({
            format: 'time',
            description:
              'The time, local to restaurant, in ISO 8601 format, that the order is requested for. If the ordered for time is not known at the point of this request then the time should be the current local time.\n',
          }),
        ),
        serviceType: t.Optional(
          t.UnionEnum(['collection', 'delivery'], {
            description: 'The service type, "collection" or "delivery".',
            default: undefined,
          }),
        ),
      },
      { description: 'Defines the time and service type for which the order is requested.' },
    ),
    restaurantId: t.String({
      description: 'The id of the restaurant that the recommendations are for.',
    }),
  },
  { description: 'Describes a request for dish recommendations for a particular restaurant menu.' },
)

export const MenuRecommendationsResponseSchema = t.Object(
  {
    themes: t.Array(
      t.Object({
        id: t.Optional(t.String({ description: 'Unique identifier for the theme.' })),
        recommendations: t.Optional(
          t.Array(
            t.Object({
              confidence: t.Optional(
                t.Number({ format: 'double', description: 'Recommendation confidence score.' }),
              ),
              productId: t.Optional(
                t.String({ description: 'ID of a product/dish being recommended.' }),
              ),
              type: t.Optional(
                t.String({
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
  { description: 'Contains menu dish recommendations.' },
)

export const MergedMenuCardSchema = t.Object(
  {
    categories: t.Optional(
      t.Union([
        t.Record(t.String(), MenuCategorySchema, {
          description:
            'Menu items of the restaurant with offline/online statuses grouped by category',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const MergedMenuResponseSchema = t.Object(
  { menuCard: t.Optional(MergedMenuCardSchema) },
  { additionalProperties: false },
)

export const MissingItemSchema = t.Object(
  {
    itemReference: t.Optional(
      t.Union([t.String({ description: 'Product reference of missing item' }), t.Null()]),
    ),
    name: t.Optional(t.Union([t.String({ description: 'Name of the missing item' }), t.Null()])),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items missing',
      }),
    ),
    refundAmount: t.Optional(
      t.Number({ format: 'decimal', description: 'Total cost of missing item' }),
    ),
  },
  { additionalProperties: false },
)

export const MissingItemClaimStatusSchema = t.UnionEnum(
  ['Unknown', 'Pending', 'Viewed', 'RefundAccepted', 'RefundRefused'],
  { description: 'Status of missing item claim', default: undefined },
)

export const MissingItemClaimSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ description: 'Id of the missing item claim' }), t.Null()])),
    missingItems: t.Optional(
      t.Union([t.Array(MissingItemSchema, { description: 'Items that are missing' }), t.Null()]),
    ),
    refundRefusedReasonCode: t.Optional(
      t.Union([t.String({ description: 'Reason for refusing if status is refused' }), t.Null()]),
    ),
    status: t.Optional(MissingItemClaimStatusSchema),
    totalAmount: t.Optional(
      t.Number({ format: 'decimal', description: 'Total cost of the claim' }),
    ),
    totalNumberItems: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total quantity of items in the claim',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NotFoundMarketingResponseSchema = MarketingErrorResponseSchema

export const NutritionalSchema = t.Object(
  {
    alcohol: t.Optional(
      t.Object(
        {
          unit: t.Optional(t.String({ description: 'Unit of the item' })),
          value: t.Optional(t.Union([t.Number({ description: 'Value of the item' }), t.Null()])),
        },
        { description: 'Alcohol by volume value for product' },
      ),
    ),
    caffeine: t.Optional(
      t.Object(
        {
          unit: t.Optional(t.String({ description: 'Unit of the item' })),
          value: t.Optional(t.Union([t.Number({ description: 'Value of the item' }), t.Null()])),
        },
        { description: 'Caffeine milligram value for product' },
      ),
    ),
    calories: t.Optional(
      t.Object(
        {
          unit: t.Optional(t.String({ description: 'Unit of the item' })),
          value: t.Optional(t.Union([t.Number({ description: 'Value of the item' }), t.Null()])),
        },
        { description: 'Calories value for product' },
      ),
    ),
    carbohydrate: t.Optional(
      t.Object(
        {
          unit: t.Optional(t.String({ description: 'Unit of the item' })),
          value: t.Optional(t.Union([t.Number({ description: 'Value of the item' }), t.Null()])),
        },
        { description: 'Carbohydrate value for product' },
      ),
    ),
    energy: t.Optional(
      t.Object(
        {
          unit: t.Optional(t.String({ description: 'Unit of the item' })),
          value: t.Optional(t.Union([t.Number({ description: 'Value of the item' }), t.Null()])),
        },
        { description: 'Energy value for product' },
      ),
    ),
    fat: t.Optional(
      t.Object(
        {
          unit: t.Optional(t.String({ description: 'Unit of the item' })),
          value: t.Optional(t.Union([t.Number({ description: 'Value of the item' }), t.Null()])),
        },
        { description: 'Fat value for product' },
      ),
    ),
    fattyAcidTotal: t.Optional(
      t.Object(
        {
          unit: t.Optional(t.String({ description: 'Unit of the item' })),
          value: t.Optional(t.Union([t.Number({ description: 'Value of the item' }), t.Null()])),
        },
        { description: 'Fatty Acid value for product' },
      ),
    ),
    protein: t.Optional(
      t.Object(
        {
          unit: t.Optional(t.String({ description: 'Unit of the item' })),
          value: t.Optional(t.Union([t.Number({ description: 'Value of the item' }), t.Null()])),
        },
        { description: 'Protein value for product' },
      ),
    ),
    salt: t.Optional(
      t.Object(
        {
          unit: t.Optional(t.String({ description: 'Unit of the item' })),
          value: t.Optional(t.Union([t.Number({ description: 'Value of the item' }), t.Null()])),
        },
        { description: 'Salt value for product' },
      ),
    ),
    sodium: t.Optional(
      t.Object(
        {
          unit: t.Optional(t.String({ description: 'Unit of the item' })),
          value: t.Optional(t.Union([t.Number({ description: 'Value of the item' }), t.Null()])),
        },
        { description: 'Sodium value for product' },
      ),
    ),
    sugar: t.Optional(
      t.Object(
        {
          unit: t.Optional(t.String({ description: 'Unit of the item' })),
          value: t.Optional(t.Union([t.Number({ description: 'Value of the item' }), t.Null()])),
        },
        { description: 'Sugar value for product' },
      ),
    ),
  },
  {
    example: {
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
  },
)

export const PartnerConsumerSegmentSchema = t.UnionEnum(['All', 'NewToRestaurant'], {
  default: undefined,
})

export const PartnerOfferTypeSchema = t.UnionEnum(['Percent', 'FreeItem', 'Bogof', 'StampCard'], {
  default: undefined,
})

export const OfferSchema = t.Object(
  {
    campaignId: t.Optional(t.Union([t.String({ description: 'Campaign id' }), t.Null()])),
    consumerSegment: t.Optional(PartnerConsumerSegmentSchema),
    dayOfWeek: t.Optional(
      t.UnionEnum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], {
        description: 'Day of week to run the offer',
        default: undefined,
      }),
    ),
    discountAmount: t.Optional(
      t.Number({ format: 'double', description: 'Amount of the discount' }),
    ),
    endTime: t.Optional(
      t.Union([
        t.String({ format: 'time', description: 'Timestamp when offer ends during the day' }),
        t.Null(),
      ]),
    ),
    freeProducts: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            id: t.Optional(t.String({ description: 'The unique identifier of the product.' })),
            modifiers: t.Optional(
              t.Union([
                t.Array(
                  t.Object({
                    modifierId: t.Optional(
                      t.String({ description: 'The unique identifier of the modifier.' }),
                    ),
                    quantity: t.Optional(
                      t.Integer({
                        format: 'int32',
                        minimum: -2147483648,
                        maximum: 2147483647,
                        description: 'The required quantity of the modifier.',
                      }),
                    ),
                  }),
                  { description: 'The collection of preselected modifiers for the item.' },
                ),
                t.Null(),
              ]),
            ),
          }),
          { description: 'The product that gets 100% discount applied' },
        ),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ description: 'Internal id of the offer' })),
    offerDescription: t.Optional(
      t.Union([t.String({ description: 'The description of the offer.' }), t.Null()]),
    ),
    offerType: t.Optional(PartnerOfferTypeSchema),
    qualifyingProductIds: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'One of those products needed to be included in the collection of products to make offer applicable',
        }),
        t.Null(),
      ]),
    ),
    qualifyingValue: t.Optional(
      t.Union([
        t.Object(
          {
            currency: t.Optional(t.String({ description: 'Currency code in ISO 4217 format' })),
            value: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Smallest unit of local currency',
              }),
            ),
          },
          { description: 'Minimum qualifying value for offer to be applied' },
        ),
        t.Null(),
      ]),
    ),
    startTime: t.Optional(
      t.Union([
        t.String({ format: 'time', description: 'Timestamp when offer starts during the day' }),
        t.Null(),
      ]),
    ),
    validFrom: t.Optional(t.Date({ description: 'The date when offer starts' })),
    validTo: t.Optional(t.Union([t.Date({ description: 'The date when offer ends' }), t.Null()])),
  },
  {
    example: {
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
    description: 'The object representing offer entry',
  },
)

export const OfferCampaignSchema = t.Object(
  {
    active: t.ReadonlyOptional(
      t.Boolean({
        description: 'Calculated, is the campaign enabled and within start and end date',
        readOnly: true,
      }),
    ),
    daysOfWeek: t.Optional(
      t.Array(
        t.UnionEnum(
          ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          { default: undefined },
        ),
        { uniqueItems: true, description: 'Days of week to run the campaign' },
      ),
    ),
    discountAmount: t.Optional(
      t.Number({ format: 'double', description: 'Amount of the discount' }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'Is the offer campaign allowed to be active', readOnly: false }),
    ),
    end: t.Optional(
      t.Union([
        t.Date({ description: 'The date when offer campaign ends', readOnly: false }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ description: 'Internal id of the offer campaign' })),
    qualifyingValue: t.Optional(
      t.Object(
        {
          currency: t.Optional(t.String({ description: 'Currency code in ISO 4217 format' })),
          value: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Smallest unit of local currency',
            }),
          ),
        },
        { description: 'qualifying value for a given offer template' },
      ),
    ),
    start: t.Optional(
      t.Union([
        t.Date({ description: 'The date when offer campaign starts', readOnly: false }),
        t.Null(),
      ]),
    ),
    subscribed: t.ReadonlyOptional(
      t.Boolean({ description: 'Is restaurant subscribed to this campaign', readOnly: true }),
    ),
    type: t.Optional(
      t.UnionEnum(['CheekyCampaign', 'DonationCampaign', 'FastMovingGoodsCampaign'], {
        description: 'Type of the offer campaign',
        default: undefined,
      }),
    ),
  },
  {
    example: {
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
  },
)

export const OfferTemplateSchema = t.Object(
  {
    consumerSegment: t.Optional(PartnerConsumerSegmentSchema),
    discountValue: t.Optional(
      t.Number({ format: 'double', description: 'Amount of the discount' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Internal id of the offer template',
      }),
    ),
    maxQualifyingValue: t.Optional(
      t.Object(
        {
          currency: t.Optional(t.String({ description: 'Currency code in ISO 4217 format' })),
          value: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Smallest unit of local currency',
            }),
          ),
        },
        { description: 'Maximum qualifying value for a given offer template' },
      ),
    ),
    offerType: t.Optional(PartnerOfferTypeSchema),
  },
  {
    example: {
      consumerSegment: 'All',
      discountValue: 15,
      id: 333,
      maxQualifyingValue: { currency: 'GBP', value: 5000 },
      offerType: 'Percent',
    },
  },
)

export const OfflineItemsRequestSchema = t.Object(
  {
    modifierIds: t.Optional(
      t.Array(t.String(), {
        minItems: 0,
        maxItems: 25,
        description: 'Modifier identifiers. Maximum sum of 25 Variation and Modifier IDs.',
      }),
    ),
    nextAvailableAt: t.Optional(
      t.Date({
        description: 'Time when items will be brought back online (ISO-8601 Date Time UTC).',
      }),
    ),
    variationIds: t.Optional(
      t.Array(t.String(), {
        minItems: 0,
        maxItems: 25,
        description: 'Variation identifiers. Maximum sum of 25 Variation and Modifier IDs.',
      }),
    ),
  },
  {
    example: {
      modifierIds: ['777', '888', '999'],
      nextAvailableAt: '2021-01-01T05:00:00.0000000Z',
      variationIds: ['111', '222', '333'],
    },
  },
)

export const OrderpadOfflineProductSchema = t.Object(
  {
    createdBy: t.Optional(
      t.Union([
        t.String({
          description: 'Application which requested operation e.g. Orderpad, RestaurantApp',
        }),
        t.Null(),
      ]),
    ),
    createdOn: t.Optional(
      t.Date({ description: 'Date and time in ISO 8601 format taken offline' }),
    ),
    nextAvailableAt: t.Optional(
      t.Union([
        t.Date({
          description: 'Date and time in ISO 8601 format when item will be brought back online',
        }),
        t.Null(),
      ]),
    ),
    productId: t.Optional(
      t.Union([t.String({ description: 'The id of the menu item' }), t.Null()]),
    ),
    restaurantId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Id of the restaurant',
      }),
    ),
  },
  { additionalProperties: false },
)

export const OfflineProductsResponseSchema = t.Object(
  {
    offlineProducts: t.Optional(
      t.Union([
        t.Array(OrderpadOfflineProductSchema, {
          description: 'Array of men items which are offline currently',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const OfflineRestaurantsRequestModelSchema = t.Object(
  {
    allowRestaurantOverride: t.Boolean({
      description:
        'Whether a restaurant should be allowed to delete this event, regardless of who raised it.',
    }),
    category: t.Optional(
      t.String({
        description:
          'A free text category used to group multiple events. This field is not intended to be used by clients.',
        deprecated: true,
      }),
    ),
    duration: t.Optional(
      t.String({
        description:
          'Either a timespan in the HH:mm format or `untilTomorrow` (this will be the next day at 4:30 am +/- 10 minutes local time). Note if both duration and `endDate` are specified duration takes precedence.',
      }),
    ),
    endDate: t.Optional(
      t.Union([
        t.Date({ description: 'ISO 8601 format of the end datetime of the offline event.' }),
        t.Null(),
      ]),
    ),
    legacyTempOfflineType: t.Optional(LegacyTempOfflineStatusSchema),
    name: t.String({ description: 'Name of the offline event to be created.' }),
    reason: t.String({ description: 'The reason for creating the offline event.' }),
    restaurantIds: t.String({
      description:
        'A comma separated list of the IDs of the restaurants to include in the offline event. No limit to the number accepted by the endpoint, but unexpected behaviour mat occur at more than 500 IDs.',
    }),
    startDate: t.Date({
      description: 'ISO 8601 format of the start datetime of the offline event.',
    }),
  },
  {
    additionalProperties: false,
    example: {
      allowRestaurantOverride: true,
      duration: '1:00:00',
      name: 'Out of Chicken',
      reason: 'No more chicken in stock.',
      restaurantIds: '12345',
      startDate: '2020-01-16T09:00:00Z',
    },
  },
)

export const OnlineItemsRequestSchema = t.Object(
  {
    modifierIds: t.Optional(
      t.Array(t.String(), {
        minItems: 0,
        maxItems: 25,
        description: 'Modifier identifiers. Maximum sum of 25 Variation and Modifier IDs.',
      }),
    ),
    variationIds: t.Optional(
      t.Array(t.String(), {
        minItems: 0,
        maxItems: 25,
        description: 'Variation identifiers. Maximum sum of 25 Variation and Modifier IDs.',
      }),
    ),
  },
  { example: { modifierIds: ['777', '888', '999'], variationIds: ['111', '222', '333'] } },
)

export const OptimizelyDataSchema = t.Object(
  {
    cdnUrl: t.Optional(
      t.Union([t.String({ description: 'Location of the Optimizely data file' }), t.Null()]),
    ),
    dataFileRevision: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the Optimizely revision',
      }),
    ),
  },
  { additionalProperties: false },
)

export const OrderGeoPositionSchema = t.Object(
  {
    latitude: t.Optional(
      t.Number({
        format: 'decimal',
        description: "The latitude value of the customer's Geoposition.",
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'decimal',
        description: "The longitude value of the customer's Geoposition.",
      }),
    ),
  },
  { description: 'Geoposition object containing latitude and longitude values.' },
)

export const OrderAddressSuccessResponseSchema = t.Object(
  {
    address: t.Optional(
      t.Array(t.String(), {
        description: "An array of strings containing lines of the customer's order address.",
      }),
    ),
    city: t.Optional(
      t.String({
        description: "String value containing the city name of the customer's order address.",
      }),
    ),
    email: t.Optional(t.String({ description: "The customer's email address." })),
    geoPosition: t.Optional(t.Union([OrderGeoPositionSchema, t.Null()])),
    name: t.Optional(t.String({ description: "The customer's name." })),
    phoneNumber: t.Optional(t.String({ description: "The customer's phone number." })),
    polygonName: t.Optional(
      t.String({
        description:
          "String value containing the polygon name of customer's order address (in tenants with no polygon name, will be the same as postcode).",
      }),
    ),
    postCode: t.Optional(
      t.String({
        description: "String value containing the postcode of the customer's order address.",
      }),
    ),
    serviceType: t.Optional(
      t.UnionEnum(['delivery', 'collection'], {
        description: 'Service Type associated with the order details.',
        default: undefined,
      }),
    ),
  },
  {
    example: {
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
    description: 'The response object after successfully updating an order address.',
  },
)

export const OrderEligibleForRestaurantCompensationSchema = t.Object(
  {
    IsEligible: t.Optional(
      t.Boolean({
        description: 'Flag that informs if the cancelled order is eligible for compensation',
      }),
    ),
    OrderId: t.Optional(t.String({ description: 'Id for the order' })),
  },
  { example: { IsEligible: true, OrderId: 'c9639af6-04a3-4376-bb4b-5e95cc8b80eb' } },
)

export const OrderHistoryItemSchema = t.Object(
  {
    detail: t.Optional(
      t.Union([t.String({ description: 'Additional information about status update' }), t.Null()]),
    ),
    occurredAt: t.Optional(t.Date({ description: 'ISO 8601 Date/Time of status update' })),
    orderState: t.Optional(ClientOrderStateSchema),
    updatedBy: t.Optional(
      t.Union([t.String({ description: 'User who made the status update' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const OrderItemAccessorySchema = t.Object(
  {
    accessoryName: t.Optional(
      t.Union([t.String({ description: 'Name of the accessory' }), t.Null()]),
    ),
    groupId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Group id of the accessory',
      }),
    ),
    id: t.Optional(t.Union([t.String({ description: 'Id of the accessory' }), t.Null()])),
    itemReference: t.Optional(
      t.Union([
        t.String({
          description:
            'Item reference uniquely identifying a product on the menu but not basket instance of a product',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.Union([t.String({ description: 'Name of the accessory' }), t.Null()])),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Quantity of accessories',
      }),
    ),
    totalPrice: t.Optional(
      t.Number({ format: 'decimal', description: 'Total price of the accessory' }),
    ),
  },
  { additionalProperties: false },
)

export const OrderItemSchema = t.Recursive((Self) =>
  t.Object(
    {
      basketIds: t.Optional(
        t.Union([
          t.Array(t.String(), {
            description:
              "Array of basket id's that make up the item. Can be multiple due to Zeus' grouping of items",
          }),
          t.Null(),
        ]),
      ),
      comment: t.Optional(t.Union([t.String({ description: 'Additional comments' }), t.Null()])),
      id: t.Optional(t.Union([t.String({ description: 'Basket Id of the order item' }), t.Null()])),
      itemReference: t.Optional(
        t.Union([
          t.String({
            description:
              'Item reference uniquely identifying a product on the menu but not basket instance of a product',
          }),
          t.Null(),
        ]),
      ),
      menuIdentifier: t.Optional(
        t.Union([t.String({ description: 'Just Eat menu identifier' }), t.Null()]),
      ),
      menuNumber: t.Optional(
        t.Union([t.String({ description: 'Just Eat menu number' }), t.Null()]),
      ),
      name: t.Optional(t.Union([t.String({ description: 'Name of the item' }), t.Null()])),
      orderItemAccessories: t.Optional(
        t.Union([
          t.Array(OrderItemAccessorySchema, { description: 'Array of accessories for this item' }),
          t.Null(),
        ]),
      ),
      orderItems: t.Optional(
        t.Union([t.Array(Self, { description: 'Array of sub items for this item' }), t.Null()]),
      ),
      productCategory: t.Optional(
        t.Union([t.String({ description: 'Just Eat product category' }), t.Null()]),
      ),
      productTypeId: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Just Eat product type id',
        }),
      ),
      quantity: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Quantity of the item',
        }),
      ),
      totalPrice: t.Optional(
        t.Number({ format: 'decimal', description: 'Total price of this item' }),
      ),
    },
    { additionalProperties: false },
  ),
)

export const OrderNumberValiditySchema = t.Object(
  {
    ComparisonOperator: t.Optional(
      t.Union([t.String({ description: 'The comparison operator (e.g. >, <, ==)' }), t.Null()]),
    ),
    NumberOfOrders: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of orders for the comparison',
      }),
    ),
  },
  { additionalProperties: false },
)

export const OrderTypeSchema = t.UnionEnum(['Collection', 'Delivery', 'Unknown'], {
  description: 'Type of order',
  default: undefined,
})

export const PaymentInfoSchema = t.Object(
  {
    accountCreditAmount: t.Optional(
      t.Number({ format: 'decimal', description: 'Total amount paid for with account credit' }),
    ),
    cardAmount: t.Optional(t.Number({ format: 'decimal', description: 'Amount paid by card' })),
    cardFee: t.Optional(t.Number({ format: 'decimal', description: 'Card fee for the order' })),
    cardNumberLast4Digits: t.Optional(
      t.Union([t.String({ description: 'Last 4 digits of the payment card' }), t.Null()]),
    ),
    currency: t.Optional(
      t.Union([t.String({ description: 'Name of the currency used for the order' }), t.Null()]),
    ),
    deliveryCharge: t.Optional(
      t.Number({ format: 'decimal', description: 'Amount of cost that comes from delivery' }),
    ),
    discount: t.Optional(t.Number({ format: 'decimal', description: 'Total amount of discount' })),
    discountSource: t.Optional(
      t.Union([
        t.String({ description: 'Source of discount (i.e. Just Eat or restaurant funded)' }),
        t.Null(),
      ]),
    ),
    feeText: t.Optional(
      t.Union([
        t.String({ description: 'Type of fee (`spanner`, `card`, `servicecharge`)' }),
        t.Null(),
      ]),
    ),
    isCashPayment: t.Optional(t.Boolean({ description: 'Is it a cash order' })),
    leftToPay: t.Optional(
      t.Number({
        format: 'decimal',
        description:
          'Amount left for customer to pay in cash after all vouchers and discounts removed from total',
      }),
    ),
    taxes: t.Optional(
      t.Union([
        t.Record(t.String(), t.Number({ format: 'decimal' }), {
          description: 'Tax information for the order',
        }),
        t.Null(),
      ]),
    ),
    totalPrice: t.Optional(
      t.Number({ format: 'decimal', description: 'Total price of the order' }),
    ),
    voucherAmount: t.Optional(
      t.Number({ format: 'decimal', description: 'Total amount paid for with a voucher' }),
    ),
  },
  { additionalProperties: false },
)

export const RestaurantInfoSchema = t.Object(
  {
    addressCity: t.Optional(
      t.Union([t.String({ description: 'Restaurant address city' }), t.Null()]),
    ),
    addressLine1: t.Optional(
      t.Union([t.String({ description: 'Restaurant address line 1' }), t.Null()]),
    ),
    geoLocation: t.Optional(t.Union([GeoLocationSchema, t.Null()])),
    name: t.Optional(t.Union([t.String({ description: 'Restaurant name' }), t.Null()])),
    phoneNumber: t.Optional(
      t.Union([t.String({ description: 'Restaurant phone number' }), t.Null()]),
    ),
    postalCode: t.Optional(t.Union([t.String({ description: 'Restaurant name' }), t.Null()])),
    vatRegistrationNumber: t.Optional(
      t.Union([t.String({ description: 'Restaurant VAT registration number' }), t.Null()]),
    ),
    website: t.Optional(t.Union([t.String({ description: 'Restaurant website' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const PartnerInfoSchema = t.Object(
  {
    friendlyOrderReference: t.Optional(
      t.Union([t.String({ description: 'Friendly order reference' }), t.Null()]),
    ),
    orderReference: t.Optional(
      t.Union([
        t.String({ description: 'Reference that partner uses to identify the order' }),
        t.Null(),
      ]),
    ),
    partnerId: t.Optional(
      t.Union([t.String({ description: 'Partner id of the source' }), t.Null()]),
    ),
    partnerName: t.Optional(
      t.Union([t.String({ description: 'Partner name of the source' }), t.Null()]),
    ),
    source: t.Optional(
      t.Union([
        t.String({ description: 'Where did the order originate (Just Eat, third party etc.)' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const OrderPadClientOrderSchema = t.Object(
  {
    acceptedAt: t.Optional(
      t.Date({ description: 'ISO 8601 Date/Time order was accepted by the restaurant' }),
    ),
    acceptedFor: t.Optional(
      t.Date({ description: 'ISO 8601 Date/Time time due at the point of acceptance' }),
    ),
    addressLines: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Customer address' }), t.Null()]),
    ),
    asSoonAsPossible: t.Optional(
      t.Boolean({ description: 'Will be false if order was a preorder' }),
    ),
    attemptedDeliveryQuery: t.Optional(AttemptedDeliveryQuerySchema),
    badItemClaims: t.Optional(
      t.Union([
        t.Array(BadItemClaimSchema, {
          description: 'A list of bad item claims attached to the order',
        }),
        t.Null(),
      ]),
    ),
    cancellationInfo: t.Optional(CancellationInfoSchema),
    cancelledAt: t.Optional(t.Date({ description: 'ISO 8601 Date/Time order was cancelled' })),
    city: t.Optional(t.Union([t.String({ description: 'Customer city' }), t.Null()])),
    customerId: t.Optional(t.Union([t.String({ description: 'Platform customer id' }), t.Null()])),
    customerNote: t.Optional(
      t.Union([t.String({ description: 'Customer added notes' }), t.Null()]),
    ),
    deliveredAt: t.Optional(
      t.Union([t.Date({ description: 'ISO 8601 Date/Time order was delivered' }), t.Null()]),
    ),
    deliveryDriverInfo: t.Optional(DeliveryDriverInfoSchema),
    deliveryDriverUsername: t.Optional(
      t.Union([
        t.String({ description: 'Delivery drivers user name (usually their phone number)' }),
        t.Null(),
      ]),
    ),
    deliveryNote: t.Optional(
      t.Union([t.String({ description: 'Delivery specific notes' }), t.Null()]),
    ),
    eposState: t.Optional(EposStateSchema),
    estimatedDeliveryTimeInSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How long until order will be delivered in seconds (RDS only)',
      }),
    ),
    estimatedHandoverTimeInSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How long until order needs to be handed over to driver in seconds (RDS only)',
      }),
    ),
    externalCustomerId: t.Optional(
      t.Union([
        t.String({ description: 'Customer id restaurants can use to identify customer' }),
        t.Null(),
      ]),
    ),
    id: t.Optional(
      t.Union([t.String({ description: 'Id used to identify the order in Zeus' }), t.Null()]),
    ),
    isPreorder: t.Optional(t.Boolean({ description: 'Whether order is a preorder' })),
    isRdsOrder: t.Optional(
      t.Boolean({ description: 'Will be true if delivery is being arranged by Just Eat' }),
    ),
    lateOrderCompensationQuery: t.Optional(LateOrderCompensationQuerySchema),
    lateOrderInfo: t.Optional(LateOrderInfoSchema),
    location: t.Optional(GeoLocationSchema),
    missingItemClaims: t.Optional(
      t.Union([
        t.Array(MissingItemClaimSchema, {
          description: 'A list of missing item claims attached to the order',
        }),
        t.Null(),
      ]),
    ),
    modernId: t.Optional(
      t.Union([t.String({ description: 'Just Eat modern order id' }), t.Null()]),
    ),
    name: t.Optional(t.Union([t.String({ description: 'Customer name' }), t.Null()])),
    notes: t.Optional(t.Union([t.String({ description: 'General order notes' }), t.Null()])),
    orderHistory: t.Optional(
      t.Union([
        t.Array(OrderHistoryItemSchema, {
          description: 'Ordered history of status updates to the order and when they happened',
        }),
        t.Null(),
      ]),
    ),
    orderItems: t.Optional(
      t.Union([t.Array(OrderItemSchema, { description: 'A list of order items' }), t.Null()]),
    ),
    orderState: t.Optional(ClientOrderStateSchema),
    orderType: t.Optional(OrderTypeSchema),
    paymentInfo: t.Optional(PaymentInfoSchema),
    phone: t.Optional(
      t.Union([
        t.String({
          description:
            'Customer phone number (will be phone masking number in markets when enabled)',
        }),
        t.Null(),
      ]),
    ),
    phoneMaskingCode: t.Optional(
      t.Union([
        t.String({
          description: 'Code to use when calling customer phone masking number about this order',
        }),
        t.Null(),
      ]),
    ),
    postcode: t.Optional(t.Union([t.String({ description: 'Customer postcode' }), t.Null()])),
    preferredTimeDue: t.Optional(
      t.Date({ description: 'Current agreed delivery time of the order' }),
    ),
    prepareOrderFor: t.Optional(
      t.Union([
        t.Date({ description: 'ISO 8601 Date/Time when order should be prepared for' }),
        t.Null(),
      ]),
    ),
    previousOrders: t.Optional(
      t.Union([
        t.String({ description: 'Number of previous Just Eat orders by the customer' }),
        t.Null(),
      ]),
    ),
    previousOrdersToRestaurant: t.Optional(
      t.Union([
        t.String({ description: 'Number of previous orders by the customer to this restaurant' }),
        t.Null(),
      ]),
    ),
    rdsPickupTime: t.Optional(
      t.Union([
        t.Date({ description: 'ISO 8601 Date/Time when order will be picked up by RDS partner' }),
        t.Null(),
      ]),
    ),
    receivedAt: t.Optional(t.Date({ description: 'ISO 8601 Date/Time order was paid' })),
    restaurantId: t.Optional(
      t.Union([t.String({ description: 'Restaurant Id of the order' }), t.Null()]),
    ),
    restaurantInformation: t.Optional(RestaurantInfoSchema),
    sourcePartner: t.Optional(PartnerInfoSchema),
    startOrderPreparationAt: t.Optional(
      t.Union([
        t.Date({ description: 'ISO 8601 Date/Time for restaurant to start preparing the order' }),
        t.Null(),
      ]),
    ),
    timeDue: t.Optional(t.Date({ description: 'Current agreed delivery time of the order' })),
    withDriverAt: t.Optional(
      t.Union([
        t.Date({ description: 'ISO 8601 Date/Time order was handed over to driver' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const OrderStateChangeSchema = t.Object(
  {
    newState: ClientOrderStateSchema,
    timeAcceptedFor: t.Optional(
      t.Date({
        description: 'If accepting order what date time (with offset) are you accepting it for',
      }),
    ),
  },
  { additionalProperties: false },
)

export const OrderTimeSuccessResponseSchema = t.Object(
  {
    asap: t.Optional(
      t.Boolean({
        description: 'True if the user has selected as soon as possible on the order, else false',
      }),
    ),
    dateTime: t.Optional(
      t.String({ description: 'The time the customer has requested their order for.' }),
    ),
    orderable: t.Optional(
      t.Boolean({
        description: 'Boolean value indicating whether the current basket is orderable.',
      }),
    ),
    utcOrderTime: t.Optional(
      t.String({ description: 'The time (in UTC) the customer has requested their order for' }),
    ),
  },
  {
    example: {
      asap: true,
      dateTime: '2020-02-05T16:26:30+0000',
      orderable: true,
      utcOrderTime: '2020-02-05T16:26:30+0000',
    },
    description: 'The response object for successful updates to order time.',
  },
)

export const OrderpadMenuItemSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ description: 'The id of the menu item' }), t.Null()])),
    isOutOfStock: t.Optional(t.Boolean({ description: 'Is this menu item out of stock' })),
    name: t.Optional(t.Union([t.String({ description: 'Name of the menu item' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const OrderpadSetupTypeSchema = t.UnionEnum(['Unknown', 'SignUp', 'Upgrade', 'Swap'], {
  description: 'Type of order pad set up',
  default: undefined,
})

export const OrdersDataSchema = t.Object(
  {
    unreceivedOrders: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'List of all changed orders for a restaurant' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const PagedAfterOnlyCursorResponseSchema = t.Object(
  {
    paging: t.Optional(
      t.Object(
        {
          cursors: t.Optional(
            t.Object(
              {
                after: t.Optional(
                  t.String({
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
  { example: { paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } } } },
)

export const PagedAvailabilitiesResponseSchema = t.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    t.Object({
      availabilities: t.Optional(
        t.Array(AvailabilitySchema, {
          description: "List of availabilities for a given restaurant's menu.",
        }),
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const PagedCategoriesResponseSchema = t.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    t.Object({
      categories: t.Optional(
        t.Array(CategoryBaseSchema, {
          description: "List of categories for a given restaurant's menu.",
        }),
      ),
    }),
  ],
  {
    example: {
      categories: [
        { description: 'Sumptuous starters', id: '3', name: 'Starters' },
        { description: 'Magnificent mains', id: '4', name: 'Mains' },
      ],
      paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
    },
  },
)

export const PagedCategoryItemsResponseSchema = t.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    t.Object({
      itemIds: t.Optional(
        t.Array(t.String(), {
          description: 'List of item IDs which are assigned to the specified category',
        }),
      ),
    }),
  ],
  {
    example: {
      itemIds: ['65143901', '65143902', '65143903', '65143904', '65143905'],
      paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
    },
  },
)

export const PagedDealItemVariationResponseSchema = t.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    t.Object({
      dealItemVariations: t.Optional(
        t.Array(DealItemVariationSchema, {
          description: 'List of deal item variations which form the specified deal group',
        }),
      ),
    }),
  ],
  {
    example: {
      dealItemVariations: [
        { additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 },
        { additionPrice: 100, dealItemVariationId: '8548153', maxChoices: 2, minChoices: 1 },
      ],
      paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
    },
  },
)

export const StorageSchema = t.Object(
  {
    stgInstruction: t.Optional(
      t.Union([t.String({ description: 'Storage/Usage instructions' }), t.Null()]),
    ),
  },
  { example: { stgInstruction: 'Example' } },
)

export const ProductFoodSafetySchema = t.Object(
  {
    additives: t.Optional(
      t.Array(AdditiveSchema, { minItems: 0, maxItems: 26, description: 'List of additives' }),
    ),
    allergens: t.Optional(
      t.Array(AllergenSchema, { minItems: 0, maxItems: 29, description: 'List of allergens' }),
    ),
    id: t.Optional(t.String({ description: 'Encrypted Product/Addon Id' })),
    ingredients: t.Optional(
      t.Array(IngredientsSchema, { minItems: 0, maxItems: 80, description: 'List of ingredients' }),
    ),
    manufacturer: t.Optional(ManufacturerSchema),
    nutritional: t.Optional(NutritionalSchema),
    storage: t.Optional(StorageSchema),
    type: t.Optional(t.String({ description: 'Product or Addon' })),
  },
  { additionalProperties: false },
)

export const PagedFoodSafetyResponseSchema = t.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    t.Object({
      data: t.Optional(
        t.Array(ProductFoodSafetySchema, {
          minItems: 0,
          maxItems: 500,
          description: 'List of Products with food safety data.',
        }),
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const PagedMenuDealGroupsResponseSchema = t.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    t.Object({
      dealGroups: t.Optional(
        t.Array(MenuDealGroupBaseSchema, {
          description: "List of deal groups for the given menu item on the given restaurant's menu",
        }),
      ),
    }),
  ],
  {
    example: {
      dealGroups: [
        { id: '23435309-1', name: 'Choose your base', numberOfChoices: 1 },
        { id: '23435309-2', name: 'Choose your halves', numberOfChoices: 2 },
      ],
      paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
    },
  },
)

export const PagedMenuItemsResponseSchema = t.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    t.Object({
      items: t.Optional(
        t.Array(MenuItemBaseSchema, {
          description: "List of menu items for a given restaurant's menu.",
        }),
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const PagedMenuModifierGroupsResponseSchema = t.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    t.Object({
      modifierGroups: t.Optional(
        t.Array(MenuModifierGroupSchema, {
          description:
            "List of modifier groups for the given menu item on the given restaurant's menu",
        }),
      ),
    }),
  ],
  {
    example: {
      modifierGroups: [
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
  },
)

export const PagedVariationsResponseSchema = t.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    t.Object({
      variations: t.Optional(
        t.Array(VariationSchema, {
          description: "List of variations for the given menu item on the given restaurant's menu",
        }),
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const PasswordResetFlowResponseSchema = t.Object(
  {
    email: t.Optional(t.String({ description: "The consumer's email address." })),
    globalUserId: t.Optional(
      t.String({ description: 'Global identifier for consumer and tenant.' }),
    ),
  },
  { example: { email: 'example@just-eat.com', globalUserId: '8It2lEaJjG82nJtxO00Iab0CoF0=' } },
)

export const RequestRestaurantSchema = t.Object({
  menuId: t.Optional(t.String({ description: "Id of the restaurant's menu" })),
  restaurantId: t.String({ description: 'Id of the restaurant' }),
})

export const PredictiveSearchRequestSchema = t.Object(
  {
    location: t.Optional(t.String({ description: "User's location" })),
    restaurants: t.Array(RequestRestaurantSchema, {
      maxItems: 2000,
      uniqueItems: true,
      description: 'Restaurants that can be included in the search',
    }),
    searchTerm: t.String({
      minLength: 1,
      description: "User's search term - at least one character required",
    }),
  },
  {
    example: {
      location: 'BS1',
      restaurants: [{ restaurantId: '1234' }, { menuId: '678', restaurantId: '1235' }],
      searchTerm: 'Pizza',
    },
  },
)

export const PredictiveSearchResponseItemSchema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(['Restaurant', 'Cuisine', 'Dish'], {
        description: 'Grouping to which term belongs',
        default: undefined,
      }),
    ),
    suggestedTerm: t.Optional(t.String({ description: 'Suggested search term' })),
  },
  { example: { category: 'Restaurant', suggestedTerm: 'Pizza Palace' } },
)

export const PredictiveSearchResponseSchema = t.Object(
  {
    suggestions: t.Optional(
      t.Array(PredictiveSearchResponseItemSchema, {
        maxItems: 10,
        uniqueItems: false,
        description: 'Ordered list of suggested term completions',
      }),
    ),
  },
  {
    example: {
      suggestions: [
        { category: 'Restaurant', suggestedTerm: 'Pizza Palace' },
        { category: 'Cuisine', suggestedTerm: 'Pizza' },
        { category: 'Dish', suggestedTerm: 'Large Hawaiian' },
      ],
    },
  },
)

export const ProductRecommendationsResponseSchema = t.Object(
  {
    recommendations: t.Optional(
      t.Array(
        t.Object(
          {
            confidence: t.Optional(
              t.Number({
                format: 'double',
                description:
                  'Gets or sets the confidence level of this recommendation (between 0 and 1).',
              }),
            ),
            imageUrl: t.Optional(
              t.String({
                description: 'The URL of the image, if available, to display with the view',
              }),
            ),
            productId: t.Optional(
              t.String({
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
    renderWithView: t.Optional(
      t.String({
        description:
          'Gets or sets the name of the UI component that the client should use to display the recommendations,\r\nwhich is taken from the experiment data for the user.',
      }),
    ),
    restaurantId: t.Optional(t.String({ description: 'Gets or sets the restaurant id' })),
  },
  { description: 'Contains all recommendations for a product.' },
)

export const ProductWithOfflineStatusSchema = t.Object(
  {
    CategoryIds: t.Optional(
      t.Array(t.String(), { description: 'List of Category IDs this product belongs to.' }),
    ),
    Description: t.Optional(t.String({ description: 'Product description.' })),
    Id: t.Optional(t.String({ description: 'Product identifier.' })),
    IsOffline: t.Optional(
      t.Boolean({ description: 'True if this Product is not available to purchase.' }),
    ),
    Name: t.Optional(t.String({ description: 'Product name.' })),
    NextAvailableAt: t.Optional(
      t.Union([
        t.Date({ description: 'Time when product will be brought back online.' }),
        t.Null(),
      ]),
    ),
    Price: t.Optional(
      t.Object(
        {
          CurrencyCode: t.Optional(
            t.String({ description: 'The currency of this Price in ISO 4217 format.' }),
          ),
          Value: t.Optional(
            t.Number({
              format: 'integer',
              description: 'The value of this Price in the minor unit of the currency.',
            }),
          ),
        },
        { description: 'The price of this Product.' },
      ),
    ),
  },
  {
    example: {
      CategoryIds: ['1'],
      Description: '',
      Id: '111',
      IsOffline: false,
      Name: 'Coca-Cola 0.33L',
      NextAvailableAt: null,
      Price: { CurrencyCode: 'GBP', Value: 99 },
    },
    description: 'Product.',
  },
)

export const ProductsResponseSchema = t.Object(
  {
    Paging: t.Optional(
      t.Object(
        {
          Cursors: t.Optional(
            t.Object(
              {
                After: t.Optional(
                  t.String({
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
    Products: t.Optional(
      t.Array(ProductWithOfflineStatusSchema, {
        description: 'List of products for a given restaurant.',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const PromotedPlacementActivePlacementSchema = t.Object(
  {
    availableActions: t.Optional(
      t.Array(
        t.UnionEnum(['adjustBudget', 'cancel', 'pause', 'resume', 'undoCancel'], {
          default: undefined,
        }),
        { description: 'A list of the currently supported actions for this placement.' },
      ),
    ),
    deliveryArea: t.String({
      description: 'The postcode or location that the placement applies to.',
    }),
    placementId: t.String({ description: 'The unique identifier of the placement.' }),
    purchaseDate: t.Date({
      description: 'The UTC date and time at which this placement was purchased.',
    }),
    status: t.Object(
      {
        budget: t.Optional(
          t.Object(
            {
              code: t.UnionEnum(['budgetLow', 'budgetExhausted'], {
                description:
                  "The status code that describes this placement's current budget status.",
                default: undefined,
              }),
            },
            { description: 'The budget status of this placement.' },
          ),
        ),
        contract: t.Optional(
          t.Object(
            {
              cancellableAfterDate: t.Optional(
                t.Date({
                  description:
                    'The UTC date and time after which this placement may be cancelled. Available if the status code is `inNonCancellablePeriod`.',
                }),
              ),
              code: t.UnionEnum(['inNonCancellablePeriod', 'cancelled'], {
                description: "The status code that describes this placement's contract status.",
                default: undefined,
              }),
              endDate: t.Optional(
                t.Date({
                  description:
                    'The UTC date and time at which this placement will end. Available if the status code is "cancelled".',
                }),
              ),
            },
            { description: "The status of this placement's contract." },
          ),
        ),
        pause: t.Optional(
          t.Object(
            {
              code: t.Literal('paused', {
                description: "The status code that describes this placement's pause status.",
              }),
              pauseDate: t.Optional(
                t.Date({
                  description:
                    'The UTC date and time at which this placement was paused as a result of a manual action. Available if the status code is "paused".',
                }),
              ),
              resumeDate: t.Optional(
                t.Date({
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
    weeklyBudget: t.Object(
      {
        maximumAllowable: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The maximum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget that exceeds this amount.',
        }),
        minimumAllowable: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The minimum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget lower than this amount.',
        }),
        recommended: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The recommended budget for this week so that the budget does not run out in the smallest unit of local currency (e.g., pence).',
        }),
        remaining: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The remaining budget for this week in the smallest unit of local currency (e.g., pence).',
        }),
        total: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The total budget for this week in the smallest unit of local currency (e.g., pence).',
        }),
      },
      { description: 'Contains information about the weekly budget for this placement.' },
    ),
  },
  {
    example: {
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
  },
)

export const PromotedPlacementActivePlacementsForRestaurantResponseSchema = t.Object(
  {
    contract: t.Optional(
      t.Object(
        {
          nonCancellablePeriodEndDate: t.Optional(
            t.String({
              description:
                'The UTC time after which the non-cancellable period ends for this restaurant. If not specified, this restaurant has week-by-week rolling contracts.',
            }),
          ),
        },
        { description: 'Information about the contract for this restaurant.' },
      ),
    ),
    metadata: t.Optional(
      t.Object(
        {
          currency: t.Optional(
            t.String({
              description:
                'The currency used for the budget data in ISO 4217 format, e.g., GBP, EUR or AUD.',
            }),
          ),
          effectiveDate: t.Optional(
            t.Date({
              description:
                'The UTC time at which the request was processed for relative time calculations.',
            }),
          ),
        },
        { description: 'Additional metadata that may assist the rendering of the response.' },
      ),
    ),
    placements: t.Array(PromotedPlacementActivePlacementSchema, {
      description: 'List of promoted placements active for a given restaurant.',
    }),
  },
  {
    example: {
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
  },
)

export const PromotedPlacementAvailablePlacementSchema = t.Object(
  {
    deliveryArea: t.String({
      description: 'The postcode or location that is available for starting a placement.',
    }),
    inAllowList: t.Optional(
      t.Boolean({
        description:
          'Indicates whether this placement is in the allow list for self-service purchase by the restaurant partner.',
      }),
    ),
    weeklyBudget: t.Object(
      {
        maximumAllowable: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The maximum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget that exceeds this amount.',
        }),
        minimumAllowable: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The minimum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget lower than this amount.',
        }),
        recommended: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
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
    example: {
      deliveryArea: 'NW6',
      inAllowList: true,
      weeklyBudget: { maximumAllowable: 100000, minimumAllowable: 500, recommended: 13000 },
    },
  },
)

export const PromotedPlacementAvailablePlacementsForRestaurantResponseSchema = t.Object(
  {
    metadata: t.Optional(
      t.Object(
        {
          currency: t.Optional(
            t.String({
              description:
                'The currency used for the budget data in ISO 4217 format, e.g., GBP, EUR or AUD.',
            }),
          ),
          effectiveDate: t.Optional(
            t.Date({
              description:
                'The UTC time at which the request was processed for relative time calculations.',
            }),
          ),
          timeZone: t.Optional(
            t.String({
              description: "The restaurant's timezone in IANA format, e.g., Europe/London.",
            }),
          ),
        },
        { description: 'Additional metadata that may assist the rendering of the response.' },
      ),
    ),
    placements: t.Optional(
      t.Array(PromotedPlacementAvailablePlacementSchema, {
        description: 'List of promoted placements available for purchase for a given restaurant.',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const PromotedPlacementCancelPlacementRequestSchema = t.Union(
  [
    t.Object({
      cancellationEffective: t.Literal('atEndOfWeek', {
        description: 'When the cancellation should take effect.',
      }),
    }),
    t.Object({
      cancellationEffective: t.Literal('atSpecifiedTime', {
        description: 'When the cancellation should take effect.',
      }),
      cancellationTime: t.Date({
        description: 'The UTC time at which the cancellation should take effect.',
      }),
    }),
  ],
  { example: { cancellationEffective: 'atEndOfWeek' } },
)

export const PromotedPlacementCandidateRestaurantSchema = t.Object(
  {
    rank: t.Optional(
      t.Number({
        description:
          'The relative rank of this candidate restaurant in relation to others in the response. A smaller number indicates that this restaurant should be shown closer to the beginning of the list.',
      }),
    ),
    restaurantId: t.Optional(
      t.String({ description: 'The unique identifier of the candidate restaurant.' }),
    ),
  },
  { example: { metadata: { key: 'value' }, rank: 1, restaurantId: '1234' } },
)

export const PromotedPlacementCandidateRestaurantsResponseSchema = t.Object(
  {
    candidateRestaurants: t.Optional(
      t.Array(PromotedPlacementCandidateRestaurantSchema, {
        description: 'An array of candidate restaurants that are available for Promoted Placement.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {
          availableFilteredPositions: t.Optional(
            t.Number({
              description:
                'The number of Promoted Placement positions available in this location when displaying a filtered list of restaurants.',
            }),
          ),
          availableUnfilteredPositions: t.Optional(
            t.Number({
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
    additionalProperties: false,
    example: {
      candidateRestaurants: [
        { rank: 1, restaurantId: '1234' },
        { rank: 2, restaurantId: '4567' },
        { rank: 3, restaurantId: '3245' },
      ],
      metadata: { availableFilteredPositions: 2, availableUnfilteredPositions: 5 },
    },
  },
)

export const PromotedPlacementPlacementInsightsSchema = t.Object(
  {
    metadata: t.Optional(
      t.Object(
        {
          currency: t.Optional(
            t.String({
              description:
                'The currency used in the reports in ISO 4217 format, e.g., GBP, EUR or AUD.',
            }),
          ),
        },
        { description: 'Additional metadata that may assist the rendering of the response.' },
      ),
    ),
    reports: t.Record(
      t.String(),
      t.Object(
        {
          data: t.Object(
            {
              overall: t.Optional(
                t.Object(
                  {
                    menuViews: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description: 'The total number of menu views.',
                    }),
                    newCustomers: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description: 'The total number of new customers.',
                    }),
                    orderValue: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description:
                        'The total order value in the smallest unit of local currency (e.g., pence).',
                    }),
                    orders: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description: 'The total number of orders.',
                    }),
                  },
                  { description: 'Total values for this period.' },
                ),
              ),
              promotedPlacement: t.Optional(
                t.Object(
                  {
                    menuViews: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description: 'The total number of promoted menu views.',
                    }),
                    newCustomers: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description:
                        'The total number of new customers as a result of promoted placement.',
                    }),
                    orderValue: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description:
                        'The total order value resulting from promoted placement orders in the smallest unit of local currency (e.g., pence).',
                    }),
                    orders: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description:
                        'The total number of orders resulting from promoted placement menu views.',
                    }),
                    placementSpend: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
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
          period: t.Object(
            {
              createdAt: t.Date({
                description: 'The UTC time at which this report was generated.',
              }),
              endDate: t.Date({ description: 'The end date of this report period.' }),
              startDate: t.Date({ description: 'The start date of this report period.' }),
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
    example: {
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
  },
)

export const PropertiesSchema = t.Object(
  {
    accuracyScore: t.Optional(
      t.Number({
        format: 'integer',
        minimum: 1,
        maximum: 100,
        description: 'Just Eat Takeaway address accuracy score',
        default: 80,
      }),
    ),
    geocodingProvider: t.Optional(t.String({ description: 'the geocoding provider' })),
    matchScore: t.Optional(
      t.Number({
        format: 'integer',
        minimum: 1,
        maximum: 100,
        description: 'Just Eat Takeaway address match score',
        default: 100,
      }),
    ),
  },
  {
    example: { accuracyScore: 100, geocodingProvider: 'Google', matchScore: 100 },
    description: 'Geometry information for consumers location',
  },
)

export const PushNotificationRegistrationUpdateSchema = t.Object(
  {
    appType: t.Optional(AppTypeSchema),
    pushNotificationToken: t.Optional(
      t.Union([t.String({ description: 'Push notification token' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const PutProductBackOnTheMenuCommandSchema = t.Object(
  {
    deletedBy: t.Optional(
      t.Union([
        t.String({
          description: 'Application which requested operation e.g. Orderpad, RestaurantApp',
        }),
        t.Null(),
      ]),
    ),
    productIds: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'List of product Ids to be brought back online' }),
        t.Null(),
      ]),
    ),
    requestedAt: t.Optional(
      t.Union([t.Date({ description: 'Request date and time in ISO 8601 format' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const RedeemCommandSchema = t.Object({ pin: t.Optional(t.String()) })

export const RedeemCommandResponseSchema = t.Object({
  value: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const RedeemPaycodeCommandSchema = t.Object({ paycode: t.Optional(t.String()) })

export const RedeemPaycodeResponseSchema = t.Object({
  value: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const RedeliverOrderResolutionSchema = t.Object({
  NewDueDate: t.Optional(t.Date({ description: 'Updated due date for delivery of the order' })),
  Status: t.Optional(
    t.UnionEnum(['DriverAtAddress', 'Repreparing'], {
      description: 'The current status of the order',
      default: undefined,
    }),
  ),
})

export const RegistrationRequestSchema = t.Object(
  {
    appType: t.Optional(AppTypeSchema),
    password: t.Optional(t.Union([t.String({ description: 'Password' }), t.Null()])),
    pushNotificationId: t.Optional(
      t.Union([
        t.String({ description: 'The id used in push notification registration' }),
        t.Null(),
      ]),
    ),
    username: t.Optional(t.Union([t.String({ description: 'Username' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const RegistrationResponseSchema = t.Object(
  {
    appType: t.Optional(t.Union([t.String({ description: 'Application type' }), t.Null()])),
    restaurantId: t.Optional(
      t.Union([t.String({ description: 'The Id of the restaurant' }), t.Null()]),
    ),
    token: t.Optional(
      t.Union([t.String({ description: 'Created authentication token' }), t.Null()]),
    ),
    userId: t.Optional(t.Union([t.String({ description: 'The Id of the user' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReplaceRestaurantMenuRequestSchema = t.Object(
  {
    fileKeys: t.Optional(
      t.Array(
        t.String({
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
    example: { fileKeys: ['3c81dq0k9bhj1bn_menu_1.pdf', '1rhj7qhr6fhjgbm_menu_2.pdf'] },
    description: 'request containing links in s3 to new menu files',
  },
)

export const RestaurantCapabilitiesPaymentTypeItemSchema = t.Object(
  {
    cardTypes: t.Optional(
      t.Array(t.UnionEnum(['AMEX', 'DK', 'MASTERCARD', 'VISA', 'VISADK'], { default: undefined }), {
        description: 'List of card types (only applies to `Card` payment type)',
      }),
    ),
    maxOrderValueCents: t.Optional(
      t.Number({
        format: 'integer',
        description:
          'Max order value in smallest unit of relevant currency (only applies to `Cash` payment type)',
      }),
    ),
    paymentType: t.Optional(
      t.UnionEnum(['ApplePay', 'Card', 'Cash', 'GooglePay', 'PayPal', 'VCO'], {
        description: 'The payment type',
        default: undefined,
      }),
    ),
    selected: t.Optional(
      t.Boolean({ description: 'Flag to indicate if the payment type has been selected' }),
    ),
    token: t.Optional(
      t.String({
        description:
          'Token to be used with the payment type (only applies to `PayPal` payment type)',
      }),
    ),
    voucherAvailable: t.Optional(
      t.Boolean({ description: 'Flag to indicate if vouchers are available for the payment type' }),
    ),
  },
  { example: { cardTypes: ['VISA', 'MASTERCARD', 'AMEX'], paymentType: 'Card', selected: false } },
)

export const RestaurantCapabilitiesResponseSchema = t.Object(
  {
    availablePaymentTypes: t.Optional(
      t.Array(RestaurantCapabilitiesPaymentTypeItemSchema, {
        description: 'List of available payment types',
      }),
    ),
    feeConfig: t.Optional(
      t.Object(
        {
          amountCents: t.Optional(
            t.Number({
              format: 'integer',
              description: 'The fee amount in smallest unit of relevant currency',
            }),
          ),
        },
        { description: 'Details of any additional fees' },
      ),
    ),
  },
  {
    example: {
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
  },
)

export const RestaurantCommentsOnReviewSchema = t.Object(
  {
    restaurantComments: t.Optional(
      t.String({ description: 'Restaurant comments in response on the customer review' }),
    ),
  },
  { example: { restaurantComments: 'Thank you very much for positive feedback' } },
)

export const RestaurantFinanceDetailsSchema = t.Object(
  {
    paymentMode: t.Optional(
      t.Union([
        t.UnionEnum(['CardOnly', 'CardAndCash'], {
          description: 'Current payment mode',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const RestaurantSupportDetailsSchema = t.Object(
  {
    phoneNumber: t.Optional(
      t.Union([t.String({ description: 'Phone number of the restaurant' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const RestaurantTempOfflineSchema = t.Object(
  {
    categories: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'List of current temp offline categories' }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          { description: 'Temp offline type', default: undefined },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const RestaurantConfigurationSchema = t.Object(
  {
    addressCity: t.Optional(t.Union([t.String({ description: 'Address city' }), t.Null()])),
    addressLine1: t.Optional(t.Union([t.String({ description: 'Address line 1' }), t.Null()])),
    brandName: t.Optional(
      t.Union([
        t.String({ description: 'Name of the brand this restaurant belongs to' }),
        t.Null(),
      ]),
    ),
    financeDetails: t.Optional(RestaurantFinanceDetailsSchema),
    geoLocation: t.Optional(GeoLocationSchema),
    isDmsEnabled: t.Optional(t.Boolean({ description: 'Is DMS enabled' })),
    isFlypayEposEnabled: t.Optional(t.Boolean({ description: 'Is Flypay enabled' })),
    isRdsRestaurant: t.Optional(t.Boolean({ description: 'Is it RDS restaurant' })),
    logoUrl: t.Optional(t.Union([t.String({ description: 'Logo URL' }), t.Null()])),
    name: t.Optional(t.Union([t.String({ description: 'Name of the restaurant' }), t.Null()])),
    phoneNumber: t.Optional(t.Union([t.String({ description: 'Phone number' }), t.Null()])),
    postalCode: t.Optional(
      t.Union([t.String({ description: 'Post code of the restaurant' }), t.Null()]),
    ),
    supportDetails: t.Optional(RestaurantSupportDetailsSchema),
    tempOffline: t.Optional(RestaurantTempOfflineSchema),
    website: t.Optional(
      t.Union([t.String({ description: 'Web site address of the restaurant' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const RestaurantDeliveryFeesSchema = t.Object(
  {
    bands: t.Optional(
      t.Array(
        t.Object({
          fee: t.Optional(
            t.Number({
              format: 'integer',
              description: 'The delivery fee, in the smallest unit of local currency (e.g. pence).',
            }),
          ),
          minimumAmount: t.Optional(
            t.Number({
              format: 'integer',
              description:
                'The minimum order value (excluding fees) when this fee band applies. The fee with the highest `minimumAmount` that is less than or equal to order value applies. This is in the smallest unit of local currency (e.g. pence).',
            }),
          ),
        }),
        { description: 'Collection of delivery fee bands' },
      ),
    ),
    minimumOrderValue: t.Optional(
      t.Number({
        format: 'integer',
        description:
          'The minimum order value (excluding fees) required, in the smallest unit of local currency (e.g. pence).',
      }),
    ),
    restaurantId: t.Optional(t.String({ description: 'The identifier of the restaurant' })),
  },
  {
    example: {
      bands: [
        { fee: 250, minimumAmount: 1000 },
        { fee: 0, minimumAmount: 2000 },
      ],
      minimumOrderValue: 1000,
      restaurantId: '5678',
    },
  },
)

export const RestaurantDetailsLocationPositionSchema = t.Object(
  {
    coordinates: t.Optional(
      t.Array(t.Number({ format: 'double' }), {
        minItems: 2,
        maxItems: 2,
        description: 'longitude and latitude',
      }),
    ),
    type: t.Optional(t.Literal('Point', { description: 'type of primitive' })),
  },
  { description: 'Geoposition of the restaurant in GeoJSON format' },
)

export const RestaurantDetailsLocationSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'City of the restaurant' })),
    country: t.Optional(t.String({ description: 'Country of the restaurant' })),
    geoPosition: t.Optional(RestaurantDetailsLocationPositionSchema),
    postalCode: t.Optional(t.String({ description: 'Post code of the restaurant' })),
    region: t.Optional(t.String({ description: 'Region of the restaurant' })),
    streetAddress: t.Optional(t.String({ description: 'Street address of the restaurant' })),
  },
  { description: 'Location of the restaurant' },
)

export const RestaurantDetailsResponseSchema = t.Object(
  {
    allergenInformation: t.Optional(
      t.Object(
        {
          phoneNumber: t.Optional(
            t.String({ description: 'Phone number to contact restaurant about allergens' }),
          ),
          url: t.Optional(t.String({ description: 'Page with information about allergens' })),
        },
        { description: 'Allergen details of the restaurant' },
      ),
    ),
    contactOptions: t.Optional(
      t.Object(
        {
          emails: t.Optional(
            t.Array(
              t.Object(
                {
                  email: t.Optional(t.String({ description: 'Email contact' })),
                  usedFor: t.Optional(
                    t.Array(
                      t.UnionEnum(['Default', 'Invoice'], {
                        description: 'Array containing labels specifying email',
                        default: undefined,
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
          phoneNumbers: t.Optional(
            t.Array(
              t.Object(
                {
                  phoneNumber: t.Optional(t.String({ description: 'Phone number' })),
                  usedFor: t.Optional(
                    t.Array(
                      t.UnionEnum(['Default', 'Owner', 'Alternative'], {
                        description: 'Array containing labels specifying phone number',
                        default: undefined,
                      }),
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
    cuisines: t.Optional(
      t.Array(t.String({ description: 'Cuisine name' }), {
        description: 'Array of cuisines of restaurant',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'A unique identifier at tenant level for a given restaurant' }),
    ),
    legalInformation: t.Optional(
      t.Object(
        {
          companyNumber: t.Optional(t.String({ description: 'Company number of the restaurant' })),
          registeredName: t.Optional(
            t.String({ description: 'Legal company name of the restaurant' }),
          ),
        },
        { description: 'Legal information of the restaurant' },
      ),
    ),
    location: t.Optional(RestaurantDetailsLocationSchema),
    name: t.Optional(t.String({ description: 'The name of the restaurant.' })),
  },
  {
    example: {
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
    description: 'response containing details of the restaurant',
  },
)

export const RestaurantETAsSchema = t.Array(
  t.Object(
    {
      etaAtRestaurant: t.Optional(
        t.Number({ format: 'int32', description: 'Your best estimation in minutes' }),
      ),
      restaurantId: t.Optional(
        t.String({ description: 'The unique identifier of the restaurant.' }),
      ),
    },
    { example: { etaAtRestaurant: 1, restaurantId: '1' } },
  ),
)

export const RestaurantErrorResponseSchema = t.Object(
  {
    errorCode: t.Optional(
      t.String({
        description:
          'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
      }),
    ),
    errorId: t.Optional(
      t.String({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'Specific details about the error that may assist the you in resolving the issue',
      }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
      }),
    ),
    statusCode: t.Optional(t.String({ description: 'Http response status code' })),
    timestamp: t.Optional(t.Date({ description: 'Date-time when this request was processed' })),
  },
  {
    example: {
      errorCode: 'InvalidCountryCode',
      errorId: '6947c692-ca24-434d-8166-d4d54ef8d74e',
      message: "The country code 'zzz' is not supported.",
      requestId: '8000324e-0000-f400-b63f-84710c7967bb',
      statusCode: '400',
      timestamp: '2019-10-02T12:34:53.1214447+00:00',
    },
  },
)

export const RestaurantFeesSchema = t.Object(
  { bagFee: t.Optional(FeeSchema) },
  {
    example: {
      bagFee: {
        description: 'A charge for bags in delivery',
        serviceTypes: {
          collection: { amount: 5 },
          default: { amount: 0 },
          delivery: { amount: 10 },
        },
      },
    },
    description: 'An object encapsulating all possible fees which a restaurant can apply to itself',
  },
)

export const RestaurantInvoiceDownloadInformationSchema = t.Object(
  {
    downloadUrl: t.Optional(t.String({ description: 'The URL to download invoice content' })),
    expires: t.Optional(
      t.Date({
        description:
          'The time when the download URL expires and becomes invalid to download invoice content',
      }),
    ),
  },
  {
    example: {
      downloadUrl:
        'https://invoicesbucket.s3.eu-west-1.amazonaws.com/123456.html?X-Amz-Expires=60&x-amz-security-token=qw12qw12&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ABABABABAB/20201007/eu-west-1/s3/aws4_request&X-Amz-Date=20201007T162255Z&X-Amz-SignedHeaders=host;x-amz-security-token&X-Amz-Signature=34rt34rt',
      expires: '2020-10-07T16:23:55.000Z',
    },
    description: 'An information to download invoice content',
  },
)

export const RestaurantInvoiceSummarySchema = t.Object(
  {
    accountBalance: t.Optional(
      t.Number({
        format: 'integer',
        description:
          'Restaurant account balance at the end of the invoice period in smallest unit of relevant currency',
      }),
    ),
    createdDate: t.Optional(t.Date({ description: 'The invoice created date' })),
    currencyCode: t.Optional(
      t.String({ description: 'The ISO-4217 currency code associated with the invoice' }),
    ),
    endDate: t.Optional(t.Date({ description: 'The end date of the invoice period' })),
    id: t.Optional(t.String({ description: 'The Id of the invoice' })),
    invoiceAmount: t.Optional(
      t.Number({
        format: 'integer',
        description: 'Invoice amount for the invoice period in smallest unit of relevant currency',
      }),
    ),
    startDate: t.Optional(t.Date({ description: 'The start date of the invoice period' })),
  },
  { description: 'An invoice summary for the invoice period' },
)

export const RestaurantInvoicesSchema = t.Object(
  {
    invoices: t.Optional(
      t.Array(RestaurantInvoiceSummarySchema, {
        description: 'List of restaurant invoice summaries',
      }),
    ),
    paging: t.Optional(
      t.Object(
        {
          cursors: t.Optional(
            t.Object(
              {
                after: t.Optional(
                  t.String({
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
    example: {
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
  },
)

export const RestaurantOfflineStatusSchema = t.Object(
  {
    AllowRestaurantOverride: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether a restaurant should be allowed to reverse this offline status change through calls to the Restaurant Events endpoints.',
        }),
        t.Null(),
      ]),
    ),
    IsOffline: t.Optional(
      t.Boolean({ description: 'Represents the current offline status of the restaurant.' }),
    ),
    RestaurantId: t.Optional(
      t.String({
        description:
          'The unique identifier of the restaurant that has their offline status changed.',
      }),
    ),
    Tenant: t.Optional(
      t.UnionEnum(['au', 'dk', 'es', 'ie', 'it', 'no', 'uk', 'nz'], {
        description: 'The two letter country code for the market in which the restaurant operates.',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      AllowRestaurantOverride: false,
      IsOffline: true,
      RestaurantId: '123456',
      Tenant: 'uk',
    },
  },
)

export const RestaurantOrderAppliedDiscountSchema = t.Object(
  {
    discountAmount: t.Optional(
      t.Number({
        format: 'integer',
        description: 'The discount value in smallest unit of relevant currency',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['Percent', 'FirstTimeCustomer', 'StampCard'], {
        description: 'The type of discount',
        default: undefined,
      }),
    ),
  },
  { description: 'A discount item in an order' },
)

export const RestaurantOrderCustomerInfoSchema = t.Object(
  {
    deliveryAddress: t.Optional(
      t.Union([
        t.Array(t.String({ description: 'The address line' }), {
          description: 'The delivery address of the order',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.Union([t.String({ description: 'The customer name' }), t.Null()])),
  },
  { description: 'Information about a customer' },
)

export const RestaurantOrderItemSchema = t.Recursive((Self) =>
  t.Object(
    {
      description: t.Optional(t.String({ description: 'The description for the item' })),
      itemId: t.Optional(t.String({ description: 'The Id of the item' })),
      itemType: t.Optional(
        t.UnionEnum(['Product', 'MealPart', 'Accessory'], {
          description: 'The type of item',
          default: undefined,
        }),
      ),
      name: t.Optional(t.String({ description: 'The name of the item' })),
      quantity: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The quantity of the item',
        }),
      ),
      subItems: t.Optional(
        t.Array(Self, {
          description: 'The sub items of item, such as meal parts of the meal or accessories',
        }),
      ),
      synonym: t.Optional(t.String({ description: 'The synonym of the item' })),
      unitPrice: t.Optional(
        t.Number({ format: 'integer', description: 'The unit price for the item' }),
      ),
    },
    { description: 'An item in an order' },
  ),
)

export const RestaurantOrderPriceBreakdownSchema = t.Object(
  {
    accountCredits: t.Optional(
      t.Number({
        format: 'integer',
        description: 'The total amount of account credit(s) applied to the order',
      }),
    ),
    discounts: t.Optional(
      t.Number({
        format: 'integer',
        description: 'The total amount of discount(s) applied to the order',
      }),
    ),
    fees: t.Optional(
      t.Number({ format: 'integer', description: 'The total amount of fees applied to the order' }),
    ),
    items: t.Optional(
      t.Number({ format: 'integer', description: 'The total amount of order items' }),
    ),
    vouchers: t.Optional(
      t.Number({
        format: 'integer',
        description: 'The total amount of voucher(s) applied to the order',
      }),
    ),
  },
  { description: 'The order price breakdown (all amounts in smallest unit of relevant currency)' },
)

export const RestaurantOrderPaymentInfoSchema = t.Object(
  {
    fees: t.Optional(
      t.Array(
        t.Object({
          type: t.Optional(t.String({ description: 'The type of fee, such as delivery or card' })),
          value: t.Optional(
            t.Number({
              format: 'integer',
              description: 'The fee value in smallest unit of relevant currency',
            }),
          ),
        }),
        { description: 'The fees applied to the order' },
      ),
    ),
    paidDate: t.Optional(
      t.Union([
        t.Date({ description: 'The date and time the order was paid for, if known' }),
        t.Null(),
      ]),
    ),
    paymentLines: t.Optional(
      t.Array(
        t.Object(
          {
            fee: t.Optional(
              t.Number({
                format: 'integer',
                description: 'The payment fee in smallest unit of relevant currency',
              }),
            ),
            paymentMethod: t.Optional(
              t.String({ description: 'The payment method, such as cash or card' }),
            ),
            value: t.Optional(
              t.Number({
                format: 'integer',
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
  { description: 'Information about a payment' },
)

export const RestaurantOrderDetailsSchema = t.Object(
  {
    appliedDiscounts: t.Optional(
      t.Array(RestaurantOrderAppliedDiscountSchema, {
        description: 'List of restaurant applied discounts',
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          'The ISO-4217 currency code associated with the all prices and money amounts in order details',
      }),
    ),
    customerInfo: t.Optional(RestaurantOrderCustomerInfoSchema),
    deliveryPrice: t.Optional(
      t.Number({
        format: 'integer',
        description: 'The order delivery price in smallest unit of relevant currency',
      }),
    ),
    dueDate: t.Optional(t.Date({ description: 'The due date of the order' })),
    friendlyId: t.Optional(t.String({ description: 'The friendly order Id' })),
    id: t.Optional(t.String({ description: 'The Id of the order' })),
    orderItems: t.Optional(
      t.Array(RestaurantOrderItemSchema, { description: 'List of restaurant order items' }),
    ),
    orderNote: t.Optional(
      t.Union([t.String({ description: 'The customer note to the order' }), t.Null()]),
    ),
    orderPrice: t.Optional(
      t.Number({
        format: 'integer',
        description: 'The order price in smallest unit of relevant currency',
      }),
    ),
    orderPriceBreakdown: t.Optional(RestaurantOrderPriceBreakdownSchema),
    orderStatus: t.Optional(
      t.UnionEnum(['Completed', 'Cancelled'], {
        description: 'Status of completed order',
        default: undefined,
      }),
    ),
    paymentInfo: t.Optional(RestaurantOrderPaymentInfoSchema),
    paymentType: t.Optional(
      t.UnionEnum(['Card', 'Cash'], {
        description: 'The payment type (cash or card)',
        default: undefined,
      }),
    ),
    placedDate: t.Optional(t.Date({ description: 'The order placed date' })),
    previousRestaurantOrderCount: t.Optional(
      t.Number({
        description: "The customer's previous total number of orders made to this restaurant",
      }),
    ),
    previousTotalOrderCount: t.Optional(
      t.Number({
        description: "The customer's previous total number of orders made to all restaurants",
      }),
    ),
    promptAsap: t.Optional(
      t.Boolean({
        description: 'The flag that shows whether the customer awaits an order as soon as possible',
      }),
    ),
    serviceType: t.Optional(
      t.UnionEnum(['Delivery', 'Collection', 'DineIn'], {
        description: 'Type of service (collection, delivery or dine-in)',
        default: undefined,
      }),
    ),
    statusReason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: "The reason for the order's status, if known", default: undefined },
      ),
    ),
    transactionReference: t.Optional(
      t.String({ description: 'The payment transaction reference, if known' }),
    ),
  },
  {
    example: {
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
    description: 'An order details',
  },
)

export const RestaurantOrderSummarySchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The ISO-4217 currency code associated with the order price' }),
    ),
    deliveryPrice: t.Optional(
      t.Number({
        format: 'integer',
        description: 'The order delivery price in smallest unit of relevant currency',
      }),
    ),
    friendlyId: t.Optional(t.String({ description: 'The friendly order Id' })),
    id: t.Optional(t.String({ description: 'The Id of the order' })),
    orderPrice: t.Optional(
      t.Number({
        format: 'integer',
        description: 'The order price in smallest unit of relevant currency',
      }),
    ),
    orderStatus: t.Optional(
      t.UnionEnum(['Completed', 'Cancelled'], {
        description: 'Status of completed order',
        default: undefined,
      }),
    ),
    paymentType: t.Optional(
      t.UnionEnum(['Card', 'Cash'], {
        description: 'The payment type (cash or card)',
        default: undefined,
      }),
    ),
    placedDate: t.Optional(t.Date({ description: 'The order placed date' })),
    serviceType: t.Optional(
      t.UnionEnum(['Collection', 'Delivery', 'DineIn'], {
        description: 'Type of service (collection, delivery or dine-in)',
        default: undefined,
      }),
    ),
  },
  { description: 'An order summary' },
)

export const RestaurantOrderHistorySchema = t.Object(
  {
    orders: t.Optional(
      t.Array(RestaurantOrderSummarySchema, { description: 'List of restaurant order summaries' }),
    ),
    paging: t.Optional(
      t.Object(
        {
          cursors: t.Optional(
            t.Object(
              {
                after: t.Optional(
                  t.String({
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
    example: {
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
  },
)

export const RestaurantOrderSummariesSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number of all orders for date range',
      }),
    ),
    currencyCode: t.Optional(
      t.String({ description: 'The ISO-4217 currency code associated with the total values' }),
    ),
    totalCardOrderValue: t.Optional(
      t.Number({ format: 'int32', description: 'Total value of card orders for date range' }),
    ),
    totalCashOrderValue: t.Optional(
      t.Number({ format: 'int32', description: 'Total value of cash orders for date range' }),
    ),
    totalCollectionOrderValue: t.Optional(
      t.Number({ format: 'int32', description: 'Total value of collection orders for date range' }),
    ),
    totalDeliveryOrderValue: t.Optional(
      t.Number({ format: 'int32', description: 'Total value of delivery orders for date range' }),
    ),
    totalDeliveryPriceValue: t.Optional(
      t.Number({ format: 'int32', description: 'Total delivery price value for date range' }),
    ),
    totalDineInOrderValue: t.Optional(
      t.Number({ format: 'int32', description: 'Total value of dine-in orders for date range' }),
    ),
    totalOrderValue: t.Optional(
      t.Number({ format: 'int32', description: 'Total value of all orders for date range' }),
    ),
  },
  {
    example: {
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
    description:
      'An orders summary for date range (all total values in smallest unit of relevant currency)',
  },
)

export const RestaurantPromotedPlacementInfoSchema = t.Object(
  {
    defaultPromoted: t.Optional(t.Boolean({ description: 'Should be promoted by default' })),
    restaurantId: t.Optional(t.String({ description: 'Id of the restaurant' })),
  },
  { example: { defaultPromoted: true, restaurantId: '84335' } },
)

export const RestaurantReviewsSchema = t.Object(
  {
    reviews: t.Optional(
      t.Array(
        t.Object({
          approvedRestaurantComments: t.Optional(
            t.Union([
              t.String({
                description:
                  'Any comments left by the restaurant in response to the review approved by a moderator',
              }),
              t.Null(),
            ]),
          ),
          customerComments: t.Optional(
            t.Union([
              t.String({ description: 'Any comments left by the customer in their review' }),
              t.Null(),
            ]),
          ),
          customerName: t.Optional(
            t.String({ description: 'The (first) name of the customer who left the review' }),
          ),
          friendlyOrderId: t.Optional(
            t.String({ description: 'The friendly order Id the review is associated with' }),
          ),
          id: t.Optional(t.String({ description: 'The Id of the review' })),
          rateDate: t.Optional(
            t.Date({ description: 'The date and time on which the order was made' }),
          ),
          ratingAverage: t.Optional(
            t.Number({ format: 'double', description: 'The average score left by the customer' }),
          ),
          restaurantComments: t.Optional(
            t.Union([
              t.String({
                description: 'Any comments left by the restaurant in response to the review',
              }),
              t.Null(),
            ]),
          ),
        }),
        { description: 'List of restaurant reviews' },
      ),
    ),
  },
  {
    example: {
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
  },
)

export const RestaurantReviewsRatingBreakdownSchema = t.Object({
  badRatingsCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The count of bad (1,2 stars) ratings across all reviews',
    }),
  ),
  goodRatingsCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The count of good (5,6 stars) ratings across all reviews',
    }),
  ),
  neutralRatingsCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The count of neutral (3,4 stars) ratings across all reviews',
    }),
  ),
})

export const RestaurantReviewsSummarySchema = t.Object(
  {
    ratingAverage: t.Optional(
      t.Number({ format: 'double', description: 'The average score of all reviews' }),
    ),
    ratingsBreakdown: t.Optional(
      t.Object(
        {
          delivery: t.Optional(RestaurantReviewsRatingBreakdownSchema),
          overall: t.Optional(RestaurantReviewsRatingBreakdownSchema),
          quality: t.Optional(RestaurantReviewsRatingBreakdownSchema),
          service: t.Optional(RestaurantReviewsRatingBreakdownSchema),
        },
        { description: 'The breakdown of good/neutral/bad reviews for different types of ratings' },
      ),
    ),
    reviewsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The count of all reviews',
      }),
    ),
  },
  {
    example: {
      ratingAverage: 4.7,
      ratingsBreakdown: {
        delivery: { badRatingsCount: 10, goodRatingsCount: 46, neutralRatingsCount: 10 },
        overall: { badRatingsCount: 8, goodRatingsCount: 44, neutralRatingsCount: 14 },
        quality: { badRatingsCount: 10, goodRatingsCount: 44, neutralRatingsCount: 12 },
        service: { badRatingsCount: 15, goodRatingsCount: 45, neutralRatingsCount: 6 },
      },
      reviewsCount: 66,
    },
  },
)

export const RestaurantSearchProductSchema = t.Object(
  {
    fullName: t.Optional(t.String({ description: 'The full name of the product' })),
    price: t.Optional(t.Number({ description: 'The price of the product' })),
    productId: t.Optional(t.String({ description: 'The id of the product' })),
  },
  { example: { fullName: 'Chicken Korma', price: 799, productId: '289347' } },
)

export const RestaurantSearchResponseItemSchema = t.Object(
  {
    isSponsored: t.Optional(
      t.Boolean({
        description:
          'Flag to indicate if the restaurant is sponsored, so has been promoted to the top of the results',
      }),
    ),
    products: t.Optional(
      t.Array(RestaurantSearchProductSchema, {
        uniqueItems: false,
        description:
          'Ordered list of products available from the restaurant which matched the search term',
      }),
    ),
    restaurantId: t.Optional(t.String({ description: 'The id of the restaurant' })),
  },
  {
    example: {
      isSponsored: false,
      products: [
        { fullName: 'Chicken Korma', price: 799, productId: '289347' },
        { fullName: 'Chicken Madras', price: 699, productId: '563454' },
      ],
      restaurantId: '110230',
    },
  },
)

export const RestaurantSearchResponseSchema = t.Object(
  {
    restaurants: t.Optional(
      t.Array(RestaurantSearchResponseItemSchema, {
        uniqueItems: false,
        description: 'Ordered list of restaurants',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const RestaurantSettingsResponseSchema = t.Object(
  {
    isMenuManagementTeaserVisible: t.Optional(
      t.Boolean({
        description:
          'A value indicated whether menu management teaser should be shown on restaurant edit menu page',
      }),
    ),
  },
  {
    example: { isMenuManagementTeaserVisible: false },
    description: 'response containing settings of the restaurant in partner centre',
  },
)

export const RestaurantSmileyRatingsInspectionSchema = t.Object({
  inspectionDate: t.Optional(
    t.Union([
      t.String({
        description:
          'Date of the inspection (dd-mm-yyyy). It can be nullable if no inspection was done in the restaurant.',
      }),
      t.Null(),
    ]),
  ),
  rate: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 4,
        description:
          'Smiley Rating of this inspection (4 - lower, 1 - higher). It can be nullable if no inspection was done in the restaurant.',
      }),
      t.Null(),
    ]),
  ),
})

export const RestaurantSmileyRatingsResponseSchema = t.Object(
  {
    inspections: t.Optional(
      t.Object(
        {
          first: t.Optional(RestaurantSmileyRatingsInspectionSchema),
          fourth: t.Optional(RestaurantSmileyRatingsInspectionSchema),
          second: t.Optional(RestaurantSmileyRatingsInspectionSchema),
          third: t.Optional(RestaurantSmileyRatingsInspectionSchema),
        },
        { description: 'Object with the last four inspections from most recent to older' },
      ),
    ),
    isElite: t.Optional(
      t.Boolean({ description: 'Flag that ensures a restaurant is rated as Elite' }),
    ),
    restaurantSmileyId: t.Optional(t.String({ description: 'Restaurant Smiley Id' })),
    url: t.Optional(
      t.String({
        description: 'URL for complete info of this restaurant at https://www.findsmiley.dk',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const RestaurantUpdateResponseSchema = t.Object(
  {
    optimizelyData: t.Optional(t.Union([OptimizelyDataSchema, t.Null()])),
    ordersData: t.Optional(t.Union([OrdersDataSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const ReverseGeocodingResponseSchema = t.Object(
  {
    geometry: t.Optional(
      t.Object(
        {
          coordinates: t.Optional(
            t.Array(t.Number({ format: 'double' }), {
              minItems: 2,
              maxItems: 2,
              description: 'longitude and latitude',
            }),
          ),
          type: t.Optional(t.String({ description: 'type of primitive' })),
        },
        { description: 'Geometry information for consumers location' },
      ),
    ),
    properties: t.Optional(
      t.Object(
        { address: t.Optional(t.Array(t.String(), { description: 'list of address chunks' })) },
        { description: 'feature metadata' },
      ),
    ),
    type: t.Optional(t.String({ description: 'type of primitive' })),
  },
  {
    example: {
      geometry: { coordinates: [-0.01938, 51.10234], type: 'Point' },
      properties: {
        address: ['Flat 3', 'Greystoke House', '127 High Street', 'Chelmsford', 'Essex', 'CM1 4QQ'],
      },
      type: 'Feature',
    },
    description: 'Best guess address for passed lat-long',
  },
)

export const ReviewCommentSchema = t.Object(
  {
    comment: t.Optional(
      t.Union([t.String({ description: 'Comment left by customer/restaurant' }), t.Null()]),
    ),
    processed: t.Optional(
      t.Boolean({ description: 'Will be false until processed by an agent/automation' }),
    ),
    showText: t.Optional(
      t.Boolean({
        description:
          "Text for the review comment will be hidden until it has been passed as OK. E.g. ensuring it doesn't contains swear words",
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { comment: 'Yum!', processed: true, showText: false },
    description: 'Details for a review comment',
  },
)

export const ReviewScoresSchema = t.Object(
  {
    delivery: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The delivery rating',
      }),
    ),
    quality: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The food quality rating',
      }),
    ),
    service: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The restaurant service rating',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { delivery: 4, quality: 2, service: 3 },
    description: 'The star ratings given by a customer',
  },
)

export const ReviewManagementDataSchema = t.Object(
  {
    customerCity: t.Optional(t.Union([t.String({ description: 'The customers city' }), t.Null()])),
    customerComment: t.Optional(ReviewCommentSchema),
    customerDisplayName: t.Optional(
      t.Union([
        t.String({
          description:
            'Customer name shown on the public site. Forename only to avoid disclosing PII',
        }),
        t.Null(),
      ]),
    ),
    customerEmail: t.Optional(
      t.Union([t.String({ format: 'email', description: 'The customers email' }), t.Null()]),
    ),
    hideFromSite: t.Optional(
      t.Boolean({
        description:
          "This review is suspect (e.g. a restaurant self-reviewing) so don't display it on the public site",
      }),
    ),
    orderDate: t.Optional(t.Date({ description: 'When order was placed' })),
    orderNumber: t.Optional(t.String({ description: 'The user friendly order number' })),
    processed: t.Optional(
      t.Boolean({
        description:
          'Flag used to indicate that this review has passed through the validation process.',
      }),
    ),
    ratings: t.Optional(ReviewScoresSchema),
    restaurantComment: t.Optional(ReviewCommentSchema),
    restaurantId: t.Optional(t.String({ description: 'The restaurant partner Id' })),
    restaurantName: t.Optional(
      t.Union([t.String({ description: 'The display name for the restaurant' }), t.Null()]),
    ),
    reviewDate: t.Optional(t.Date({ description: 'When the review was submitted' })),
    reviewId: t.Optional(
      t.Union([
        t.String({ description: 'Identifier for ratings - will be equivalent to `RatingCode`' }),
        t.Null(),
      ]),
    ),
    tenant: t.Optional(
      t.Union([t.String({ description: 'A valid country code, e.g. "uk"' }), t.Null()]),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
    description: 'A customer review for an order',
  },
)

export const ReviewManagementPagingSchema = t.Object(
  {
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of reviews for the current search',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { total: 77 },
    description: 'Meta data for a set of reviews',
  },
)

export const ReviewManagementPagedListSchema = t.Object(
  {
    paging: t.Optional(ReviewManagementPagingSchema),
    reviews: t.Optional(
      t.Union([
        t.Array(ReviewManagementDataSchema, { description: 'The current page of reviews' }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
    description:
      'Represents a page of reviews plus data about the overall result set. E.g. total number of results for the search.',
  },
)

export const RichMediaImageBatchResponseSchema = t.Object(
  {
    batchStatus: t.UnionEnum(
      ['Queued', 'Running', 'Succeeded', 'PartiallySucceeded', 'Failed', 'Cancelled'],
      { description: 'The status of batch request', default: undefined },
    ),
    images: t.Optional(
      t.Array(
        t.Object({
          failureReason: t.Optional(
            t.String({
              description: 'Can contain additional information about image publishing failure',
            }),
          ),
          imageContext: t.Record(t.String(), t.String(), {
            description:
              'Image context in dictionary format. Can contain additional data that will be published alongside the image.',
          }),
          imageStatus: t.UnionEnum(['Succeeded', 'Failed'], {
            description: 'The status of individual image',
            default: undefined,
          }),
          sourceImageUrl: t.String({
            description:
              'Source image URL. The remote HTTP or HTTPS URL address of an existing image or a private S3 object URL in a whitelisted bucket.',
          }),
          urlTemplate: t.Optional(
            t.String({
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
    example: {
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
  },
)

export const RichMediaImagePublishRequestSchema = t.Object(
  {
    imageType: t.String({
      description:
        'Image type of published images. Must match an image type defined in the metadata for your client.',
    }),
    images: t.Array(
      t.Object({
        imageContext: t.Optional(
          t.Record(t.String(), t.String(), {
            description:
              'Image context in dictionary format. Can contain additional data that will be published alongside the image.',
          }),
        ),
        sourceImageUrl: t.Optional(
          t.String({
            description:
              'Source image URL. The remote HTTP or HTTPS URL address of an existing image or a private S3 object URL in a whitelisted bucket.',
          }),
        ),
      }),
      { minItems: 1, maxItems: 500, description: 'The array of images to publish.' },
    ),
  },
  {
    example: {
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
  },
)

export const SearchByConsumerResponseSchema = t.Object({
  cards: t.Optional(
    t.Array(
      t.Object({
        amount: t.Optional(
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        ),
        pan: t.Optional(t.String()),
      }),
    ),
  ),
})

export const SearchByPanResponseSchema = t.Object({
  amount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  pan: t.Optional(t.String()),
  redemptionHistory: t.Optional(
    t.Array(
      t.Object({
        consumerId: t.Optional(t.String()),
        redeemedOn: t.Optional(t.Date()),
        status: t.Optional(t.UnionEnum(['Redeemed', 'Failed'], { default: undefined })),
        statusDetails: t.Optional(t.String()),
        transactionId: t.Optional(t.String()),
      }),
    ),
  ),
})

export const LocalDateTimeSchema = t.String({
  pattern:
    '^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[01]|0[1-9]|[12][0-9])T(2[0-3]|[01][0-9]):([0-5][0-9]):([0-5][0-9])(\\.[0-9]+)?$',
  description:
    'A local date time object, conforming to `ISO-8601`, but with only a partial time representation and no time offset.',
})

export const SearchRestaurantSchema = t.Object({
  Address: t.Optional(
    t.Object({
      City: t.Optional(t.String()),
      FirstLine: t.Optional(t.String()),
      Latitude: t.Optional(t.Number()),
      Longitude: t.Optional(t.Number()),
      Postcode: t.Optional(t.String()),
    }),
  ),
  Badges: t.Optional(t.Array(t.Object({}))),
  BrandName: t.Optional(t.String()),
  City: t.Optional(t.String()),
  CollectionMenuId: t.Optional(t.Union([t.Number(), t.Null()])),
  CuisineTypes: t.Optional(
    t.Array(t.Object({ Id: t.Optional(t.Number()), IsTopCuisine: t.Optional(t.Boolean()) })),
  ),
  Cuisines: t.Optional(
    t.Array(t.Object({ Name: t.Optional(t.String()), SeoName: t.Optional(t.String()) })),
  ),
  Deals: t.Optional(
    t.Array(
      t.Object({
        Description: t.Optional(t.String()),
        DiscountPercent: t.Optional(t.Number()),
        OfferType: t.Optional(t.String()),
        QualifyingPrice: t.Optional(t.Number()),
      }),
    ),
  ),
  DefaultDisplayRank: t.Optional(t.Number()),
  DeliveryChargeBands: t.Optional(
    t.Array(
      t.Object({
        BasketThresholdPrice: t.Optional(t.Number()),
        DeliveryChargeBelowThreshold: t.Optional(t.Number()),
      }),
    ),
  ),
  DeliveryCost: t.Optional(t.Number()),
  DeliveryEtaMinutes: t.Optional(
    t.Object({
      Approximate: t.Optional(t.Union([t.Number(), t.Null()])),
      RangeLower: t.Optional(t.Number()),
      RangeUpper: t.Optional(t.Number()),
    }),
  ),
  DeliveryMenuId: t.Optional(t.Number()),
  DeliveryOpeningTime: t.Optional(t.Date()),
  DeliveryOpeningTimeLocal: t.Optional(LocalDateTimeSchema),
  DeliveryOpeningTimeUtc: t.Optional(t.Union([t.Date(), t.Null()])),
  DeliveryStartTime: t.Optional(t.Date()),
  DeliveryTime: t.Optional(t.Union([t.Number(), t.Null()])),
  DeliveryTimeMinutes: t.Optional(t.Union([t.Number(), t.Null()])),
  DeliveryWorkingTimeMinutes: t.Optional(t.Number()),
  DeliveryZipcode: t.Optional(t.Union([t.String(), t.Null()])),
  Description: t.Optional(t.String()),
  DriveDistance: t.Optional(t.Number()),
  DriveInfoCalculated: t.Optional(t.Boolean()),
  HygieneRating: t.Optional(t.Union([t.Number(), t.Null()])),
  Id: t.Optional(t.Number()),
  IsBrand: t.Optional(t.Boolean()),
  IsCloseBy: t.Optional(t.Boolean()),
  IsCollection: t.Optional(t.Boolean()),
  IsDelivery: t.Optional(t.Boolean()),
  IsFreeDelivery: t.Optional(t.Boolean()),
  IsHalal: t.Optional(t.Boolean()),
  IsNew: t.Optional(t.Boolean()),
  IsOpenNow: t.Optional(t.Boolean()),
  IsOpenNowForCollection: t.Optional(t.Boolean()),
  IsOpenNowForDelivery: t.Optional(t.Boolean()),
  IsOpenNowForPreorder: t.Optional(t.Boolean()),
  IsPremier: t.Optional(t.Boolean()),
  IsSponsored: t.Optional(t.Boolean()),
  IsTemporarilyOffline: t.Optional(t.Boolean()),
  IsTemporaryBoost: t.Optional(t.Boolean()),
  IsTestRestaurant: t.Optional(t.Boolean()),
  LastUpdated: t.Optional(LocalDateTimeSchema),
  Latitude: t.Optional(t.Number()),
  Logo: t.Optional(t.Array(t.Object({ StandardResolutionURL: t.Optional(t.String()) }))),
  LogoUrl: t.Optional(t.String()),
  Longitude: t.Optional(t.Number()),
  MinimumDeliveryValue: t.Optional(t.Number()),
  Name: t.Optional(t.String()),
  NewnessDate: t.Optional(LocalDateTimeSchema),
  NumberOfRatings: t.Optional(t.Number()),
  OfferPercent: t.Optional(t.Number()),
  Offers: t.Optional(t.Array(t.Object({}))),
  OpeningTime: t.Optional(t.Date()),
  OpeningTimeIso: t.Optional(LocalDateTimeSchema),
  OpeningTimeLocal: t.Optional(LocalDateTimeSchema),
  OpeningTimeUtc: t.Optional(t.Union([t.Date(), t.Null()])),
  OpeningTimes: t.Optional(t.Array(t.Object({}))),
  Postcode: t.Optional(t.String()),
  Rating: t.Optional(
    t.Object({
      Average: t.Optional(t.Number()),
      Count: t.Optional(t.Number()),
      StarRating: t.Optional(t.Number()),
    }),
  ),
  RatingAverage: t.Optional(t.Number()),
  RatingStars: t.Optional(t.Number()),
  ReasonWhyTemporarilyOffline: t.Optional(t.String()),
  Score: t.Optional(t.Number()),
  ScoreMetaData: t.Optional(
    t.Array(t.Object({ Key: t.Optional(t.String()), Value: t.Optional(t.String()) })),
  ),
  SecondDateRank: t.Optional(t.Number()),
  SecondDateRanking: t.Optional(t.Number()),
  SendsOnItsWayNotifications: t.Optional(t.Boolean()),
  ServiceableAreas: t.Optional(t.Array(t.Object({}))),
  ShowSmiley: t.Optional(t.Boolean()),
  SmileyDate: t.Optional(t.Union([t.Object({}), t.Null()])),
  SmileyElite: t.Optional(t.Boolean()),
  SmileyResult: t.Optional(t.Union([t.Object({}), t.Null()])),
  SmileyUrl: t.Optional(t.Union([t.Object({}), t.Null()])),
  SponsoredPosition: t.Optional(t.Number()),
  Tags: t.Optional(t.Array(t.String())),
  UniqueName: t.Optional(t.String()),
  Url: t.Optional(t.String()),
})

export const SearchResponseSchema = t.Object(
  {
    CuisineSets: t.Optional(
      t.Array(
        t.Object({
          Cuisines: t.Optional(
            t.Array(t.Object({ Name: t.Optional(t.String()), SeoName: t.Optional(t.String()) })),
          ),
          Id: t.Optional(t.String()),
          Name: t.Optional(t.String()),
          Type: t.Optional(t.String()),
        }),
      ),
    ),
    Dishes: t.Optional(
      t.Array(
        t.Object({
          Best: t.Optional(
            t.Array(
              t.Object({
                FullName: t.Optional(t.String({ description: 'The full name of the product' })),
                Price: t.Optional(t.Number({ description: 'The price of the product' })),
                ProductId: t.Optional(
                  t.Number({
                    description:
                      'Deprecated field no longer populated, but retained for backwards compatibility with clients',
                  }),
                ),
                StrProductId: t.Optional(t.String({ description: 'The id of the product' })),
              }),
            ),
          ),
          RestaurantId: t.Optional(t.Number()),
          Similar: t.Optional(
            t.Array(
              t.Object({
                FullName: t.Optional(t.String()),
                Price: t.Optional(t.Number()),
                ProductId: t.Optional(t.Number()),
              }),
            ),
          ),
        }),
      ),
    ),
    MetaData: t.Optional(
      t.Object({
        Area: t.Optional(t.String()),
        CanonicalName: t.Optional(t.String()),
        CuisineDetails: t.Optional(
          t.Array(
            t.Object({
              Name: t.Optional(t.String()),
              SeoName: t.Optional(t.String()),
              Total: t.Optional(t.Number()),
            }),
          ),
        ),
        District: t.Optional(t.String()),
        Latitude: t.Optional(t.Number({ description: 'The latitude of the search location' })),
        Longitude: t.Optional(t.Number({ description: 'The longitude of the search location' })),
        Postcode: t.Optional(t.String()),
        ResultCount: t.Optional(t.Number()),
        SearchedTerms: t.Optional(t.Union([t.Object({}), t.Null()])),
        TagDetails: t.Optional(
          t.Array(
            t.Object({
              BackgroundColour: t.Optional(t.String()),
              Colour: t.Optional(t.String()),
              DisplayName: t.Optional(t.String()),
              Key: t.Optional(t.String()),
              Priority: t.Optional(t.Number()),
            }),
          ),
        ),
      }),
    ),
    RestaurantSets: t.Optional(
      t.Array(
        t.Object({
          Id: t.Optional(t.String()),
          Name: t.Optional(t.String()),
          Restaurants: t.Optional(
            t.Array(
              t.Object({
                Id: t.Optional(t.Number()),
                Metadata: t.Optional(
                  t.Array(t.Object({ Key: t.Optional(t.String()), Value: t.Optional(t.String()) })),
                ),
              }),
            ),
          ),
          Type: t.Optional(t.String()),
        }),
      ),
    ),
    Restaurants: t.Optional(t.Array(SearchRestaurantSchema)),
    ShortResultText: t.Optional(t.String()),
    Views: t.Optional(
      t.Array(
        t.Object({
          Components: t.Optional(
            t.Object({
              Id: t.Optional(t.String()),
              TemplateName: t.Optional(t.String()),
              TrackingId: t.Optional(t.String()),
              Type: t.Optional(t.String()),
              ViewData: t.Optional(t.Object({})),
            }),
          ),
          Target: t.Optional(t.String()),
        }),
      ),
    ),
    area: t.Optional(t.String()),
    deliveryFees: t.Optional(
      t.Object(
        {
          restaurants: t.Optional(
            t.Record(t.String(), RestaurantDeliveryFeesSchema, {
              description: 'Dictionary of `restaurantIds` to delivery fees.',
            }),
          ),
        },
        { description: 'Information related to delivery fees.' },
      ),
    ),
    promotedPlacement: t.Optional(
      t.Object(
        {
          filteredSearchPromotedLimit: t.Optional(
            t.Number({ description: 'How many restaurants to promote when search is filtered' }),
          ),
          rankedIds: t.Optional(
            t.Array(t.Number(), {
              description: 'Restaurants that can be promoted, in preferred order',
            }),
          ),
          restaurants: t.Optional(
            t.Record(t.String(), RestaurantPromotedPlacementInfoSchema, {
              description: 'Dictionary of `restaurantIds` to promoted placement info.',
            }),
          ),
        },
        { description: 'Information related to promoted placement restaurants.' },
      ),
    ),
  },
  {
    example: {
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
  },
)

export const SearchWebResponseSchema = t.Object({
  Closed: t.Optional(t.Array(SearchRestaurantSchema)),
  Offline: t.Optional(t.Array(SearchRestaurantSchema)),
  Open: t.Optional(t.Array(SearchRestaurantSchema)),
})

export const SecretsResponseSchema = t.Object(
  {
    secrets: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Record(t.String(), t.String({ description: 'Secret value' }), {
            description: 'Key of a single secret',
          }),
          { description: 'Dictionary of secrets providers available' },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const SendSmsRequestSchema = t.Object(
  { message: t.Optional(t.Union([t.String({ description: 'Message to send' }), t.Null()])) },
  { additionalProperties: false },
)

export const SendSmsResponseSchema = t.Object(
  {
    mobileNumberUsed: t.Optional(
      t.Union([t.String({ description: 'Mobile number to which message were sent' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const ServiceTimesCollectionSchema = t.Array(
  t.Object({
    end: t.Optional(
      t.String({
        pattern: '^([0-1]\\d|2[0-3]):[0-5]\\d$:[0-5]\\d$',
        description:
          "Local end time of the slot in hh:mm:ss format. The end time occurs on the next day if less than or equal to the start time. Times are in the restaurant's time zone which can be obtained by converting `location.geoPosition` value from [the restaurant's details](#operation/GetRestaurantDetails) using a lookup API such as `timezonedb.com`.",
      }),
    ),
    start: t.Optional(
      t.String({
        pattern: '^([0-1]\\d|2[0-3]):[0-5]\\d$:[0-5]\\d$',
        description:
          "Start time of the slot in hh:mm:ss format. Times are in the restaurant's time zone which can be obtained by converting `location.geoPosition` value from [the restaurant's details](#operation/GetRestaurantDetails) using a lookup API such as `timezonedb.com`.",
      }),
    ),
  }),
)

export const ServiceTimesServicesSchema = t.Object({
  collection: t.Optional(ServiceTimesCollectionSchema),
  delivery: t.Optional(ServiceTimesCollectionSchema),
})

export const ServiceTimesDaysSchema = t.Object(
  {
    friday: t.Optional(ServiceTimesServicesSchema),
    monday: t.Optional(ServiceTimesServicesSchema),
    saturday: t.Optional(ServiceTimesServicesSchema),
    sunday: t.Optional(ServiceTimesServicesSchema),
    thursday: t.Optional(ServiceTimesServicesSchema),
    tuesday: t.Optional(ServiceTimesServicesSchema),
    wednesday: t.Optional(ServiceTimesServicesSchema),
  },
  { description: 'The desired times at which a restaurant is in service' },
)

export const ServiceTimesSchema = t.Object(
  { serviceTimes: t.Optional(ServiceTimesDaysSchema) },
  {
    example: {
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
  },
)

export const ServiceTypeSchema = t.UnionEnum([1, 2], { description: '', default: undefined })

export const SetPaymentModeRequestSchema = t.Object(
  {
    paymentMode: t.Optional(
      t.Union([
        t.UnionEnum(['CardOnly', 'CardAndCash'], {
          description: 'New payment mode',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const SetProductsOfflineRequestSchema = t.Object({
  NextAvailableAt: t.Date({
    description:
      'The time when products should be brought back online. This may be delayed by up to 5 minutes. There is no upper time limit.',
  }),
  ProductIds: t.Array(t.String(), { description: 'Product ids to set offline.' }),
  RequestedBy: t.String({ description: 'Consists of information about who requested changes.' }),
})

export const SetProductsOnlineRequestSchema = t.Object({
  ProductIds: t.Array(t.String(), { description: 'Product IDs to set online.' }),
  RequestedBy: t.String({ description: 'Consists of information about who requested changes.' }),
})

export const SetupOrderpadRequestSchema = t.Object(
  {
    phoneNumber: t.Optional(
      t.Union([t.String({ description: 'Callback phone number' }), t.Null()]),
    ),
    postCode: t.Optional(t.Union([t.String({ description: 'Set up postcode' }), t.Null()])),
    setupType: t.Optional(OrderpadSetupTypeSchema),
  },
  { additionalProperties: false },
)

export const SkipMenuEditorGatewayRequestSchema = t.Object(
  {
    query: t.Optional(t.String({ description: 'GraphQL statement' })),
    variables: t.Optional(t.Object({}, { description: 'variables used in query' })),
  },
  { description: 'GraphQL request' },
)

export const SkipMenuEditorGatewayResponseSchema = t.Object(
  {
    data: t.Optional(t.Object({}, { description: 'GraphQL data response' })),
    errors: t.Optional(t.Array(t.Object({}), { description: 'GraphQL errors response' })),
  },
  { description: 'GraphQL response' },
)

export const TakeOfflineRequestSchema = t.Object(
  {
    comment: t.Optional(
      t.Union([t.String({ description: 'Any additional information' }), t.Null()]),
    ),
    tempOfflineType: t.Optional(
      t.Union([
        t.UnionEnum(['TempOffline', 'ClosedToday'], {
          description: 'Identifier of the reason for taking the restaurant offline',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const TakeProductOffTheMenuCommandSchema = t.Object(
  {
    createdBy: t.Optional(
      t.Union([
        t.String({
          description: 'Application which requested operation e.g. Orderpad, RestaurantApp',
        }),
        t.Null(),
      ]),
    ),
    productIds: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'List of product Ids to be taken offline' }),
        t.Null(),
      ]),
    ),
    requestedAt: t.Optional(
      t.Union([t.Date({ description: 'Request date and time in ISO 8601 format' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const Takeaway400ErrorResponseSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'A description of the error.' })),
    errorCode: t.Optional(
      t.String({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      }),
    ),
    validationErrors: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          { errors: t.Optional(t.Array(t.String(), { description: 'Error explanation.' })) },
          { description: 'Field name that contains error.' },
        ),
        { description: 'Validation error messages for each field.' },
      ),
    ),
  },
  { description: 'A HTTP 400 error response' },
)

export const Takeaway4XXErrorResponseSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'A description of the error.' })),
    errorCode: t.Optional(
      t.String({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      }),
    ),
  },
  { description: 'A HTTP 4xx error response' },
)

export const Takeaway500ErrorResponseSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'A description of the error.' })),
    errorCode: t.Optional(
      t.String({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      }),
    ),
  },
  { description: 'A HTTP 500 error response' },
)

export const TokenRequestSchema = t.Object(
  {
    client_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Only required if the client is not authenticating with the same authorisation server.',
        }),
        t.Null(),
      ]),
    ),
    code: t.Optional(
      t.String({ description: 'The authorisation code received from the authorisation server.' }),
    ),
    code_verifier: t.Optional(
      t.Union([
        t.String({
          description:
            'High-entropy cryptographic random string with a minimum length of 43 characters and a maximum length of 128 characters.',
        }),
        t.Null(),
      ]),
    ),
    grant_type: t.Optional(
      t.String({ description: 'OAuth grant type. Value MUST be set to `authorization_code`.' }),
    ),
    redirect_uri: t.Optional(
      t.String({ description: 'URI to form the path for a redirect response.' }),
    ),
  },
  {
    example: {
      client_id: 'example_clientid',
      code: 'D4DE0039-8193-48A1-BA2D-49E6F0C8ADFF',
      code_verifier: 'kPjhpIVnKGBq3YvnjLDBo65pi91YI4ReJoRV1WMryJa',
      grant_type: 'authorization_code',
      redirect_uri: 'example.com',
    },
    description: 'The request object for retrieving an access token.',
  },
)

export const TokenRequestErrorResponseSchema = t.Object(
  {
    error: t.Optional(
      t.String({
        description:
          'Error code. Can be one of: `invalid_request`, `invalid_client`, `invalid_grant`, `unauthorized_client`, `unsupported_grant_type`, `invalid_scope`.',
      }),
    ),
  },
  {
    example: { error: 'invalid_request' },
    description: 'The error response object for token request endpoint.',
  },
)

export const TokenRequestSuccessResponseSchema = t.Object(
  { access_token: t.Optional(t.String({ description: 'The JWT access token.' })) },
  {
    example: {
      access_token:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
    },
    description: 'The success response object for token request endpoint.',
  },
)

export const TwiMLResultSchema = t.Object({
  data: t.ReadonlyOptional(
    t.String({
      description: 'set of special TwiML instructions defined by Twilio that will be executed',
      readOnly: true,
    }),
  ),
})

export const TwilioDebuggingEventRequestSchema = t.Object(
  {
    accountSid: t.Optional(
      t.String({
        example: 'ACxxxxxxxxxxxxxxxxxxxxxxxx',
        description: 'Unique identifier of the account that generated the Debugger event',
      }),
    ),
    level: t.Optional(
      t.String({
        example: 'Error',
        description: 'Severity of the Debugger event. Possible values are Error and Warning',
      }),
    ),
    parentAccountSid: t.Optional(
      t.String({
        example: 'ACxxxxxxxxxxxxxxxxxxxxxxxx',
        description:
          'Unique identifier of the Parent Account. This parameter only exists if the above account is a sub account',
      }),
    ),
    payload: t.Optional(
      t.String({
        example:
          '{resource_sid: CAxxxx, service_sid: SSxxxx, error_code: 13227 ,webhook: null, more_info: {  Msg : No International Permission. , ErrorCode : 13227 , LogLevel : WARN }}',
        description:
          'JSON data specific to the Debugging Event. More details - https://www.twilio.com/docs/usage/troubleshooting/debugging-event-webhooks#payload',
      }),
    ),
    payloadType: t.Optional(
      t.String({ example: 'application/json', description: 'Type of the payload' }),
    ),
    sid: t.Optional(
      t.String({ example: 'NOxxxxx', description: 'Unique identifier of the Debugger event' }),
    ),
    timestamp: t.Optional(
      t.String({
        example: '2020-01-01T23:28:54.000Z',
        description: 'Time of occurrence of the Debugger event',
      }),
    ),
  },
  { description: 'Information about errors and warnings which could occur on Twilio account' },
)

export const TwilioIncomingMessageCallbackRequestSchema = t.Object({
  body: t.Optional(t.String({ description: 'The body of the text message being sent' })),
  from: t.Optional(t.String({ description: 'The number of the sender in E.164 format' })),
})

export const TwilioIncomingVoiceCallbackRequestSchema = t.Object({
  digits: t.Optional(t.String({ description: 'Any digits the caller has entered on their phone' })),
  from: t.Optional(t.String({ description: 'The number of the caller in E.164 format' })),
})

export const TwilioInteractionCallbackRequestSchema = t.Object({
  inboundParticipantSid: t.Optional(
    t.String({ description: 'The SID of the inbound Participant resource' }),
  ),
  inboundResourceSid: t.Optional(t.String({ description: 'The SID of the inbound resource' })),
  inboundResourceStatus: t.Optional(
    t.String({ description: 'The inbound resource status of the Interaction' }),
  ),
  inboundResourceType: t.Optional(t.String({ description: 'The inbound resource type' })),
  inboundResourceUrl: t.Optional(
    t.String({ description: 'The URL of the Twilio inbound resource' }),
  ),
  interactionAccountSid: t.Optional(
    t.String({ description: 'The SID of the Account that created the Interaction resource' }),
  ),
  interactionData: t.Optional(
    t.String({
      description: 'A JSON string that includes the message body of message interactions',
    }),
  ),
  interactionDateCreated: t.Optional(
    t.String({ description: 'The date and time when the resource was created' }),
  ),
  interactionDateUpdated: t.Optional(
    t.String({ description: 'The date and time when the resource was last updated' }),
  ),
  interactionServiceSid: t.Optional(
    t.String({ description: 'The SID of the parent Service resource' }),
  ),
  interactionSessionSid: t.Optional(
    t.String({ description: 'The SID of the parent Session resource' }),
  ),
  interactionSid: t.Optional(
    t.String({ description: 'The unique string to identify the Interaction resource' }),
  ),
  interactionType: t.Optional(t.String({ description: 'The Type of the Interaction' })),
  outboundParticipantSid: t.Optional(
    t.String({ description: 'The SID of the outbound Participant' }),
  ),
  outboundResourceSid: t.Optional(t.String({ description: 'The SID of the outbound resource' })),
  outboundResourceStatus: t.Optional(
    t.String({ description: 'The outbound resource status of the Interaction' }),
  ),
  outboundResourceType: t.Optional(t.String({ description: 'The outbound resource type' })),
  outboundResourceUrl: t.Optional(
    t.String({ description: 'The URL of the Twilio outbound resource' }),
  ),
})

export const TwilioProxyOutOfSessionCallbackRequestSchema = t.Object({
  callSid: t.Optional(
    t.String({ description: 'A unique identifier for the call, generated by Twilio' }),
  ),
  from: t.Optional(
    t.String({ description: 'The number the call or text message is from in E.164 format' }),
  ),
  sessionDateEnded: t.Optional(
    t.Union([
      t.String({ description: 'The date and time in which the proxy session ended' }),
      t.Null(),
    ]),
  ),
  sessionSid: t.Optional(
    t.String({ description: 'A unique identifier for the proxy session, generated by Twilio' }),
  ),
  smsSid: t.Optional(
    t.String({ description: 'A unique identifier for the sms, generated by Twilio' }),
  ),
})

export const UnauthorisedMarketingResponseSchema = t.Intersect(
  [
    MarketingErrorResponseSchema,
    t.Object({}, { additionalProperties: false, description: '401 Unauthorised Returned' }),
  ],
  {
    example: {
      errors: [{ description: 'Unauthorised', errorCode: '401' }],
      faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
      message: 'Unauthorised',
    },
  },
)

export const UpdateModifierSchema = t.Object({
  ModifierId: t.Optional(t.String()),
  Quantity: t.Optional(t.Number({ format: 'integer' })),
})

export const UpdateModifierGroupSchema = t.Object({
  ModifierGroupId: t.Optional(t.String()),
  Modifiers: t.Optional(t.Array(UpdateModifierSchema)),
})

export const UpdateRemovedIngredientSchema = t.Object({ Details: t.Optional(t.String()) })

export const UpdateAddedProductSchema = t.Object({
  Date: t.Optional(t.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  ModifierGroups: t.Optional(t.Union([t.Array(UpdateModifierGroupSchema), t.Null()])),
  ProductId: t.Optional(t.String()),
  Quantity: t.Optional(t.Number({ format: 'integer' })),
  RemovedIngredients: t.Optional(t.Union([t.Array(UpdateRemovedIngredientSchema), t.Null()])),
})

export const UpdateDealGroupSchema = t.Object({
  DealGroupId: t.Optional(t.String()),
  Products: t.Optional(t.Array(UpdateAddedProductSchema)),
})

export const UpdateAddedDealSchema = t.Object({
  Date: t.Optional(t.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  DealGroups: t.Optional(t.Array(UpdateDealGroupSchema)),
  ProductId: t.Optional(t.String()),
  Quantity: t.Optional(t.Number({ format: 'integer' })),
})

export const UpdateRemovedSchema = t.Object({
  BasketProductId: t.Optional(
    t.String({
      description:
        'A unique identifier for a product in the basket. This is needed to support complex products to make sure remove/update is applied to the correct product.',
    }),
  ),
  Date: t.Optional(t.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
})

export const UpdateQuantitySchema = t.Object({
  Change: t.Optional(
    t.Number({ format: 'integer', description: 'Value to apply to existing quantity.' }),
  ),
  Total: t.Optional(
    t.Number({ format: 'integer', description: 'Value that replaces the current quantity.' }),
  ),
})

export const UpdateUpdatedDealSchema = t.Object({
  BasketProductId: t.Optional(t.String()),
  Date: t.Optional(t.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  DealGroups: t.Optional(t.Array(UpdateDealGroupSchema)),
  Quantity: t.Optional(t.Object({})),
})

export const UpdateDealSchema = t.Object({
  Added: t.Optional(t.Union([t.Array(UpdateAddedDealSchema), t.Null()])),
  Removed: t.Optional(t.Union([t.Array(UpdateRemovedSchema), t.Null()])),
  Updated: t.Optional(t.Union([t.Array(UpdateUpdatedDealSchema), t.Null()])),
})

export const UpdateLocationSchema = t.Object({
  GeoLocation: t.Optional(
    t.Union([
      t.Object({
        Date: t.Optional(t.String()),
        Value: t.Optional(
          t.Object({
            Latitude: t.Optional(t.Number({ format: 'decimal' })),
            Longitude: t.Optional(t.Number({ format: 'decimal' })),
          }),
        ),
      }),
      t.Null(),
    ]),
  ),
  ZipCode: t.Optional(
    t.Union([t.Object({ Date: t.Optional(t.String()), Value: t.Optional(t.String()) }), t.Null()]),
  ),
})

export const UpdateMenuItemRequestSchema = t.Object(
  {
    Category: t.Optional(CategoryRequestSchema),
    Description: t.Optional(t.String({ description: 'Description' })),
    HasAllergens: t.Optional(t.Boolean({ description: 'Whether this item has allergens' })),
    Id: t.Optional(t.String({ description: 'Id' })),
    Labels: t.Optional(t.Array(t.String(), { uniqueItems: false, description: 'Labels' })),
    Name: t.Optional(t.String({ description: 'Name' })),
    OptionGroups: t.Optional(
      t.Array(UpdateModifierGroupRequestSchema, {
        uniqueItems: false,
        description: 'Option Groups',
      }),
    ),
    PreferenceGroups: t.Optional(
      t.Array(UpdateModifierGroupRequestSchema, {
        uniqueItems: false,
        description: 'Preference Groups',
      }),
    ),
    ReceiptNumber: t.Optional(t.String({ description: 'The receipt or kitchen number' })),
    Variations: t.Optional(
      t.Array(UpdateMenuItemVariationRequestSchema, {
        uniqueItems: false,
        description: 'Variations',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const UpdateOrderAddressRequestSchema = t.Object(
  {
    address: t.Array(t.String(), {
      description: "An array of strings containing lines of the customer's order address.",
    }),
    city: t.String({
      description: "String value containing the city name of the customer's order address.",
    }),
    email: t.String({ description: "The customer's email address." }),
    geoPosition: t.Union([OrderGeoPositionSchema, t.Null()]),
    name: t.Optional(t.String({ description: "The customer's name." })),
    phoneNumber: t.String({ description: "The customer's phone number." }),
    polygonName: t.String({
      description:
        "String value containing the polygon name of customer's order address (in tenants with no polygon name, will be the same as postcode).",
    }),
    postCode: t.String({
      description: "String value containing the postcode of the customer's order address.",
    }),
    serviceType: t.Optional(
      t.UnionEnum(['delivery', 'collection'], {
        description: 'Service Type associated with the order details.',
        default: undefined,
      }),
    ),
  },
  {
    example: {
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
    description: 'The request object for setting the order address of a basket.',
  },
)

export const UpdateOrderDetailsSchema = t.Object({
  Location: t.Optional(t.Union([UpdateLocationSchema, t.Null()])),
})

export const UpdateOrderTimeRequestSchema = t.Object(
  {
    asap: t.Boolean({
      description: 'True if the user has selected as soon as possible on the order, else false',
    }),
    dateTime: t.String({ description: 'The order time to set for the basket.' }),
    menuId: t.String({
      description: 'The menu id that orderability of a basket is calculated against',
    }),
  },
  {
    example: { asap: true, dateTime: '2020-02-05T16:26:30+0000', menuId: '12345' },
    description: 'The request object for setting the order time for a basket.',
  },
)

export const UpdatePasswordResetFlowResponseSchema = t.Object(
  {
    accessCode: t.Optional(t.String({ description: 'The One Time Access Code (OTAC).' })),
    expiry: t.Optional(
      t.Date({ example: '2021-01-20T19:35:13.643Z', description: 'The expiry of the OTAC.' }),
    ),
  },
  { example: { accessCode: '8It2lEaJjG82nJtxO00Iab0CoF0=', expiry: '2021-01-20T19:35:13.643Z' } },
)

export const UpdateUpdatedProductSchema = t.Object({
  BasketProductId: t.Optional(t.String()),
  Date: t.Optional(t.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  ModifierGroups: t.Optional(t.Union([t.Array(UpdateModifierGroupSchema), t.Null()])),
  Quantity: t.Optional(t.Object({})),
  RemovedIngredients: t.Optional(t.Union([t.Array(UpdateRemovedIngredientSchema), t.Null()])),
})

export const UpdateProductSchema = t.Object({
  Added: t.Optional(t.Union([t.Array(UpdateAddedProductSchema), t.Null()])),
  Removed: t.Optional(t.Union([t.Array(UpdateRemovedSchema), t.Null()])),
  Updated: t.Optional(t.Union([t.Array(UpdateUpdatedProductSchema), t.Null()])),
})

export const UpdateRequestSchema = t.Object(
  {
    BasketId: t.Optional(t.String()),
    Deal: t.Optional(t.Union([UpdateDealSchema, t.Null()])),
    OrderDetails: t.Optional(t.Union([UpdateOrderDetailsSchema, t.Null()])),
    Product: t.Optional(t.Union([UpdateProductSchema, t.Null()])),
    SelectedServiceType: t.Optional(
      t.Union([
        t.Object({ Date: t.Optional(t.String()), Value: t.Optional(t.String()) }),
        t.Null(),
      ]),
    ),
  },
  { description: 'The request object for updating a basket.' },
)

export const UserRoleSchema = t.UnionEnum(['System', 'Operations', 'Restaurant'], {
  description:
    '\n- `System` : Role for an automated process action.\n- `Operations` : Role for an operations user action.\n- `Restaurant` : Role for a restaurant owner/employee user action.',
  default: undefined,
})

export const ValidationErrorSchema = t.Object(
  {
    attemptedValue: t.Optional(
      t.Union([t.String({ description: 'The property value that caused the failure' }), t.Null()]),
    ),
    customState: t.Optional(
      t.Union([t.String({ description: 'Custom state associated with the failure' }), t.Null()]),
    ),
    errorCode: t.Optional(t.String({ description: 'The error code' })),
    errorMessage: t.Optional(t.String({ description: 'The error message' })),
    formattedMessageArguments: t.Optional(
      t.Array(t.String(), { description: 'Custom formatted validator messages with placeholders' }),
    ),
    formattedMessagePlaceHolderValues: t.Optional(
      t.Object({}, { description: 'The values for placeholders in the formatted messages' }),
    ),
    propertyName: t.Optional(
      t.String({ description: 'The name of the property causing the failure' }),
    ),
    resourceName: t.Optional(
      t.Union([
        t.String({ description: 'The resource name used for building the message' }),
        t.Null(),
      ]),
    ),
    severity: t.Optional(
      t.Number({ description: 'Severity of a validation rule. Will always be 0 (Error).' }),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const ValiditySchema = t.Object(
  {
    CuisineIds: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'The cuisine ids the voucher is valid for' }),
        t.Null(),
      ]),
    ),
    EndDate: t.Optional(
      t.Union([t.Date({ description: 'The end date of the voucher' }), t.Null()]),
    ),
    MinimumSpend: t.Optional(
      t.Union([
        t.Number({ format: 'decimal', description: 'The minimum spend to use the voucher' }),
        t.Null(),
      ]),
    ),
    OrderNumberValidity: t.Optional(t.Union([OrderNumberValiditySchema, t.Null()])),
    PaymentOptionTypes: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'The payment options the voucher is restricted to' }),
        t.Null(),
      ]),
    ),
    Platform: t.Optional(
      t.Union([t.String({ description: 'The order platform using the voucher' }), t.Null()]),
    ),
    PostCode: t.Optional(
      t.Union([t.String({ description: 'The post code applicable to the order' }), t.Null()]),
    ),
    RestaurantIds: t.Optional(
      t.Union([t.String({ description: 'A comma separate list of restaurant ids' }), t.Null()]),
    ),
    RestrictedToConsumerStatus: t.Optional(t.Union([ConsumerStatusSchema, t.Null()])),
    ServiceType: t.Optional(t.Union([ServiceTypeSchema, t.Null()])),
    StartDate: t.Optional(
      t.Union([t.Date({ description: 'The start date of the voucher' }), t.Null()]),
    ),
    ValidFromHour: t.Optional(
      t.Union([t.String({ description: 'Whether time the voucher is valid from' }), t.Null()]),
    ),
    ValidOnDays: t.Optional(
      t.Union([
        t.Array(DayOfWeekSchema, { description: 'The days of the week the voucher is valid on' }),
        t.Null(),
      ]),
    ),
    ValidToHour: t.Optional(
      t.Union([t.String({ description: 'Whether time the voucher is valid to' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const VariationReorderModifierSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'A unique identifier for the variation modifier.' })),
    Quantity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'How many of the modifier were previously added to the variation.',
      }),
    ),
  },
  { additionalProperties: false, title: 'VariationReorderModifier' },
)

export const VariationReorderModifierGroupSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'The unique identifier for a modifier group.' })),
    Modifiers: t.Optional(
      t.Array(VariationReorderModifierSchema, {
        description: 'A list of modifiers applied in this modifier group. 20 items maximum.',
      }),
    ),
  },
  { additionalProperties: false, title: 'VariationReorderModifierGroup' },
)

export const VariationReorderVariationSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'The unique identifier for the variation.' })),
    ModifierGroups: t.Optional(
      t.Array(VariationReorderModifierGroupSchema, {
        description:
          'A list of all the modifiers previously applied to the variation. 20 items maximum.',
      }),
    ),
    Quantity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'How many of the variation were previously ordered.',
      }),
    ),
  },
  { additionalProperties: false, title: 'VariationReorderVariation' },
)

export const VariationReorderDealGroupSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'The unique identifier for a deal group.' })),
    Variations: t.Optional(
      t.Array(VariationReorderVariationSchema, {
        description: 'A list of variations in the deal group. 20 items maximum.',
      }),
    ),
  },
  { additionalProperties: false, title: 'VariationReorderDealGroup' },
)

export const VariationReorderDealSchema = t.Object(
  {
    Attributes: t.Optional(
      t.Object(
        {
          DealGroups: t.Optional(
            t.Array(VariationReorderDealGroupSchema, {
              description: 'A list of all the deal groups attached to a deal. 20 items maximum.',
            }),
          ),
          Quantity: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'How many of the deal were previously ordered. When re-adding to basket this is the number that should be added.',
            }),
          ),
          Rank: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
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
    Id: t.Optional(t.String({ description: 'The unique identifier for the deal.' })),
    Type: t.Optional(
      t.String({ description: "The type of the object. This will always be 'deal'." }),
    ),
  },
  { additionalProperties: false, title: 'VariationReorderDeal' },
)

export const VariationReorderRankedVariationSchema = t.Object(
  {
    Attributes: t.Optional(
      t.Object(
        {
          ModifierGroups: t.Optional(
            t.Array(VariationReorderModifierGroupSchema, {
              description:
                'A list of all the modifiers previously applied to the variation. 20 items maximum.',
            }),
          ),
          Quantity: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'How many of the variation were previously ordered. When re-adding to basket, this is the number that should be added.',
            }),
          ),
          Rank: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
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
    Id: t.Optional(t.String({ description: 'The unique identifier for the variation.' })),
    Type: t.Optional(
      t.String({ description: "The type of the object. This will always be 'variation'." }),
    ),
  },
  { additionalProperties: false, title: 'VariationReorderRankedVariation' },
)

export const VoucherStatesSchema = t.UnionEnum([0, 1, 2], { description: '', default: undefined })

export const VoucherLockSchema = t.Object(
  {
    Consumed: t.Optional(
      t.Union([t.Date({ description: 'The UTC date it was consumed' }), t.Null()]),
    ),
    ConsumerStatus: t.Optional(t.Union([ConsumerStatusSchema, t.Null()])),
    CuisinesIds: t.Optional(
      t.Union([t.Array(t.String(), { description: 'The number of orders' }), t.Null()]),
    ),
    CustomerId: t.Optional(
      t.Union([t.String({ description: 'The Customer Id the voucher is locked to' }), t.Null()]),
    ),
    DeliveryFee: t.Optional(t.Number({ format: 'decimal', description: 'The delivery fee' })),
    DiscountApplied: t.Optional(
      t.Number({ format: 'decimal', description: 'The Discount Applied' }),
    ),
    Locked: t.Optional(t.Union([t.Date({ description: 'The UTC date it was locked' }), t.Null()])),
    NumberOfOrders: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The number of orders',
        }),
        t.Null(),
      ]),
    ),
    OrderAmount: t.Optional(t.Number({ format: 'decimal', description: 'The order amount' })),
    OrderId: t.Optional(
      t.Union([t.String({ description: 'The Order Id the voucher is locked to' }), t.Null()]),
    ),
    OrderPlacedDateWithUtcOffset: t.Optional(
      t.Union([t.Date({ description: 'The order placed date' }), t.Null()]),
    ),
    PaymentOptionType: t.Optional(
      t.Union([t.String({ description: 'The payment option' }), t.Null()]),
    ),
    Platform: t.Optional(t.Union([t.String({ description: 'The order platform' }), t.Null()])),
    PostCode: t.Optional(t.Union([t.String({ description: 'The post code' }), t.Null()])),
    RestaurantId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The restaurant id',
      }),
    ),
    ServiceType: t.Optional(t.Union([ServiceTypeSchema, t.Null()])),
    State: t.Optional(VoucherStatesSchema),
    VoucherId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The voucher id',
      }),
    ),
  },
  { additionalProperties: false },
)

export const VoucherSchema = t.Object(
  {
    Code: t.Optional(t.Union([t.String({ description: 'The voucher code' }), t.Null()])),
    CodeType: t.Optional(CodeTypeSchema),
    Created: t.Optional(t.Date({ description: 'The created time (UTC) of the voucher' })),
    CreatedBy: t.Optional(
      t.Union([t.String({ description: 'The creator of the voucher' }), t.Null()]),
    ),
    Id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The voucher id',
      }),
    ),
    Lock: t.Optional(t.Union([VoucherLockSchema, t.Null()])),
    PaymentOptionTypes: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'The payment options the voucher is restricted to' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const VoucherGroupSchema = t.Object(
  {
    Archived: t.Optional(
      t.Boolean({ description: 'Whether the voucher group is flagged as archived' }),
    ),
    Created: t.Optional(t.Date({ description: 'The created time (UTC) of the voucher group' })),
    CreatedBy: t.Optional(
      t.Union([t.String({ description: 'The creator of the voucher group' }), t.Null()]),
    ),
    Discount: t.Optional(t.Union([DiscountSchema, t.Null()])),
    GroupType: t.Optional(GroupTypeSchema),
    Hidden: t.Optional(
      t.Boolean({ description: 'Whether the voucher group is flagged as hidden' }),
    ),
    Id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Id of the voucher group',
      }),
    ),
    Name: t.Optional(
      t.Union([t.String({ description: 'The name of the voucher group' }), t.Null()]),
    ),
    Source: t.Optional(
      t.Union([
        t.String({ description: 'The source system creating the voucher group' }),
        t.Null(),
      ]),
    ),
    StaticCode: t.Optional(
      t.Union([
        t.String({
          description:
            'The static code of the voucher group (will be normalised as part of the creation)',
        }),
        t.Null(),
      ]),
    ),
    Updated: t.Optional(t.Date({ description: 'The updated time (UTC) of the voucher group' })),
    Validity: t.Optional(t.Union([ValiditySchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const WellKnownConfigurationResponseSchema = t.Object(
  {
    authorization_endpoint: t.Optional(
      t.String({ description: 'URL of the authorisation endpoint.' }),
    ),
    issuer: t.Optional(t.String({ description: 'URL used to identify the issuer.' })),
    jwks_uri: t.Optional(
      t.String({
        description:
          'URL of the JSON Web Key Set. This contains the signing keys used to validate signatures.',
      }),
    ),
    response_types_supported: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'List containing the OAuth 2.0 `response_type` values which are supported.',
        }),
        t.Null(),
      ]),
    ),
    scopes_supported: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'List containing the scope values that the server supports.',
        }),
        t.Null(),
      ]),
    ),
    token_endpoint: t.Optional(t.String({ description: 'URL of the token endpoint.' })),
    token_endpoint_auth_methods_supported: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'List containing the Client Authentication methods supported by this Token Endpoint.',
        }),
        t.Null(),
      ]),
    ),
    userinfo_endpoint: t.Optional(t.String({ description: 'URL of the user info endpoint.' })),
  },
  {
    example: {
      authorization_endpoint: 'http://uk-tokenweb.cwa.je-labs.com/applications/tokenweb/authorize',
      issuer: 'http://uk-tokenweb.cwa.je-labs.com',
      jwks_uri: 'http://uk-tokenweb.cwa.je-labs.com/.well-known/jwks.json',
      response_types_supported: ['code'],
      scopes_supported: [''],
      token_endpoint: 'http://uk-tokenweb.cwa.je-labs.com/applications/tokenweb/token',
      token_endpoint_auth_methods_supported: ['client_secret_basic'],
      userinfo_endpoint: 'http://uk-tokenweb.cwa.je-labs.com/userinfo',
    },
    description: 'The success response object for the well-known endpoint.',
  },
)

export const ZoneProfileSchema = t.Object(
  {
    averageAssignableJobLoad: t.Optional(
      t.Number({
        format: 'double',
        example: 0.7,
        description:
          "The burden over the couriers in a delivery zone. The average assignable job load is calculated by the sum of all jobs assigned to the couriers divided by the delivery zone's total assignable courier count.",
      }),
    ),
    bender: t.Optional(
      t.Object(
        { enabled: t.Optional(t.Boolean({ description: 'Bender Enabled/Disabled status' })) },
        { description: 'Bender On/Off object' },
      ),
    ),
    ema: t.Optional(
      t.Number({
        format: 'integer',
        example: 70,
        description:
          'The simple moving average is the usage for a given delivery zone, which is calculated by using the sum of all on-shift utilisation ( percentage of time a courier spends working on orders during their shift ) at the time, divided by the number of time periods gathered from all data points. Differently from simple moving average, exponential moving average also represents the usage however its equation places a greater weight on the most recent data points.',
      }),
    ),
    flexStateType: t.Optional(BenderFlexStateTypeSchema),
    zoneId: t.Optional(
      t.String({
        example: '53c3afb5-fcs5-4941-be6d-2179f812sc8d',
        description: 'Zone profile delivery zone id.',
      }),
    ),
  },
  { description: 'The zone profile object for a given delivery zone.' },
)

export const OrderAddressSchema = t.Object({
  City: t.Optional(t.String()),
  Geolocation: t.Optional(
    t.Object({
      Latitude: t.Optional(t.Number({ format: 'double' })),
      Longitude: t.Optional(t.Number({ format: 'double' })),
    }),
  ),
  Lines: t.Optional(t.Array(t.String())),
  PostalCode: t.Optional(t.String()),
})

export const OrderItem2Schema = t.Recursive((Self) =>
  t.Array(
    t.Object({
      Items: t.Optional(Self),
      Name: t.Optional(t.String()),
      Quantity: t.Optional(t.Number()),
      Reference: t.Optional(t.String()),
      TotalPrice: t.Optional(t.Number({ format: 'money' })),
      UnitPrice: t.Optional(t.Number({ format: 'money' })),
    }),
  ),
)

export const OrderItemRestrictionSchema = t.Object({
  Type: t.Optional(
    t.Literal('Alcohol', {
      description:
        "The type of restricted item contained in the order. The only supported value is 'Alcohol'.",
    }),
  ),
})

export const AcceptanceRequestedSchema = t.Object(
  {
    Currency: t.Optional(t.String()),
    Customer: t.Optional(
      t.Object({
        Id: t.Optional(t.Union([t.Number(), t.Null()])),
        Name: t.Optional(t.String()),
        PreviousRestaurantOrderCount: t.Optional(
          t.Number({
            description: "The customer's previous total number of orders made to this restaurant",
          }),
        ),
        PreviousTotalOrderCount: t.Optional(
          t.Number({
            description: "The customer's previous total number of orders made to all restaurants",
          }),
        ),
      }),
    ),
    CustomerNotes: t.Optional(t.Record(t.String(), t.String())),
    FriendlyOrderReference: t.Optional(t.String()),
    Fulfilment: t.Optional(
      t.Object({
        Address: t.Optional(OrderAddressSchema),
        CustomerDueAsap: t.Optional(t.Boolean()),
        CustomerDueDate: t.Optional(t.Date()),
        Method: t.Optional(t.UnionEnum(['Delivery', 'Collection'], { default: undefined })),
        PhoneMaskingCode: t.Optional(
          t.String({
            description:
              'Code to use when calling customer phone masking number about this order. null if phone masking not enabled',
          }),
        ),
        PhoneNumber: t.Optional(
          t.String({
            description: 'Customer phone number (will be phone masking number if enabled)',
          }),
        ),
        PreparationTime: t.Optional(t.String()),
      }),
    ),
    IsTest: t.Optional(t.Boolean()),
    Items: t.Optional(OrderItem2Schema),
    OrderId: t.Optional(t.String()),
    Payment: t.Optional(
      t.Object({
        Lines: t.Optional(
          t.Array(
            t.Object({
              Paid: t.Optional(t.Boolean()),
              Type: t.Optional(t.String()),
              Value: t.Optional(t.Number({ format: 'money' })),
            }),
          ),
        ),
      }),
    ),
    PlacedDate: t.Optional(t.Date()),
    PriceBreakdown: t.Optional(
      t.Object({
        Discount: t.Optional(t.Union([t.Number({ format: 'money' }), t.Null()])),
        Fees: t.Optional(
          t.Object({
            Delivery: t.Optional(t.Union([t.Number({ format: 'money' }), t.Null()])),
            Other: t.Optional(t.Union([t.Number({ format: 'money' }), t.Null()])),
            ServiceCharge: t.Optional(t.Union([t.Number({ format: 'money' }), t.Null()])),
          }),
        ),
        Items: t.Optional(t.Union([t.Number({ format: 'money' }), t.Null()])),
        Taxes: t.Optional(t.Union([t.Number({ format: 'money' }), t.Null()])),
        Tips: t.Optional(t.Union([t.Number({ format: 'money' }), t.Null()])),
      }),
    ),
    Restaurant: t.Optional(
      t.Object({
        Address: t.Optional(OrderAddressSchema),
        Id: t.Optional(t.String({ description: 'Restaurant Id' })),
        Name: t.Optional(t.String()),
        PhoneNumber: t.Optional(t.String()),
        Reference: t.Optional(t.String()),
        TimeZone: t.Optional(t.String()),
      }),
    ),
    Restrictions: t.Optional(
      t.Array(OrderItemRestrictionSchema, {
        description: 'This is a list of types of restricted items contained in the order.',
      }),
    ),
    TotalPrice: t.Optional(t.Number({ format: 'money' })),
  },
  {
    example: {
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
  },
)

export const Address2Schema = t.Object({
  AddressLines: t.Optional(t.Array(t.String())),
  City: t.Optional(t.String()),
  Postcode: t.Optional(t.String()),
})

export const LocationV2Schema = t.Object(
  { Latitude: t.Number({ format: 'double' }), Longitude: t.Number({ format: 'double' }) },
  { example: { Latitude: 51.51641, Longitude: -0.103198 } },
)

export const AddressV2Schema = t.Object({
  City: t.String(),
  GeoLocation: t.Optional(LocationV2Schema),
  Lines: t.Array(t.String()),
  PostalCode: t.String(),
})

export const ApplicationStateSchema = t.UnionEnum(
  [
    'OpenApplication',
    'ManualInterventionRequired',
    'ReadyForInitialReview',
    'InitialReviewRejected',
    'ReadyForFinalReview',
    'FinalReviewRejected',
    'Approved',
  ],
  { description: 'The application state i.e. Open, Approved etc.', default: undefined },
)

export const ApplicationSubmitResponseSchema = t.Object({
  applicationState: t.Optional(ApplicationStateSchema),
})

export const AssessmentStatusTypesSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  example: 1,
  description: 'Denotes the type of segmentation status that restaurant can have',
  default: undefined,
})

export const AttemptedDeliveryCreatedSchema = t.Object(
  {
    OrderId: t.Optional(t.String({ description: 'The id of the order' })),
    Reason: t.Optional(t.String({ description: 'The reason for creating the attempted delivery' })),
    RestaurantId: t.Optional(t.Number({ description: 'The id of the restaurant' })),
    Tenant: t.Optional(t.String({ description: 'The tenant associated with the order' })),
  },
  {
    example: {
      OrderId: 'wiej234idf09i29jijgf4',
      Reason: 'Customer did not answer the door',
      RestaurantId: 110230,
      Tenant: 'uk',
    },
  },
)

export const AttemptedDeliveryResolvedSchema = t.Object(
  {
    OrderId: t.Optional(
      t.String({
        description: 'The ID of the order for which an attempted delivery query has been resolved',
      }),
    ),
    Resolution: t.Optional(
      t.Object(
        {
          Cancellation: t.Optional(
            t.Object(
              {
                Reason: t.Optional(
                  t.UnionEnum(
                    [
                      'new_address_not_within_area',
                      'unable_to_reprepare',
                      'driver_not_available',
                      'area_unsafe',
                      'customer_doesnt_want_anymore',
                    ],
                    { description: 'The reason for cancelling the order', default: undefined },
                  ),
                ),
              },
              {
                description:
                  'The cancellation properties. Only required if the order has been cancelled, otherwise null',
              },
            ),
          ),
          Redelivery: t.Optional(
            t.Object(
              {
                CustomerTimeZone: t.Optional(
                  t.String({
                    description:
                      'The IANA TZ database name of the time zone the customer that placed the order is in',
                  }),
                ),
                NewDueDate: t.Optional(
                  t.Date({
                    description: 'Updated due date for delivery of the order in ISO 8601 format',
                  }),
                ),
                Status: t.Optional(
                  t.UnionEnum(['driver_at_address', 'repreparing'], {
                    description: 'The current status of the order',
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  'The redelivery properties. Only required if the order is being redelivered, otherwise null',
              },
            ),
          ),
          Type: t.Optional(
            t.UnionEnum(['order_cancelled', 'redeliver_order'], {
              description: 'The type of resolution to the query, either cancellation or redelivery',
              default: undefined,
            }),
          ),
        },
        { description: 'Details of the resolution to the query' },
      ),
    ),
    Tenant: t.Optional(
      t.UnionEnum(['uk', 'dk', 'es', 'ie', 'it', 'no', 'au', 'nz'], {
        description: 'The tenant of the restaurant the order was placed at',
        default: undefined,
      }),
    ),
  },
  {
    example: {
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
  },
)

export const AttemptedDeliveryResponseReceivedSchema = t.Object(
  {
    Notes: t.Optional(t.String()),
    OrderId: t.Optional(t.String()),
    Tenant: t.Optional(t.String()),
    Update: t.Optional(t.String()),
  },
  {
    example: {
      Notes: 'Please press 123 on the door',
      OrderId: 'wiej234idf09i29jijgf4',
      Tenant: 'uk',
      Update: 'Please redeliver',
    },
  },
)

export const AvailabilityResultSchema = t.Object({
  message: t.Optional(
    t.String({
      description:
        'Error description when something went wrong or `unprocessedPartnerProductIds` any',
    }),
  ),
  processedPartnerProductIds: t.Optional(
    t.Array(t.String(), {
      description: 'Array of partner product identifiers that have been successfully processed',
    }),
  ),
  unprocessedPartnerProductIds: t.Optional(
    t.Array(t.String(), {
      description: 'Array of partner product identifiers that have not been processed',
    }),
  ),
})

export const AvailabilityResultErrorSchema = t.Object({
  message: t.Optional(t.String({ description: 'Short error description' })),
})

export const BinaryObjectSchema = t.File()

export const LocationSchema = t.Object(
  {
    Accuracy: t.Optional(
      t.Number({
        format: 'double',
        description: "This should represent the accuracy of driver's location.",
      }),
    ),
    Heading: t.Optional(
      t.Number({
        format: 'double',
        description:
          'This should represent the degree of heading direction, for example, 0 is north, 90 is east.',
      }),
    ),
    Latitude: t.Number({
      format: 'double',
      description: "This should represent the latitude of the driver's location.",
    }),
    Longitude: t.Number({
      format: 'double',
      description: "This should represent the longitude of the driver's location.",
    }),
    Speed: t.Optional(
      t.Number({
        format: 'double',
        description: 'This should represent the travel speed of the driver.',
      }),
    ),
  },
  {
    example: {
      Accuracy: 12.814,
      Heading: 357.10382,
      Latitude: 51.51641,
      Longitude: -0.103198,
      Speed: 8.68,
    },
    description: 'GeoLocation object containing latitude and longitude values.',
  },
)

export const BulkDeliveryDetailsSchema = t.Object({
  EtaAtDeliveryAddress: t.Optional(
    t.Date({
      example: '2020-12-25T16:45:28.7537228+00:00',
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
    }),
  ),
  EtaAtRestaurant: t.Optional(
    t.Date({
      example: '2020-12-25T16:30:28.7537228+00:00',
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
    }),
  ),
  Location: t.Optional(LocationSchema),
  OrderId: t.Optional(t.String({ description: 'Just Eat order identifier' })),
  TimeStampWithUtcOffset: t.Optional(
    t.Date({ description: 'This should represent the bulk delivery updated timestamp.' }),
  ),
})

export const BulkDeliveryDetailsListSchema = t.Array(BulkDeliveryDetailsSchema)

export const CampaignIdSchema = t.Object({
  campaignId: t.Optional(t.String({ description: 'Id of the campaign' })),
})

export const ConnectorderSchema = t.Object({
  BasketInfo: t.Optional(
    t.Object(
      {
        BasketId: t.Optional(
          t.String({
            example: 'ABCb8DzdnUy7G481b0JN5g',
            description: 'Unique Basket Id for the Order.',
          }),
        ),
        DeliveryCharge: t.Optional(
          t.Number({
            format: 'double',
            example: 5,
            description: 'Amount of cost that comes from delivery.',
          }),
        ),
        Discount: t.Optional(
          t.Number({
            format: 'double',
            example: 4.78,
            description: 'The discount amount, used in conjunction with `DiscountType`.',
          }),
        ),
        Discounts: t.Optional(
          t.Array(
            t.Object(
              {
                Discount: t.Optional(
                  t.Number({
                    format: 'int32',
                    example: 10,
                    description: 'The discount amount, used in conjunction with `DiscountType`.',
                  }),
                ),
                DiscountType: t.Optional(
                  t.String({
                    example: 'Percent',
                    description:
                      'The type of discount, e.g. a percentage or the order or fixed amount.',
                  }),
                ),
                Id: t.Optional(
                  t.Number({ format: 'int32', example: 21950, description: 'Basket item id.' }),
                ),
                QualifyingValue: t.Optional(
                  t.Number({
                    format: 'double',
                    example: 4.78,
                    description:
                      'The minimum order amount in order for this discount to be applicable.',
                  }),
                ),
              },
              { description: 'Discount data' },
            ),
            { description: 'Any Discounts applied to the Order.' },
          ),
        ),
        GroupedBasketItems: t.Optional(
          t.Array(
            t.Object(
              {
                BasketItem: t.Optional(
                  t.Object(
                    {
                      CombinedPrice: t.Optional(
                        t.Number({
                          format: 'double',
                          example: 3.58,
                          description: 'Unit Price plus individual Meal Part item cost.',
                        }),
                      ),
                      Discounts: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              Amount: t.Optional(
                                t.Number({
                                  format: 'double',
                                  example: 4.5,
                                  description: 'Amount of the discount applied',
                                }),
                              ),
                              DiscountType: t.Optional(
                                t.String({
                                  example: 'Percent',
                                  description: 'Type of the discount applied',
                                }),
                              ),
                            },
                            { description: 'Discount data' },
                          ),
                          { description: 'Any discounts applied to this specific item.' },
                        ),
                      ),
                      MealParts: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              GroupId: t.Optional(
                                t.Number({
                                  format: 'int32',
                                  example: 1,
                                  description: 'The group Id.',
                                }),
                              ),
                              MealPartId: t.Optional(
                                t.Number({
                                  format: 'int32',
                                  example: 45822750,
                                  description: 'The meal part Id.',
                                }),
                              ),
                              Name: t.Optional(
                                t.String({
                                  example: 'Any Sides?',
                                  description: 'The name of the meal part.',
                                }),
                              ),
                              OptionalAccessories: t.Optional(
                                t.Array(
                                  t.Object(
                                    {
                                      Name: t.Optional(
                                        t.String({
                                          example: 'Add Bacon',
                                          description: 'The name of the accessory.',
                                        }),
                                      ),
                                      OptionalAccessoryId: t.Optional(
                                        t.Number({
                                          format: 'int32',
                                          example: 56168,
                                          description: 'The accessory Id.',
                                        }),
                                      ),
                                      Quantity: t.Optional(
                                        t.Number({
                                          format: 'int32',
                                          example: 1,
                                          description: 'The quantity of the accessory.',
                                        }),
                                      ),
                                      UnitPrice: t.Optional(
                                        t.Number({
                                          format: 'double',
                                          example: 0.5,
                                          description: 'The unit price of the accessory.',
                                        }),
                                      ),
                                    },
                                    { description: 'Optional accessory' },
                                  ),
                                  { description: 'Optional accessories' },
                                ),
                              ),
                              RequiredAccessories: t.Optional(
                                t.Array(
                                  t.Object(
                                    {
                                      GroupId: t.Optional(
                                        t.Number({
                                          format: 'int32',
                                          example: 3,
                                          description: 'The group Id of the accessory.',
                                        }),
                                      ),
                                      Name: t.Optional(
                                        t.String({
                                          example: 'Coca-Cola Original Taste',
                                          description: 'The name of the accessory.',
                                        }),
                                      ),
                                      RequiredAccessoryId: t.Optional(
                                        t.Number({
                                          format: 'int32',
                                          example: 225025,
                                          description: 'The accessory Id.',
                                        }),
                                      ),
                                      UnitPrice: t.Optional(
                                        t.Number({
                                          format: 'double',
                                          example: 0.16,
                                          description: 'The unit price of the accessory.',
                                        }),
                                      ),
                                    },
                                    { description: 'Required accessory' },
                                  ),
                                  { description: 'Required accessories' },
                                ),
                              ),
                              Synonym: t.Optional(
                                t.String({ description: 'The synonym of the meal part.' }),
                              ),
                            },
                            { description: 'Meal part data' },
                          ),
                          { description: 'Represents sub-parts of a meal.' },
                        ),
                      ),
                      MenuCardNumber: t.Optional(
                        t.String({ example: '1', description: 'Menu card number.' }),
                      ),
                      MultiBuyDiscounts: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              Amount: t.Optional(
                                t.Number({
                                  format: 'double',
                                  example: 4.5,
                                  description: 'Amount of the discount applied',
                                }),
                              ),
                              DiscountType: t.Optional(
                                t.String({
                                  example: 'Percent',
                                  description: 'Type of the discount applied',
                                }),
                              ),
                              OrderItemId: t.Optional(
                                t.String({ description: 'Id of the Order item.' }),
                              ),
                              ProductTypeId: t.Optional(
                                t.Number({
                                  format: 'int32',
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
                      Name: t.Optional(
                        t.String({
                          example: 'Mini Fillet Burger',
                          description:
                            'The Item name, e.g. Chicken Tikka Masala or Family Meal Deal 3.',
                        }),
                      ),
                      OptionalAccessories: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              Name: t.Optional(
                                t.String({
                                  example: 'Add Bacon',
                                  description: 'The name of the accessory.',
                                }),
                              ),
                              OptionalAccessoryId: t.Optional(
                                t.Number({
                                  format: 'int32',
                                  example: 56168,
                                  description: 'The accessory Id.',
                                }),
                              ),
                              Quantity: t.Optional(
                                t.Number({
                                  format: 'int32',
                                  example: 1,
                                  description: 'The quantity of the accessory.',
                                }),
                              ),
                              UnitPrice: t.Optional(
                                t.Number({
                                  format: 'double',
                                  example: 0.5,
                                  description: 'The unit price of the accessory.',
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
                      ProductId: t.Optional(
                        t.Number({
                          format: 'int32',
                          example: 45858074,
                          description: 'Id of the Product.',
                        }),
                      ),
                      ProductTypeId: t.Optional(
                        t.Number({
                          format: 'int32',
                          example: 428,
                          description: 'Id of the Product.',
                        }),
                      ),
                      RequiredAccessories: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              GroupId: t.Optional(
                                t.Number({
                                  format: 'int32',
                                  example: 3,
                                  description: 'The group Id of the accessory.',
                                }),
                              ),
                              Name: t.Optional(
                                t.String({
                                  example: 'Large Meal',
                                  description: 'The name of the accessory.',
                                }),
                              ),
                              RequiredAccessoryId: t.Optional(
                                t.Number({
                                  format: 'int32',
                                  example: 225025,
                                  description: 'The accessory Id.',
                                }),
                              ),
                              UnitPrice: t.Optional(
                                t.Number({
                                  format: 'double',
                                  example: 0.1,
                                  description: 'The unit price of the accessory.',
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
                      Synonym: t.Optional(t.String({ description: 'Legacy - ignore.' })),
                      UnitPrice: t.Optional(
                        t.Number({
                          format: 'double',
                          example: 1.79,
                          description: 'The price of the item.',
                        }),
                      ),
                    },
                    { description: 'An item in the Basket.' },
                  ),
                ),
                CombinedPrice: t.Optional(
                  t.Number({
                    format: 'double',
                    example: 3.58,
                    description: 'The total price of the Basket Item (including discounts).',
                  }),
                ),
                MenuCardNumber: t.Optional(
                  t.String({ example: '1', description: 'Menu card number.' }),
                ),
                OrderSubId: t.Optional(
                  t.Number({ format: 'int32', example: 0, description: 'Order `SubId`' }),
                ),
                Quantity: t.Optional(
                  t.Number({
                    format: 'int32',
                    example: 2,
                    description: 'The quantity of Basket Items requested.',
                  }),
                ),
              },
              { description: 'An item in the Basket.' },
            ),
            { description: 'Grouped basket items' },
          ),
        ),
        MenuId: t.Optional(
          t.Number({
            format: 'int32',
            example: 777890,
            description: "Id of the Restaurant's menu.",
          }),
        ),
        MultiBuyDiscount: t.Optional(
          t.Number({ format: 'double', example: 0, description: 'MultiBuy discount.' }),
        ),
        SubTotal: t.Optional(
          t.Number({
            format: 'double',
            example: 47.75,
            description: 'The Basket total cost, excluding any discounts.',
          }),
        ),
        ToSpend: t.Optional(
          t.Number({ format: 'double', example: 0, description: 'Amount to spend.' }),
        ),
        Total: t.Optional(
          t.Number({ format: 'double', example: 47.97, description: 'Total price of the Order.' }),
        ),
      },
      { description: 'Basket data' },
    ),
  ),
  CustomerInfo: t.Optional(
    t.Object(
      {
        Address: t.Optional(
          t.String({
            example: 'Fleet Place House, 2 Fleet Place, London',
            description: 'Customer Address. Note that Address is comma delimited.',
          }),
        ),
        City: t.Optional(
          t.String({
            example: 'London',
            description: 'The name of the city where the Customer is located.',
          }),
        ),
        DisplayPhoneNumber: t.Optional(
          t.String({
            example: '(01) 872 7863',
            description: "The customer's masked phone number.",
          }),
        ),
        Email: t.Optional(
          t.String({
            example: 'contact@just-eat.com',
            description: 'Email address for the Customer.',
          }),
        ),
        Id: t.Optional(t.String({ example: '123456', description: 'The JUST EAT Customer Id.' })),
        Latitude: t.Optional(
          t.Number({
            format: 'double',
            example: 51.50015,
            description: 'Customer address latitude. Will be 0 if not provided.',
          }),
        ),
        LocationAccuracyDescription: t.Optional(
          t.String({ example: 'ROOFTOP', description: 'Location accuracy description' }),
        ),
        LocationAccuracyInMeters: t.Optional(
          t.Number({
            format: 'double',
            example: 0,
            description: 'Accuracy of the location data in meters.',
          }),
        ),
        LocationSource: t.Optional(
          t.String({ example: 'GeodataGeocoder', description: 'Provider of the location data.' }),
        ),
        Longitude: t.Optional(
          t.Number({
            format: 'double',
            example: -0.12624,
            description: 'Customer address longitude. Will be 0 if not provided.',
          }),
        ),
        Name: t.Optional(
          t.String({ example: 'Just Eat', description: 'The name of the Customer.' }),
        ),
        PhoneMaskingCode: t.Optional(
          t.String({
            example: '444333222',
            description:
              'Code to use when calling customer phone masked number (`DisplayPhoneNumber`) about this order. Null if phone masking not enabled',
          }),
        ),
        PhoneNumber: t.Optional(
          t.String({
            example: '018727863',
            description:
              "The customer's unmasked phone number. Please don't expose this to drivers, instead use this number to provide your own phone masking number or use the JustEat masked number `DisplayPhoneNumber` below",
          }),
        ),
        Postcode: t.Optional(
          t.String({
            example: 'EC4M 7RF',
            description: 'The post code where Customer is located.',
          }),
        ),
        PreviousRestuarantOrderCount: t.Optional(
          t.Number({
            format: 'int32',
            description:
              'The number of Orders the Customer has placed at this Restaurant via JUST EAT',
          }),
        ),
        TimeZone: t.Optional(
          t.String({
            example: 'GMT Standard Time',
            description: "Customer timezone, e.g. 'Central European Standard Time'.",
          }),
        ),
      },
      { description: 'Customer data' },
    ),
  ),
  CustomerOrderId: t.Optional(
    t.Number({
      format: 'int32',
      example: 348322088,
      description:
        'This is a deprecated customer-facing ID that we maintain to support existing implementations.',
      deprecated: true,
    }),
  ),
  FriendlyOrderReference: t.Optional(
    t.String({
      example: '348322088',
      description:
        'The customer facing identifier for the order, which should be used in any UI or receipts to identify the order to the customer, driver or restaurant. This identifier is not guaranteed to be globally unique.',
    }),
  ),
  Id: t.Optional(
    t.String({
      example: '348322088',
      description:
        'The unique identifier for an order within the country. You can provide this ID whenever sending requests related to the order. Note that further messages from Just Eat relating to this order may not use this same identifier, use `OrderId` for a more consistent identifier.',
      deprecated: true,
    }),
  ),
  IsAMiniFistPumpOrder: t.Optional(
    t.Boolean({ description: 'Legacy Promotion - Ignore.', deprecated: true }),
  ),
  Order: t.Optional(
    t.Object(
      {
        DueDate: t.Optional(
          t.Date({ description: 'Ignore - use `DueDateWithUtcOffset`.', deprecated: true }),
        ),
        DueDateWithUtcOffset: t.Optional(
          t.Date({
            description:
              'The DateTime when the Customer has been told they will receive the Order.',
          }),
        ),
        InitialDueDate: t.Optional(
          t.Date({ description: 'Ignore - use `IntialDueDateWithUtcOffset`.', deprecated: true }),
        ),
        InitialDueDateWithUtcOffset: t.Optional(
          t.Date({
            description:
              'When the Customer was originally told the order would be delivered (prior to Restaurant adjustment)',
          }),
        ),
        NoteToRestaurant: t.Optional(
          t.String({
            example: 'Contact-free delivery',
            description:
              'Notes from the customer about their order. In addition to notes for the restaurant, this field can also delivery instructions - and should be displayed to the delivery driver.',
          }),
        ),
        PickupNoticePeriod: t.Optional(
          t.String({
            example: '00:10:00',
            description:
              'Desired minimum amount of notice needed before the driver arrives to pickup the order at the restaurant. This is to allow restaurant enough time to prepare the order. If less notice is given the driver may have to wait for the order to be prepared. Field is in the format "hh:mm:ss"',
          }),
        ),
        PlacedDate: t.Optional(
          t.Date({
            description:
              'Date Customer placed the order. Note that JUST EAT accepts pre-orders therefore there may be a significant difference between Placed Date and Due Date This Date/Time is set as UTC without an offset, regardless of Country.',
          }),
        ),
        PromptAsap: t.Optional(
          t.Boolean({ description: 'Did the Customer request the Order to ready ASAP' }),
        ),
        RdsPickupTimeWithUtcOffset: t.Optional(
          t.Date({
            description:
              'When the Delivery Partner needs to be at the Restaurant to pickup the Order.',
          }),
        ),
        ServiceType: t.Optional(
          t.UnionEnum(['Collection', 'Delivery'], {
            description: 'Type of the Order.',
            default: undefined,
          }),
        ),
      },
      { description: 'Order data' },
    ),
  ),
  OrderId: t.Optional(
    t.String({
      example: 'ijdhpy7bdusgtc28bapspa',
      description:
        'Globally unique Identifier for the order. Please use this whenever sending requests related to this order. Just Eat will provide this same identifier on any further messages relating to this order.',
    }),
  ),
  OrderReference: t.Optional(
    t.String({
      example: '39cce3f0-0278-dd25-ae32-e8effe1ce4eb',
      description:
        'This field is used to store external references to the order. This is defined by either Just Eat or the partner that created the order.',
      deprecated: true,
    }),
  ),
  PaymentInfo: t.Optional(
    t.Object(
      {
        CashOnDelivery: t.Optional(
          t.Boolean({ description: 'Is the Customer paying on Delivery.' }),
        ),
        DriverTipValue: t.Optional(
          t.Number({
            format: 'double',
            example: 0,
            description: 'The value of the tip given to the Driver.',
          }),
        ),
        PaidDate: t.Optional(
          t.Date({ description: 'DateTime when the Order was Paid (excludes UTC offset).' }),
        ),
        PaymentLines: t.Optional(
          t.Array(
            t.Object(
              {
                CardFee: t.Optional(
                  t.Number({
                    format: 'double',
                    example: 0.5,
                    description: 'Was there a fee for the payment mechanism.',
                  }),
                ),
                Type: t.Optional(t.Literal('Card', { description: 'How was the order Paid.' })),
                Value: t.Optional(
                  t.Number({
                    format: 'double',
                    example: 22.05,
                    description: 'The value of the payment.',
                  }),
                ),
              },
              { description: 'Payment line data' },
            ),
            { description: 'How the Customer has paid for the Order.' },
          ),
        ),
        Total: t.Optional(
          t.Number({ format: 'double', example: 22.55, description: 'The total order value.' }),
        ),
        TotalComplementary: t.Optional(
          t.Number({
            format: 'double',
            example: 0,
            description: 'Order amount covered by JUST EAT.',
          }),
        ),
      },
      { description: 'Payment data' },
    ),
  ),
  RestaurantInfo: t.Optional(
    t.Object(
      {
        AddressLines: t.Optional(
          t.Array(
            t.String({
              example: 'Fleet Place House 2, Fleet Place, London',
              description: 'Address line',
            }),
            { description: 'Restaurant address.' },
          ),
        ),
        City: t.Optional(
          t.String({
            example: 'London',
            description: 'The name of the city where the Restaurant is located',
          }),
        ),
        DispatchMethod: t.Optional(
          t.String({ example: 'Phone', description: '`DispatchMethod` to use.' }),
        ),
        EmailAddress: t.Optional(
          t.String({
            example: 'contact@testrestaurant.com',
            description: 'Email address for the Restaurant.',
          }),
        ),
        Id: t.Optional(
          t.String({ example: '123456', description: 'Unique ID of the Restaurant.' }),
        ),
        Latitude: t.Optional(
          t.Number({
            format: 'double',
            example: 51.50015,
            description: 'Restaurant address latitude. Will be 0 if not provided.',
          }),
        ),
        Longitude: t.Optional(
          t.Number({
            format: 'double',
            example: -0.12624,
            description: 'Restaurant address longitude. Will be 0 if not provided.',
          }),
        ),
        Name: t.Optional(
          t.String({ example: 'Test Restaurant', description: 'The name of the Restaurant.' }),
        ),
        PhoneNumber: t.Optional(
          t.String({ example: '07123456789', description: 'The Restaurant phone number.' }),
        ),
        PickupNotes: t.Optional(
          t.String({
            example: 'Use the back entrance',
            description: 'Order pickup instructions for the Delivery Partner.',
          }),
        ),
        Postcode: t.Optional(
          t.String({
            example: 'EC4M 7RF',
            description: 'The post code where Restaurant is located',
          }),
        ),
      },
      { description: 'Restaurant data' },
    ),
  ),
  Restrictions: t.Optional(
    t.Array(OrderItemRestrictionSchema, {
      description: 'This is a list of types of restricted items contained in the order.',
    }),
  ),
})

export const ConnectorderListSchema = t.Array(ConnectorderSchema)

export const ConsumerMarketingPreferencev2Schema = t.Object(
  {
    emailAddress: t.Optional(t.String({ description: 'The email address of the consumer' })),
    updates: t.Optional(ConsumerMarketingPreferenceSchema),
  },
  {
    example: {
      emailAddress: 'consumer@just-eat.com',
      updates: [
        { channelName: 'Email', dateUpdated: '2020-07-20T15:07:23.000Z', isSubscribed: true },
      ],
    },
  },
)

export const CreateAttemptedDeliverySchema = t.Object(
  {
    ReasonCode: t.Optional(
      t.UnionEnum(['problem_with_address', 'no_answer'], {
        description: 'The reason the attempted delivery event was created',
        default: undefined,
      }),
    ),
  },
  { example: { ReasonCode: 'problem_with_address' } },
)

export const CreateDeliveryPoolSchema = t.Object(
  {
    name: t.String({
      description: 'The name of the pool, used by operations teams, in reports, etc.',
    }),
    restaurants: t.Optional(
      t.Array(t.Number({ format: 'int32' }), {
        description: 'A list of Just Eat restaurant ids served by the delivery pool.',
      }),
    ),
  },
  { example: { name: 'Toronto - West', restaurants: [123, 456] } },
)

export const CustomerSchema = t.Object({
  Address: t.Optional(Address2Schema),
  CustomerReference: t.Optional(t.String()),
  Email: t.Optional(t.String()),
  Location: t.Optional(LocationSchema),
  Name: t.Optional(t.String()),
  PhoneNumber: t.Optional(t.String()),
})

export const CustomerV2Schema = t.Object({
  Address: AddressV2Schema,
  DisplayPhoneNumber: t.Optional(
    t.String({ description: 'If you implement phone masking provide a masked number here' }),
  ),
  Email: t.Optional(t.String()),
  Name: t.String(),
  PhoneNumber: t.String({ description: "The customer's real phone number" }),
})

export const ScoreTypesSchema = t.UnionEnum([0, 1, 2], {
  example: 2,
  description: 'Represent the type of score data. Value of this field will depend on the category.',
  default: undefined,
})

export const CustomerExperienceScoreDetailSchema = t.Object(
  {
    hasPassed: t.Optional(
      t.Boolean({
        description:
          'Represent if the restaurant has passed the customer experience score criteria',
      }),
    ),
    maximumScore: t.Optional(
      t.Number({
        description:
          'Represent the maximum customer experience score that can be achieved by the restaurant',
      }),
    ),
    requiredScore: t.Optional(
      t.Number({
        description:
          'Represent the customer experience score required to pass the customer experience score criteria',
      }),
    ),
    score: t.Optional(
      t.Number({
        description: 'Represent the customer experience score achieved by the restaurant',
      }),
    ),
    scoreType: t.Optional(ScoreTypesSchema),
  },
  {
    example: { hasPassed: false, maximumScore: 50, requiredScore: 40, score: 12, scoreType: 0 },
    description:
      'Details of how customer experience score has contributed to get the segmentation status',
  },
)

export const DeliveryAbortWithReasonSchema = t.Object(
  {
    deliveryPartnerReasonCode: t.Optional(
      t.String({
        example: 'package_damaged',
        description: 'The original reason code from the delivery partner',
      }),
    ),
    reason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'incorrect_package',
          description: 'The detailed Just Eat delivery partner cancellation reason code',
          default: undefined,
        },
      ),
    ),
  },
  { example: { deliveryPartnerReasonCode: 'courier_issue', reason: 'driver_problem' } },
)

export const DeliveryDetailsSchema = t.Object(
  {
    Location: t.Optional(LocationSchema),
    TimeStampWithUtcOffset: t.Optional(
      t.Date({ description: 'This should represent the delivery detailed updated timestamp.' }),
    ),
  },
  { example: { TimeStampWithUtcOffset: '2018-03-10T14:45:28.7537228+00:00' } },
)

export const VehicleDetailsSchema = t.Object({
  Vehicle: t.Optional(t.String({ example: 'Motorbike' })),
  VehicleRegistration: t.Optional(t.String({ example: 'JU51 SAY' })),
})

export const DeliveryDriverAssignedDetailsSchema = t.Object({
  DriverContactNumber: t.Optional(
    t.String({
      example: '07123456789',
      description: "This should represent the driver's contact number.",
    }),
  ),
  DriverName: t.Optional(
    t.String({ example: 'David', description: "This should represent the driver's name." }),
  ),
  EtaAtDeliveryAddress: t.Optional(
    t.Date({
      example: '2020-12-25T16:45:28.7537228+00:00',
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
    }),
  ),
  EtaAtRestaurant: t.Optional(
    t.Date({
      example: '2020-12-25T15:30:28.7537228+00:00',
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
    }),
  ),
  Location: t.Optional(LocationSchema),
  TimeStampWithUtcOffset: t.Optional(
    t.Date({
      example: '2020-12-25T15:45:28.7537228+00:00',
      description: 'This should represent the driver assigned timestamp.',
    }),
  ),
  VehicleDetails: t.Optional(VehicleDetailsSchema),
})

export const DeliveryDriverDetailsWithEtaSchema = t.Object(
  {
    EtaAtDeliveryAddress: t.Optional(
      t.Date({
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
      }),
    ),
    Location: t.Optional(LocationSchema),
    TimeStampWithUtcOffset: t.Optional(
      t.Date({ description: 'This should represent the Eta calculated timestamp.' }),
    ),
  },
  {
    example: {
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
  },
)

export const DeliveryDriverLocationSchema = t.Object({
  EtaAtDeliveryAddress: t.Optional(
    t.Date({
      example: '2020-12-25T16:45:28.7537228+00:00',
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
    }),
  ),
  EtaAtRestaurant: t.Optional(
    t.Date({
      example: '2020-12-25T16:30:28.7537228+00:00',
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
    }),
  ),
  Location: t.Optional(LocationSchema),
  TimeStampWithUtcOffset: t.Optional(
    t.Date({
      example: '2020-12-25T15:45:28.7537228+00:00',
      description: 'This should represent the location updated timestamp.',
    }),
  ),
})

export const DeliveryDriverUnassignedDetailsSchema = t.Object({
  Comment: t.Optional(
    t.String({
      example: 'Order was not ready',
      description: 'This should represent the comment on the unassignment.',
    }),
  ),
  DriverContactNumber: t.Optional(
    t.String({
      example: '07123456789',
      description: "This should represent the driver's contact number.",
    }),
  ),
  DriverName: t.Optional(
    t.String({
      example: 'David McDriverson',
      description: "This should represent the driver's name.",
    }),
  ),
  EtaAtDeliveryAddress: t.Optional(
    t.Date({
      example: '2020-12-25T16:45:28.7537228+00:00',
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
    }),
  ),
  EtaAtRestaurant: t.Optional(
    t.Date({
      example: '2020-12-25T16:30:28.7537228+00:00',
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
    }),
  ),
  'Location:': t.Optional(LocationSchema),
  Reason: t.Optional(
    t.String({
      example: 'package_not_ready',
      description:
        "This should represent the delivery partner's reason for unassigning themselves from the order.",
    }),
  ),
  TimeStampWithUtcOffset: t.Optional(
    t.Date({
      example: '2020-12-25T15:30:28.7537228+00:00',
      description: 'This should represent the driver unassigned timestamp.',
    }),
  ),
  UnassignedBy: t.Optional(
    t.String({
      example: 'operation',
      description: 'This should represent the actor who triggered unassignment.',
    }),
  ),
})

export const DeliveryEtaMinutesSchema = t.Union([
  t.Object(
    {
      Approximate: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Approximate delivery eta in minutes',
          }),
          t.Null(),
        ]),
      ),
      RangeLower: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Lower bound of delivery eta in minutes',
          }),
          t.Null(),
        ]),
      ),
      RangeUpper: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Upper bound of delivery eta in minutes',
          }),
          t.Null(),
        ]),
      ),
    },
    { example: { Approximate: null, RangeLower: 35, RangeUpper: 50 } },
  ),
  t.Null(),
])

export const DeliveryPoolSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'The name of the pool, used by operations teams, in reports, etc.' }),
    ),
    restaurants: t.Optional(
      t.Array(t.Number({ format: 'int32' }), {
        description: 'A list of Just Eat restaurant ids served by the delivery pool.',
      }),
    ),
  },
  { example: { name: 'Toronto - West', restaurants: [123, 456] } },
)

export const DeliveryPoolHoursSchema = t.Object(
  {
    friday: t.Object({
      closed: t.Optional(t.Boolean({ description: 'true if the pool is closed for the day' })),
      poolTimes: t.Array(
        t.Object({
          endTime: t.String({ description: 'pool end time for Friday (HH:mm)' }),
          startTime: t.String({ description: 'pool start time for Friday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
    monday: t.Object({
      closed: t.Optional(t.Boolean({ description: 'true if the pool is closed for the day' })),
      poolTimes: t.Array(
        t.Object({
          endTime: t.String({ description: 'pool end time for Monday (HH:mm)' }),
          startTime: t.String({ description: 'pool start time for Monday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
    saturday: t.Object({
      closed: t.Optional(t.Boolean({ description: 'true if the pool is closed for the day' })),
      poolTimes: t.Array(
        t.Object({
          endTime: t.String({ description: 'pool end time for Saturday (HH:mm)' }),
          startTime: t.String({ description: 'pool start time for Saturday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
    sunday: t.Object({
      closed: t.Optional(t.Boolean({ description: 'true if the pool is closed for the day' })),
      poolTimes: t.Array(
        t.Object({
          endTime: t.String({ description: 'pool end time for Sunday (HH:mm)' }),
          startTime: t.String({ description: 'pool start time for Sunday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
    thursday: t.Object({
      closed: t.Optional(t.Boolean({ description: 'true if the pool is closed for the day' })),
      poolTimes: t.Array(
        t.Object({
          endTime: t.String({ description: 'pool end time for Thursday (HH:mm)' }),
          startTime: t.String({ description: 'pool start time for Thursday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
    tuesday: t.Object({
      closed: t.Optional(t.Boolean({ description: 'true if the pool is closed for the day' })),
      poolTimes: t.Array(
        t.Object({
          endTime: t.String({ description: 'pool end time for Tuesday (HH:mm)' }),
          startTime: t.String({ description: 'pool start time for Tuesday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
    wednesday: t.Object({
      closed: t.Optional(t.Boolean({ description: 'true if the pool is closed for the day' })),
      poolTimes: t.Array(
        t.Object({
          endTime: t.String({ description: 'pool end time for Wednesday (HH:mm)' }),
          startTime: t.String({ description: 'pool start time for Wednesday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
  },
  {
    example: {
      friday: { closed: false, poolTimes: [{ endTime: '01:00', startTime: '12:00' }] },
      monday: { closed: false, poolTimes: [{ endTime: '21:00', startTime: '09:00' }] },
      saturday: { closed: false, poolTimes: [{ endTime: '23:00', startTime: '11:00' }] },
      sunday: { closed: false, poolTimes: [{ endTime: '19:00', startTime: '13:00' }] },
      thursday: { closed: false, poolTimes: [{ endTime: '03:00', startTime: '12:00' }] },
      tuesday: { closed: true, poolTimes: [{ endTime: '19:00', startTime: '10:00' }] },
      wednesday: { closed: false, poolTimes: [{ endTime: '18:00', startTime: '08:00' }] },
    },
  },
)

export const DeliveryRestaurantslistSchema = t.Object({
  restaurants: t.Optional(
    t.Array(t.Number({ format: 'int32' }), {
      example: [10202, 10203],
      description: 'A list of Just Eat restaurant ids served by the pool.',
    }),
  ),
})

export const DocumentContentTypeSchema = t.UnionEnum(
  ['image/jpeg', 'image/png', 'application/pdf', 'application/msword'],
  {
    description:
      'The content type of this document. Can be used by the client to display the file correctly',
    default: undefined,
  },
)

export const DocumentMetadataSchema = t.Object({
  contentType: t.Optional(DocumentContentTypeSchema),
  dateAdded: t.Optional(
    t.Date({ description: 'When the document is added [YYYY-MM-DDThh:mm:ssZ (UTC)]' }),
  ),
  documentKey: t.Optional(
    t.String({
      example: 'images/signup/menu-1.jpg',
      description:
        'Key of document being added. This is the s3 object key that you have already added',
    }),
  ),
})

export const DocumentTypeSchema = t.UnionEnum(
  ['Menu', 'PhotoId', 'AddressProof', 'FsaCertificate', 'Logo', 'OwnershipInfo', 'Shopfront'],
  { description: 'The type of the document', default: undefined },
)

export const DocumentSchema = t.Object({
  documentMetadata: t.Optional(DocumentMetadataSchema),
  documentType: t.Optional(DocumentTypeSchema),
})

export const DocumentLinkResponseSchema = t.Object(
  {
    documentKey: t.Optional(t.String({ description: 'The name of the document' })),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Headers that will be passed when calling S3',
      }),
    ),
    href: t.Optional(
      t.String({
        description:
          'The signed URL for S3. It includes the random generated file name which is usually a GUID.',
      }),
    ),
    method: t.Optional(
      t.UnionEnum(['GET', 'PUT', 'DELETE'], {
        description: 'The method the client should use when calling S3',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      headers: { 'x-amz-meta-documenttype': 'Menu', 'x-amz-server-side-encryption': 'AES256' },
      href: 'https://s3.eu-west-1.amazonaws.com/uk/restaurants/restaurantId/fileName?X-Amz-Expires=180',
    },
  },
)

export const DocumentRejectionTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The rejection reason of a document', default: undefined },
)

export const DocumentReviewsSchema = t.Object({
  rejectionReasons: t.Optional(
    t.Array(
      t.Object({
        comment: t.Optional(t.String({ description: 'Any other review comments' })),
        type: t.Optional(DocumentRejectionTypeSchema),
      }),
      { minItems: 0, maxItems: 10, description: 'An array of rejection reasons' },
    ),
  ),
})

export const DocumentStateSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The state of a document', default: undefined },
)

export const DocumentStateUpdateSchema = t.Object({
  documentState: t.Optional(DocumentStateSchema),
})

export const DriverLocationSchema = t.Object({
  Location: t.Optional(LocationV2Schema),
  OrderId: t.Optional(t.String()),
  TimeStamp: t.Optional(t.Date()),
})

export const DriverStatusSchema = t.Object({
  DriverContactNumber: t.Optional(t.String()),
  DriverName: t.Optional(t.String()),
  EstimatedDeliveryTime: t.Optional(t.Date()),
  EstimatedPickupTime: t.Optional(t.Date()),
  Event: t.Optional(
    t.UnionEnum(
      ['DriverAssigned', 'DriverAtRestaurant', 'OnItsWay', 'AtDeliveryAddress', 'Delivered'],
      { default: undefined },
    ),
  ),
  OrderId: t.Optional(t.String()),
  TimeStamp: t.Optional(t.Date()),
})

export const EmailaddressSchema = t.Object({
  EmailAddress: t.Optional(t.String({ description: 'An email address for an account.' })),
})

export const EstimatedDeliveryTimeSchema = t.Object({
  DurationInMinutes: t.Optional(t.String()),
  RestaurantReference: t.Optional(t.String()),
})

export const EstimatedTimeSchema = t.Object(
  { bestGuess: t.Optional(t.String({ description: 'Your best estimation (hh:mm:ss)' })) },
  { example: { bestGuess: '00:35:00' } },
)

export const EtaEstimateSchema = t.Object({
  bestGuess: t.Optional(
    t.Date({
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
    }),
  ),
  estimatedAt: t.Optional(
    t.Date({ description: 'This is the time at which you are doing the estimation' }),
  ),
})

export const ExtensibleObjectSchema = t.Object({})

export const Fee2Schema = t.Object({
  Type: t.Optional(t.String()),
  Value: t.Optional(t.Number({ format: 'money' })),
})

export const FulfillmentSchema = t.Object({
  Method: t.Optional(t.String()),
  PickupTime: t.Optional(t.Date()),
  Table: t.Optional(t.String()),
})

export const FulfilmentV2Schema = t.Object(
  {
    DueAsap: t.Optional(t.Boolean({ description: 'If food should be delivered ASAP' })),
    DueDate: t.Date({
      description: 'The time the customer expects the food. Time must be in the future',
    }),
    Method: t.UnionEnum(['Delivery', 'Collection'], { default: undefined }),
  },
  { example: { DueAsap: false, DueDate: '2020-01-01T09:00:00.000Z', Method: 'Delivery' } },
)

export const HygieneSchemeSchema = t.UnionEnum([0, 1, 2], {
  example: 1,
  description: 'Denotes the type of hygiene scheme supported',
  default: undefined,
})

export const HygieneScoreDetailSchema = t.Object(
  {
    hasPassed: t.Optional(
      t.Boolean({
        description: 'Represent if the restaurant has passed the hygiene score criteria',
      }),
    ),
    maximumScore: t.Optional(
      t.Union([
        t.Union([t.Number(), t.String(), t.Object({})], {
          description:
            'Represent the maximum hygiene score that can be achieved. Based in the score type value, type of this field can be string or number of in future anything else',
        }),
        t.Null(),
      ]),
    ),
    requiredScore: t.Optional(
      t.Union([t.Number(), t.String(), t.Object({})], {
        description:
          'Represent the hygiene score required to pass hygiene criteria. Based in the score type value, type of this field can be string or number of in future anything else',
      }),
    ),
    scheme: t.Optional(HygieneSchemeSchema),
    score: t.Optional(
      t.Union([t.Number(), t.String(), t.Object({})], {
        description:
          'Represent the hygiene score achieved by restaurant. Based in the score type value, type of this field can be string or number of in future anything else',
      }),
    ),
    scoreType: t.Optional(ScoreTypesSchema),
  },
  {
    example: {
      hasPassed: true,
      maximumScore: 5,
      requiredScore: 3,
      scheme: 1,
      score: 5,
      scoreType: 0,
    },
    description:
      'Details of hygiene rating experience score has contributed to get the segmentation status',
  },
)

export const InitialRestaurantRequestSchema = t.Object(
  {
    address: t.Object(
      {
        city: t.Optional(
          t.String({ description: 'The name of the city the restaurant is located' }),
        ),
        lines: t.Optional(
          t.Array(t.String(), {
            minItems: 1,
            maxItems: 3,
            description: 'The address lines the restaurant is located',
          }),
        ),
        postalCode: t.Optional(
          t.String({ description: 'The post code the restaurant is located' }),
        ),
      },
      { description: 'The address of the restaurant' },
    ),
    name: t.String({ description: 'The name of the restaurant' }),
    owner: t.Object(
      {
        emailAddress: t.Optional(
          t.String({ description: 'The email address of the restaurant owner' }),
        ),
        familyName: t.Optional(t.String({ description: 'The last name of the restaurant owner' })),
        givenName: t.Optional(t.String({ description: 'The first name of the restaurant owner' })),
        phoneNumber: t.Optional(
          t.String({ description: 'The phone number of the restaurant owner' }),
        ),
      },
      { description: 'The owner of the restaurant' },
    ),
  },
  {
    example: {
      address: {
        city: 'London',
        lines: ['Fleet Place House', 'Fleet Place'],
        postalCode: 'EC4M 7RF',
      },
      name: 'Test Restaurant',
      owner: { emailAddress: 'restaurant@example.com', phoneNumber: '0791231234' },
    },
  },
)

export const Item2Schema = t.Recursive((Self) =>
  t.Object({
    Description: t.Optional(t.String()),
    Items: t.Optional(t.Array(Self)),
    OptionReference: t.Optional(t.String()),
    Quantity: t.Optional(t.Number({ format: 'int32' })),
    Reference: t.Optional(t.String()),
  }),
)

export const ItemV2Schema = t.Recursive((Self) =>
  t.Object({
    Items: t.Optional(t.Array(Self)),
    Name: t.Optional(t.String()),
    Quantity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Reference: t.Optional(t.String()),
    UnitPrice: t.Optional(t.Integer({ format: 'money', maximum: 9007199254740991 })),
  }),
)

export const ItemsV2Schema = t.Object({
  Items: t.Optional(t.Array(ItemV2Schema)),
  Name: t.String(),
  Quantity: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  Reference: t.String({ description: "The item's ID that you hold" }),
  TotalPrice: t.Number({
    format: 'money',
    description: 'Price of this item x quantity and all sub items',
  }),
  UnitPrice: t.Optional(t.Integer({ format: 'money', maximum: 9007199254740991 })),
})

export const LateOrderCompensationOptionsSchema = t.Array(LateOrderCompensationOptionSchema)

export const LateOrderCompensationQuery2Schema = t.Object(
  {
    compensationOptions: t.Optional(LateOrderCompensationOptionsSchema),
    orderId: t.Optional(t.String({ description: 'Just Eat order identifier' })),
    restaurantId: t.Optional(t.String({ description: 'Just Eat restaurant identifier' })),
    tenant: t.Optional(t.String({ description: 'Tenant (Country) of order restaurant.' })),
  },
  {
    example: {
      CompensationOptions: [
        { Amount: 200, IsRecommended: false },
        { Amount: 300, IsRecommended: true },
        { Amount: 400, IsRecommended: false },
      ],
      OrderId: 'wiej234idf09i29jijgf4',
      RestaurantId: '110230',
      Tenant: 'uk',
    },
  },
)

export const LateOrderQuerySchema = t.Object(
  {
    orderId: t.Optional(t.String({ description: 'Just Eat order identifier' })),
    restaurantId: t.Optional(t.String({ description: 'Just Eat restaurant identifier' })),
    tenant: t.Optional(t.String({ description: 'Tenant (Country) of order restaurant.' })),
  },
  { example: { OrderId: 'wiej234idf09i29jijgf4', RestaurantId: '110230', Tenant: 'uk' } },
)

export const LinesV2Schema = t.Object({
  LastCardDigits: t.Optional(t.String()),
  Paid: t.Optional(t.Boolean()),
  ServiceFee: t.Optional(t.Number({ format: 'double' })),
  Type: t.UnionEnum(['Cash', 'Card', 'AccountCredit', 'Voucher'], { default: undefined }),
  Value: t.Optional(t.Number({ format: 'money' })),
})

export const MenuIngestionCompleteSchema = t.Object(
  {
    correlationId: t.Optional(
      t.String({ description: 'The ID of the execution which has been completed' }),
    ),
    fault: t.Optional(
      t.Object(
        {
          errors: t.Optional(
            t.Array(
              t.Object({
                code: t.Optional(t.String({ description: 'An alphanumeric code for the error' })),
                description: t.Optional(
                  t.String({
                    description: 'A description of the error to help you resolve the issue',
                  }),
                ),
              }),
              { description: 'Details of errors which caused the fault' },
            ),
          ),
          id: t.Optional(t.String({ description: 'A unique ID for the fault' })),
        },
        {
          description:
            'Details of the fault which caused the menu ingestion to fail. This is only present if menu ingestion did not complete successfully',
        },
      ),
    ),
    restaurantId: t.Optional(t.String({ description: 'The Just Eat restaurant ID' })),
    result: t.Optional(
      t.UnionEnum(['success', 'fail'], {
        description: 'The result of the menu ingestion process',
        default: undefined,
      }),
    ),
    tenant: t.Optional(
      t.UnionEnum(['au', 'dk', 'es', 'ie', 'it', 'no', 'uk', 'nz'], {
        description: 'Country code for the market the restaurant is in',
        default: undefined,
      }),
    ),
    timestamp: t.Optional(
      t.Date({ description: 'The ISO-8601 datetime at which the menu ingestion completed' }),
    ),
  },
  {
    example: {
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
  },
)

export const ObjectSchema = t.Object({})

export const OnItsWayDetailsSchema = t.Object({
  EstimatedArrivalTime: t.Optional(
    t.Date({
      example: '2020-12-25T16:45:28.7537228+00:00',
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the customer's address. In other words, it should not just contain the delivery time initially requested by Just Eat.",
    }),
  ),
  Location: t.Optional(LocationSchema),
  TimeStampWithUtcOffset: t.Optional(
    t.Date({
      example: '2020-12-25T15:30:28.7537228+00:00',
      description: 'This should represent the driver on its ways timestamp.',
    }),
  ),
})

export const OnItsWayPercentageSchema = t.Object(
  {
    hasPassed: t.Optional(
      t.Boolean({ description: 'Represent if the restaurant has passed the on-its-way threshold' }),
    ),
    requiredScore: t.Optional(
      t.Number({
        description:
          'Represent the on its way percentage required to pass the on-its-way threshold',
      }),
    ),
    score: t.Optional(
      t.Number({ description: 'Represent the on-its-way percentage of restaurant' }),
    ),
    scoreType: t.Optional(ScoreTypesSchema),
  },
  {
    example: { hasPassed: true, requiredScore: 70, score: 84, scoreType: 1 },
    description:
      'Details of how on its way experience score has contributed to get the segmentation status',
  },
)

export const OrderAcceptRequestSchema = t.Object(
  { TimeAcceptedFor: t.Optional(t.Date()) },
  { example: { TimeAcceptedFor: '2018-03-10T14:45:28Z' } },
)

export const OrderAcceptedSchema = t.Object(
  {
    AcceptedFor: t.Optional(t.Date()),
    Event: t.Optional(t.String()),
    OrderId: t.Optional(t.String()),
  },
  { example: { AcceptedFor: '2018-03-10T14:45:28Z', Event: 'OrderAccepted', OrderId: '123456' } },
)

export const OrderCancelRequestSchema = t.Object(
  { Message: t.Optional(t.String({ description: 'Reason why this order is being cancelled.' })) },
  { example: { Message: 'Customer requested the order to be cancelled' } },
)

export const OrderCancelled2Schema = t.Object(
  {
    Event: t.Optional(t.String()),
    OrderId: t.Optional(t.String()),
    Reason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The reason the order was cancelled.', default: undefined },
      ),
    ),
  },
  {
    example: {
      Event: 'OrderCancelled',
      OrderId: 'ijdhpy7bdusgtc28bapspa',
      Reason: 'system_cancelled_other',
    },
  },
)

export const OrderDueDateRequestSchema = t.Object(
  { DueDate: t.Optional(t.Date({ description: 'The updated ETA for the order' })) },
  { example: { DueDate: '2019-12-25T14:45:28Z' } },
)

export const OrderReadyForPreparationSchema = t.Object(
  {
    Currency: t.Optional(t.String()),
    Customer: t.Optional(t.Object({ Id: t.Optional(t.String()), Name: t.Optional(t.String()) })),
    CustomerNotes: t.Optional(t.Record(t.String(), t.String())),
    Fulfilment: t.Optional(
      t.Object({
        Address: t.Optional(
          t.Object({
            City: t.Optional(t.String()),
            Geolocation: t.Optional(LocationSchema),
            Lines: t.Optional(t.Array(t.String())),
            PostalCode: t.Optional(t.String()),
          }),
        ),
        CustomerDueAsap: t.Optional(t.Boolean()),
        CustomerDueDate: t.Optional(t.Date()),
        Method: t.Optional(t.UnionEnum(['Delivery', 'Collection'], { default: undefined })),
        PhoneNumber: t.Optional(t.String()),
        PreparationTime: t.Optional(t.String()),
        PrepareFor: t.Optional(t.Date()),
      }),
    ),
    IsTest: t.Optional(t.Boolean()),
    Items: t.Optional(t.Array(ItemV2Schema)),
    OrderId: t.Optional(t.String()),
    Payment: t.Optional(
      t.Object({
        Lines: t.Optional(
          t.Array(
            t.Object({
              Paid: t.Optional(t.Boolean()),
              Type: t.Optional(
                t.UnionEnum(['card', 'cash', 'credit', 'other'], { default: undefined }),
              ),
              Value: t.Optional(t.Number({ format: 'money' })),
            }),
          ),
        ),
      }),
    ),
    PlacedDate: t.Optional(t.Date()),
    PriceBreakdown: t.Optional(
      t.Object({
        Discount: t.Optional(t.Number({ format: 'money' })),
        Fees: t.Optional(
          t.Object({
            Delivery: t.Optional(t.Number({ format: 'money' })),
            Other: t.Optional(t.Number({ format: 'money' })),
            ServiceCharge: t.Optional(t.Number({ format: 'money' })),
          }),
        ),
        Items: t.Optional(t.Number({ format: 'money' })),
        Taxes: t.Optional(t.Number({ format: 'money' })),
        Tips: t.Optional(t.Number({ format: 'money' })),
      }),
    ),
    Restaurant: t.Optional(
      t.Object({
        Address: t.Optional(
          t.Object({
            City: t.Optional(t.String()),
            Geolocation: t.Optional(LocationSchema),
            Lines: t.Optional(t.Array(t.String())),
            PostalCode: t.Optional(t.String()),
          }),
        ),
        Id: t.Optional(t.String()),
        Name: t.Optional(t.String()),
        PhoneNumber: t.Optional(t.String()),
        Reference: t.Optional(t.String()),
      }),
    ),
    TotalPrice: t.Optional(t.Number({ format: 'money' })),
  },
  {
    example: {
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
  },
)

export const OrderRejectRequestSchema = t.Object(
  { Message: t.Optional(t.String({ description: 'Reason why this order is being rejected.' })) },
  { example: { Message: 'Kitchen overloaded' } },
)

export const OrderRejectedSchema = t.Object(
  {
    Event: t.Optional(t.String()),
    RejectedAt: t.Optional(t.Date()),
    RejectedBy: t.Optional(t.String()),
    RejectedReason: t.Optional(t.String()),
  },
  {
    example: {
      Event: 'OrderRejected',
      RejectedAt: '2018-03-10T14:45:28Z',
      RejectedBy: '123456',
      RejectedReason: 'Kitchen overloaded',
    },
  },
)

export const PaymentSchema = t.Object({
  CardCharges: t.Optional(t.Number({ format: 'money' })),
  CashOnDelivery: t.Optional(t.Boolean()),
  DeliveryCharge: t.Optional(t.Number({ format: 'money' })),
  DriverTipValue: t.Optional(t.Number({ format: 'money' })),
  Fees: t.Optional(t.Array(Fee2Schema)),
  RestaurantTipValue: t.Optional(t.Number({ format: 'money' })),
  Total: t.Optional(t.Number({ format: 'money' })),
})

export const RestaurantDetailsSchema = t.Object({
  Address: t.String(),
  City: t.Optional(t.String()),
  Email: t.String(),
  Id: t.Integer({ maximum: 9007199254740991 }),
  Location: LocationSchema,
  Name: t.String(),
  PhoneNumber: t.Optional(t.String()),
  Postcode: t.Optional(t.String()),
})

export const OrderRequestSchema = t.Object({
  Basket: t.String(),
  Customer: CustomerSchema,
  CustomerNote: t.Optional(t.String()),
  DueDate: t.Date(),
  EventUpdateUri: t.Optional(t.String()),
  FriendlyOrderReference: t.Optional(t.String()),
  Fulfillment: t.Optional(FulfillmentSchema),
  IsRds: t.Optional(t.Boolean()),
  OrderReference: t.String(),
  PartnerName: t.Optional(t.String()),
  PartnerSubscriptionId: t.Integer({ maximum: 9007199254740991 }),
  Payment: PaymentSchema,
  PlacedDate: t.Date(),
  RestaurantDetails: RestaurantDetailsSchema,
  RestaurantReference: t.Optional(t.String()),
  TimeStampAccepted: t.Optional(t.Date()),
})

export const TaxV2Schema = t.Object({
  Percentage: t.Number({ format: 'double' }),
  Type: t.String(),
  Value: t.Number({ format: 'money' }),
})

export const PaymentV2Schema = t.Object(
  {
    Fees: t.Optional(t.Array(Fee2Schema)),
    Lines: t.Array(LinesV2Schema),
    PaidDate: t.Optional(t.Date()),
    Taxes: t.Optional(t.Array(TaxV2Schema)),
    Tips: t.Optional(t.Array(Fee2Schema)),
  },
  {
    example: {
      Fees: [
        { Type: 'card', Value: 0.25 },
        { Type: 'delivery', Value: 3.5 },
      ],
      Lines: [{ LastCardDigits: '1234', Paid: true, ServiceFee: 0, Type: 'Card', Value: 19.95 }],
      Tips: [{ Type: 'driver', Value: 2.5 }],
    },
  },
)

export const RestaurantV2Schema = t.Union([
  t.Object({
    Id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Our restaurant ID' })),
  }),
  t.Object({
    Reference: t.Optional(
      t.String({
        description: 'If we hold a mapping for your restaurant IDs to ours - use your ID here',
      }),
    ),
  }),
])

export const OrderRequestV2Schema = t.Object({
  Customer: CustomerV2Schema,
  CustomerNotes: t.Optional(
    t.Object(
      { NoteForDelivery: t.Optional(t.String()), NoteForRestaurant: t.Optional(t.String()) },
      { example: { NoteForDelivery: 'Red door', NoteForRestaurant: 'Make it spicy' } },
    ),
  ),
  FriendlyOrderReference: t.Optional(t.String()),
  Fulfilment: FulfilmentV2Schema,
  IsTest: t.Optional(t.Boolean()),
  Items: t.Array(ItemsV2Schema),
  OrderReference: t.String(),
  Payment: PaymentV2Schema,
  Restaurant: RestaurantV2Schema,
  TotalPrice: t.Number({ format: 'double' }),
})

export const OrderStatusRequestSchema = t.Object(
  {
    Data: t.Optional(t.Record(t.String(), t.String())),
    Message: t.Optional(t.String()),
    Status: t.UnionEnum(['InKitchen', 'FailedToSendToKitchen', 'Accepted', 'Rejected'], {
      description: 'The requested new state of the order',
      default: undefined,
    }),
    TimeAcceptedFor: t.Optional(t.Date()),
    TimeStamp: t.Date(),
  },
  { example: { Status: 'Accepted', TimeStamp: '2018-03-10T14:45:28Z' } },
)

export const OrderTimeUpdatedSchema = t.Object(
  {
    dayOfWeek: t.Optional(
      t.UnionEnum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], {
        description: 'The day of the week that has been updated.',
        default: undefined,
      }),
    ),
    lowerBoundMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Order time lower bound value, in minutes.',
      }),
    ),
    restaurantId: t.Optional(t.String({ description: 'The Just Eat restaurant ID' })),
    serviceType: t.Optional(
      t.UnionEnum(['Delivery', 'Collection'], {
        description: 'Service type of the order time.',
        default: undefined,
      }),
    ),
    upperBoundMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Order time upper bound value, in minutes.',
      }),
    ),
  },
  {
    example: {
      dayOfWeek: 'Monday',
      lowerBoundMinutes: 35,
      restaurantId: '123456',
      serviceType: 'Delivery',
      upperBoundMinutes: 50,
    },
  },
)

export const OrderScoreDetailSchema = t.Object(
  {
    hasPassed: t.Optional(
      t.Boolean({ description: 'Represent if the restaurant has passed the order score criteria' }),
    ),
    maximumScore: t.Optional(
      t.Number({
        description: 'Represent the maximum order score that can be achieved by the restaurant',
      }),
    ),
    requiredScore: t.Optional(
      t.Number({
        description: 'Represent the order score required to pass the order score criteria',
      }),
    ),
    score: t.Optional(
      t.Number({ description: 'Represent the order score achieved by the restaurant' }),
    ),
    scoreType: t.Optional(ScoreTypesSchema),
  },
  {
    example: { hasPassed: true, maximumScore: 50, requiredScore: 20, score: 48, scoreType: 0 },
    description: 'Details of how order score has contributed to get the segmentation status',
  },
)

export const OrderTimeSchema = t.Object(
  {
    dayOfWeek: t.Optional(
      t.UnionEnum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], {
        description: 'Day of week for order time',
        default: undefined,
      }),
    ),
    lowerBoundMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Order time lower bound value, in minutes.',
      }),
    ),
    serviceType: t.Optional(
      t.UnionEnum(['Delivery', 'Collection'], {
        description: 'Service type of the order time',
        default: undefined,
      }),
    ),
    upperBoundMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Order time upper bound value, in minutes.',
      }),
    ),
  },
  {
    example: {
      dayOfWeek: 'Monday',
      lowerBoundMinutes: 35,
      serviceType: 'Delivery',
      upperBoundMinutes: 50,
    },
    description: 'The object representing order time entry',
  },
)

export const PartnerRestaurantTemporaryOfflineStatusSchema = t.Object(
  {
    Message: t.Optional(t.String()),
    Status: t.Optional(t.UnionEnum(['TempOffline', 'ClosedToday', 'None'], { default: undefined })),
  },
  { example: { Message: 'Too busy', Status: 'TempOffline' } },
)

export const PasswordSchema = t.Object({
  Password: t.Optional(t.String({ description: 'A password for a consumers account.' })),
})

export const PatchDeliveryPoolSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'The name of the pool, used by operations teams, in reports, etc.' }),
    ),
    restaurants: t.Optional(
      t.Array(t.Number({ format: 'int32' }), {
        description: 'A list of Just Eat restaurant ids served by the delivery pool.',
      }),
    ),
  },
  { example: { name: 'Toronto - North' } },
)

export const ProductIdListSchema = t.Array(
  t.String({ description: 'Array of partner product identifiers' }),
)

export const ReadyForPickupSchema = t.Object({
  Event: t.Optional(t.Literal('Ready for pickup')),
  Timestamp: t.Optional(t.Date()),
})

export const ResolveAttemptedDeliveryCancelSchema = t.Object(
  {
    ReasonCode: t.Optional(
      t.UnionEnum(
        [
          'new_address_not_within_area',
          'unable_to_reprepare',
          'driver_not_available',
          'area_unsafe',
          'customer_doesnt_want_anymore',
        ],
        { description: 'The reason the order has been cancelled', default: undefined },
      ),
    ),
  },
  { example: { ReasonCode: 'new_address_not_within_area' } },
)

export const ResolveAttemptedDeliveryRedeliverSchema = t.Object(
  {
    NewDueDate: t.Optional(t.Date({ description: 'Updated due date for delivery of the order' })),
    Status: t.Optional(
      t.UnionEnum(['driver_at_address', 'repreparing'], {
        description: 'The current status of the order',
        default: undefined,
      }),
    ),
  },
  { example: { NewDueDate: '2018-03-10T14:45:28Z', Status: 'driver_at_address' } },
)

export const RestaurantSchema = t.Object(
  {
    address: t.Optional(
      t.Object(
        {
          city: t.Optional(
            t.String({ description: 'The name of the city the restaurant is located' }),
          ),
          lines: t.Optional(
            t.Array(t.String(), {
              minItems: 1,
              maxItems: 3,
              description: 'The address lines the restaurant is located',
            }),
          ),
          postalCode: t.Optional(
            t.String({ description: 'The post code the restaurant is located' }),
          ),
        },
        { description: 'The address of the restaurant' },
      ),
    ),
    applicationMetadata: t.Optional(
      t.Union([
        t.Object(
          {
            applicationType: t.Optional(
              t.Union([
                t.UnionEnum(['Unknown', 'Standard', 'NonStandard'], {
                  description: 'The type of sign up application i.e. Standard, Non-Standard.',
                  default: undefined,
                }),
                t.Null(),
              ]),
            ),
            occupancyType: t.Optional(
              t.Union([
                t.UnionEnum(
                  [
                    'Unknown',
                    'Single',
                    'MultipleBusinessSingleOwnership',
                    'MultipleBusinessMultipleOwnership',
                    'Other',
                  ],
                  {
                    description:
                      'The nature of occupancy that restaurant is using e.g Single, Multiple businesses under one ownership, Multiple businesses under multiple ownership etc...',
                    default: undefined,
                  },
                ),
                t.Null(),
              ]),
            ),
            premiseType: t.Optional(
              t.Union([
                t.UnionEnum(
                  [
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
                  ],
                  {
                    description:
                      'The type of premises that restaurant is using e.g Pub, Hotel, Stall etc...',
                    default: undefined,
                  },
                ),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Extra information about the restaurant, like the premises and ownership status',
          },
        ),
        t.Null(),
      ]),
    ),
    applicationState: t.Optional(ApplicationStateSchema),
    bankDetails: t.Optional(
      t.Object(
        {
          accountHolderName: t.Optional(t.String({ description: 'The name on the bank account' })),
          bankAccountNumber: t.Optional(t.String({ description: 'The bank account number' })),
          bankName: t.Optional(t.String({ description: 'The name of the bank' })),
          bankSortCode: t.Optional(t.String({ description: 'The sort code' })),
        },
        { description: 'Account holder information for the restaurant' },
      ),
    ),
    createdDate: t.Optional(
      t.Date({ description: 'When the restaurant was created [YYYY-MM-DDThh:mm:ssZ (UTC)]' }),
    ),
    fulfilment: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.UnionEnum(['DeliveryAndCollection', 'CollectionOnly', 'JustEatDelivery'], {
              description: 'The delivery type of the restaurant',
              default: undefined,
            }),
          ),
        },
        { description: 'The delivery type of the restaurant' },
      ),
    ),
    hygiene: t.Optional(
      t.Object(
        { rating: t.Optional(t.String({ description: 'The rating score' })) },
        { description: 'The food hygiene rating for the restaurant' },
      ),
    ),
    lastUpdatedDate: t.Optional(
      t.Date({ description: 'When the restaurant was last updated [YYYY-MM-DDThh:mm:ssZ (UTC)]' }),
    ),
    menu: t.Optional(
      t.Object(
        {
          requestedCuisines: t.Optional(
            t.Array(t.String(), {
              minItems: 1,
              maxItems: 2,
              description: 'The restaurant cuisines',
            }),
          ),
        },
        { description: 'The restaurant menu' },
      ),
    ),
    name: t.Optional(t.String({ description: 'The name of the restaurant' })),
    owner: t.Optional(
      t.Object(
        {
          emailAddress: t.Optional(
            t.String({ description: 'The email address of the restaurant owner' }),
          ),
          familyName: t.Optional(
            t.String({ description: 'The last name of the restaurant owner' }),
          ),
          givenName: t.Optional(
            t.String({ description: 'The first name of the restaurant owner' }),
          ),
          phoneNumber: t.Optional(
            t.String({ description: 'The phone number of the restaurant owner' }),
          ),
        },
        { description: 'The restaurant owner' },
      ),
    ),
  },
  {
    example: {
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
  },
)

export const RestaurantDetailsUpdatedSchema = t.Object({
  event: t.Optional(t.Literal('RestaurantUpdated')),
  restaurants: t.Optional(
    t.Array(
      t.Object({
        city: t.Optional(t.String()),
        firstLine: t.Optional(t.String()),
        id: t.Optional(t.Number({ format: 'integer', description: 'The JUST EAT restaurant id' })),
        latitude: t.Optional(t.Number({ format: 'float' })),
        longitude: t.Optional(t.Number({ format: 'float' })),
        name: t.Optional(t.String()),
        postcode: t.Optional(t.String()),
      }),
    ),
  ),
  tenant: t.Optional(t.String({ description: 'The country the restaurant(s) exists in' })),
})

export const RestaurantHoursChangedSchema = t.Object({
  Event: t.Optional(t.Literal('OpenHoursForRestaurantChanged')),
  OpenHours: t.Optional(
    t.Array(
      t.Object({
        CloseTime: t.Optional(
          t.String({
            description:
              'The close time (HH:mm) (Wide clock, i.e. if before start it is following day)',
          }),
        ),
        Closed: t.Optional(t.Boolean({ description: 'The restaurant is closed for the day' })),
        DayOfWeek: t.Optional(
          t.UnionEnum(
            ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            { description: 'The day of the week the times are for.', default: undefined },
          ),
        ),
        OpenTime: t.Optional(t.String({ description: 'The open time (HH:mm)' })),
      }),
    ),
  ),
  RestaurantReference: t.Optional(t.String({ description: 'The JUST EAT Restaurant Id' })),
  Tenant: t.Optional(t.String({ description: 'The country the restaurant exists in' })),
})

export const RestaurantInformationUpdatedSchema = t.Object({
  RestaurantInformationUpdated: t.Optional(
    t.Object({
      RestaurantId: t.Optional(t.String({ description: 'The JUST EAT Restaurant Id' })),
      RestaurantInfo: t.Optional(
        t.Object({
          address: t.Optional(
            t.Object({
              city: t.Optional(t.String()),
              firstLine: t.Optional(t.String()),
              location: t.Optional(
                t.Object({
                  lat: t.Optional(t.Number({ format: 'double' })),
                  lng: t.Optional(t.Number({ format: 'double' })),
                }),
              ),
              postcode: t.Optional(t.String()),
            }),
          ),
          allergenPhoneNumber: t.Optional(t.String()),
          allergenUrl: t.Optional(t.String()),
          alternativeOwnerName: t.Optional(t.String()),
          alternativeOwnerNumber: t.Optional(t.String()),
          brandName: t.Optional(t.String()),
          companyNo: t.Optional(t.String()),
          email: t.Optional(t.String()),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          legalName: t.Optional(t.String()),
          logoUrl: t.Optional(t.String()),
          mobileNumber: t.Optional(t.String()),
          name: t.Optional(t.String()),
          openingClosingTimes: t.Optional(
            t.Object({
              fridayClosed: t.Optional(t.Boolean()),
              fridayClosingTimeOfDay: t.Optional(t.String()),
              fridayOpeningTimeOfDay: t.Optional(t.String()),
              mondayClosed: t.Optional(t.Boolean()),
              mondayClosingTimeOfDay: t.Optional(t.String()),
              mondayOpeningTimeOfDay: t.Optional(t.String()),
              saturdayClosed: t.Optional(t.Boolean()),
              saturdayClosingTimeOfDay: t.Optional(t.String()),
              saturdayOpeningTimeOfDay: t.Optional(t.String()),
              sundayClosed: t.Optional(t.Boolean()),
              sundayClosingTimeOfDay: t.Optional(t.String()),
              sundayOpeningTimeOfDay: t.Optional(t.String()),
              thursdayClosed: t.Optional(t.Boolean()),
              thursdayClosingTimeOfDay: t.Optional(t.String()),
              thursdayOpeningTimeOfDay: t.Optional(t.String()),
              tuesdayClosed: t.Optional(t.Boolean()),
              tuesdayClosingTimeOfDay: t.Optional(t.String()),
              tuesdayOpeningTimeOfDay: t.Optional(t.String()),
              wednesdayClosed: t.Optional(t.Boolean()),
              wednesdayClosingTimeOfDay: t.Optional(t.String()),
              wednesdayOpeningTimeOfDay: t.Optional(t.String()),
            }),
          ),
          ownerName: t.Optional(t.String()),
          phoneNumber: t.Optional(t.String()),
          seoName: t.Optional(t.String()),
          signupReference: t.Optional(t.String()),
        }),
      ),
      Tenant: t.Optional(t.String({ description: 'The country the restaurant exists in' })),
    }),
  ),
  event: t.Optional(t.Literal('RestaurantInformationUpdated')),
})

export const RestaurantOfflineStatus2Schema = t.Object({
  Event: t.Optional(t.Literal('RestaurantOfflineStatus')),
  RestaurantOfflineStatus: t.Optional(RestaurantOfflineStatusSchema),
  RestaurantReference: t.Optional(t.String({ description: 'The JUST EAT Restaurant Id' })),
})

export const RestaurantStatusSchema = t.Object({
  Event: t.Optional(t.Literal('RestaurantStatusChange')),
  Message: t.Optional(
    t.String({
      description:
        'This field should not be used but has been left in the callback for backwards compatibility purposes',
      deprecated: true,
    }),
  ),
  RestaurantReference: t.Optional(t.String({ description: 'The JUST EAT Restaurant Id' })),
  Status: t.Optional(t.UnionEnum(['online', 'offline'], { default: undefined })),
})

export const RestaurantEmailAddressSchema = t.Object({
  emailAddress: t.Optional(
    t.String({
      description: 'The email address of the restaurant that the login link will be sent to',
    }),
  ),
})

export const SearchAddressSchema = t.Object(
  {
    City: t.Optional(t.String({ description: 'City the restaurant is in' })),
    FirstLine: t.Optional(t.String({ description: "First line of the restaurant's address" })),
    Latitude: t.Optional(t.Number({ format: 'double', description: 'Latitude of the restaurant' })),
    Longitude: t.Optional(
      t.Number({ format: 'double', description: 'Longitude of the restaurant' }),
    ),
    Postcode: t.Optional(t.String({ description: 'Postcode of the restaurant' })),
  },
  { description: 'The address of the restaurant' },
)

export const SearchRestaurant2Schema = t.Object({
  Address: t.Optional(SearchAddressSchema),
  DeliveryEtaMinutes: t.Optional(DeliveryEtaMinutesSchema),
  DriveDistance: t.Optional(
    t.Number({
      format: 'double',
      description: 'The distance to drive from restaurant to delivery location in miles',
    }),
  ),
  DriveInfoCalculated: t.Optional(
    t.Boolean({ description: 'Flag indicating that the driving information has been calculated' }),
  ),
  Id: t.Optional(t.Number({ format: 'double', description: 'The id of the restaurant' })),
  IsOpenNowForDelivery: t.Optional(
    t.Boolean({ description: 'Indicates the restaurant is now open for delivery' }),
  ),
  Name: t.Optional(t.String({ description: 'The name of the restaurant' })),
  UniqueName: t.Optional(
    t.String({ description: 'The unique name of the restaurant on Just Eat' }),
  ),
  Url: t.Optional(t.String({ description: "The URL of the restaurant's menu page" })),
})

export const SearchRestaurantsSchema = t.Object({
  Restaurants: t.Optional(
    t.Array(SearchRestaurant2Schema, {
      description: 'A list of restaurants matching the search criteria',
    }),
  ),
})

export const SegmentationHistorySchema = t.Object(
  {
    dateAssessed: t.Optional(
      t.Date({ description: 'Date and time when the segmentation assessment was made' }),
    ),
    hasLocalLegendCriteriaBeenMet: t.Optional(
      t.Boolean({
        description:
          'Represents if the restaurant achieved local legend status at that point or not',
      }),
    ),
    status: t.Optional(AssessmentStatusTypesSchema),
  },
  {
    example: {
      dateAssessed: '2019-12-31T00:00:00Z',
      hasLocalLegendCriteriaBeenMet: true,
      status: 1,
    },
    description:
      'Represents list of last four segmentation statuses, sorted reverse chronologically by assessment date.',
  },
)

export const SegmentationHistoryListSchema = t.Array(SegmentationHistorySchema, {
  description:
    'Represents list of last four segmentation statuses, sorted reverse chronologically by assessment date.',
})

export const SegmentationStatusDetailSchema = t.Object(
  {
    customerExperienceScore: t.Optional(CustomerExperienceScoreDetailSchema),
    hygiene: t.Optional(HygieneScoreDetailSchema),
    onItsWayPercentage: t.Optional(OnItsWayPercentageSchema),
    orderScore: t.Optional(OrderScoreDetailSchema),
  },
  { description: 'Represent the details of segmentation status sub-scores' },
)

export const SegmentationStatusSchema = t.Object({
  details: t.Optional(SegmentationStatusDetailSchema),
  id: t.Optional(t.Number({ format: 'integer', description: 'The JUST EAT restaurant id' })),
  lastUpdated: t.Optional(t.Date({ description: 'Timestamp of last status change' })),
  status: t.Optional(AssessmentStatusTypesSchema),
})

export const SendToPosFailedSchema = t.Object({ OrderId: t.Optional(t.String()) })

export const SupportRequest2Schema = t.Object({
  body: t.Optional(t.String({ description: 'Detail of the request' })),
  orderid: t.Optional(t.String({ description: 'The id of the order this request relates to' })),
  subject: t.Optional(t.String({ description: 'What is this request about?' })),
})

export const TenantsSchema = t.UnionEnum(['au', 'ca', 'dk', 'es', 'ie', 'it', 'nz', 'uk'], {
  default: undefined,
})

export const UpdateOrderTimeRequest2Schema = t.Object(
  {
    lowerBoundMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Order time lower bound value, in minutes.',
      }),
    ),
    upperBoundMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Order time upper bound value, in minutes.',
      }),
    ),
  },
  {
    example: { lowerBoundMinutes: 35, upperBoundMinutes: 50 },
    description: 'Request object for order time update',
  },
)
