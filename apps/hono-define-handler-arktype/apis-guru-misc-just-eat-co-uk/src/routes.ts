import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const _400ConnectTokenResponseSchema = type({
  'error?': type('string').describe('A description of the error that occurred.'),
})

export type _400ConnectTokenResponse = typeof _400ConnectTokenResponseSchema.infer

export const _400CourierSyncErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _400CourierSyncErrorResponse = typeof _400CourierSyncErrorResponseSchema.infer

export const _400LiveMetricsErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _400LiveMetricsErrorResponse = typeof _400LiveMetricsErrorResponseSchema.infer

export const _400MarketplaceRankingErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _400MarketplaceRankingErrorResponse =
  typeof _400MarketplaceRankingErrorResponseSchema.infer

export const _400ZoneProfileErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _400ZoneProfileErrorResponse = typeof _400ZoneProfileErrorResponseSchema.infer

export const _401CourierSyncErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _401CourierSyncErrorResponse = typeof _401CourierSyncErrorResponseSchema.infer

export const _401LiveMetricsErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _401LiveMetricsErrorResponse = typeof _401LiveMetricsErrorResponseSchema.infer

export const _401MarketplaceRankingErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _401MarketplaceRankingErrorResponse =
  typeof _401MarketplaceRankingErrorResponseSchema.infer

export const _401ZoneProfileErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _401ZoneProfileErrorResponse = typeof _401ZoneProfileErrorResponseSchema.infer

export const _404CourierSyncErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _404CourierSyncErrorResponse = typeof _404CourierSyncErrorResponseSchema.infer

export const _404LiveMetricsErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _404LiveMetricsErrorResponse = typeof _404LiveMetricsErrorResponseSchema.infer

export const _404MarketplaceRankingErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _404MarketplaceRankingErrorResponse =
  typeof _404MarketplaceRankingErrorResponseSchema.infer

export const _404ZoneProfileErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _404ZoneProfileErrorResponse = typeof _404ZoneProfileErrorResponseSchema.infer

export const _4XXErrorSchemaSchema = type({
  'fault?': type({
    'errors?': type(
      type({
        'description?': type('string').describe(
          'Specific details about the error that may assist you in resolving the issue',
        ),
        'errorCode?': type('string').describe(
          'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
        ),
      }),
    ).array(),
    faultId: type('string').describe(
      'A value that helps identify this response back to logs, so we can easily find this specific fault',
    ),
    'traceId?': type('string').describe(
      'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
    ),
  }),
}).describe('A HTTP 4xx error response')

export type _4XXErrorSchema = typeof _4XXErrorSchemaSchema.infer

export const _500CourierSyncErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _500CourierSyncErrorResponse = typeof _500CourierSyncErrorResponseSchema.infer

export const _500ErrorSchemaSchema = type({
  'fault?': type({
    'errors?': type(
      type({
        'description?': type("'Internal Server Error'").describe(
          'If returned, the only value returned will be Internal Server Error"',
        ),
      }),
    ).array(),
    faultId: type('string').describe(
      'A value that helps identify this response back to logs, so we can easily find this specific fault',
    ),
    'traceId?': type('string').describe(
      'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
    ),
  }),
}).describe('A HTTP 500 error response')

export type _500ErrorSchema = typeof _500ErrorSchemaSchema.infer

export const _500LiveMetricsErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _500LiveMetricsErrorResponse = typeof _500LiveMetricsErrorResponseSchema.infer

export const _500MarketplaceRankingErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _500MarketplaceRankingErrorResponse =
  typeof _500MarketplaceRankingErrorResponseSchema.infer

export const _500ZoneProfileErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type _500ZoneProfileErrorResponse = typeof _500ZoneProfileErrorResponseSchema.infer

export const _5XXErrorSchemaSchema = type({
  'fault?': type({
    'errors?': type(
      type({
        'description?': type('string').describe(
          'Specific details about the error that may assist you in resolving the issue',
        ),
        'errorCode?': type('string').describe(
          'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
        ),
      }),
    )
      .array()
      .describe('The list of errors.'),
    faultId: type('string').describe(
      'A value that helps identify this response back to logs, so we can easily find this specific fault',
    ),
    'traceId?': type('string').describe(
      'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
    ),
  }).describe('An object representing the nature of the failure.'),
}).describe('A HTTP 5xx error response')

export type _5XXErrorSchema = typeof _5XXErrorSchemaSchema.infer

export const AccountBalanceResponseSchema = type({
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type AccountBalanceResponse = typeof AccountBalanceResponseSchema.infer

export const ActiveConsumerOfferSchema = type({
  Type: type('string').describe('Contains the offer data type name'),
  offerId: type('string').describe('Unique Identifier for Offer'),
  '+': 'reject',
})

export type ActiveConsumerOffer = typeof ActiveConsumerOfferSchema.infer

export const PercentSchema = type(ActiveConsumerOfferSchema).and(
  type({
    'amount?': type('number').describe('The percentage value discount'),
    'maxQualifyingValue?': type('number').describe(
      'The maximum order value required to be eligible for the offer',
    ),
    'qualifyingValue?': type('number').describe(
      'The minimum order value required to be eligible for the Offer',
    ),
    '+': 'reject',
  }),
)

export type Percent = typeof PercentSchema.infer

export const ActiveConsumerOffersByRestaurantSchema = type({
  'offers?': type(
    type(
      type(type(ActiveConsumerOfferSchema).and({ Type: "'ActiveConsumerOffer'" })).or(
        type(PercentSchema).and({ Type: "'Percent'" }),
      ),
    ).array(),
  )
    .or('null')
    .describe('A Collection of Active Offers for `RestaurantId`'),
  'restaurantId?': type('string | null').describe('The `RestaurantId` applicable to the Offer'),
  '+': 'reject',
})

export type ActiveConsumerOffersByRestaurant = typeof ActiveConsumerOffersByRestaurantSchema.infer

export const ActiveConsumerOffersRequestSchema = type({
  'applicableDateTimeUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'This is to support the basket use case, where\nan Offer may be active and displayed in Search or Menu\nbut could become inactive by the time the consumer\ncompletes the order.',
    ),
  'consumerId?': type('string | null').describe('Global Consumer Id'),
  restaurantIds: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'The identifiers of the restaurants. Allows offers to be returned for many restaurants.',
    ),
  '+': 'reject',
})

export type ActiveConsumerOffersRequest = typeof ActiveConsumerOffersRequestSchema.infer

export const ActiveConsumerOffersResponseSchema = type({
  'activeConsumerOffersByRestaurants?': type(type(ActiveConsumerOffersByRestaurantSchema).array())
    .or('null')
    .describe('A Collection of Active Offers by Restaurant'),
  '+': 'reject',
})

export type ActiveConsumerOffersResponse = typeof ActiveConsumerOffersResponseSchema.infer

export const AddCommentToTicketModelSchema = type({
  description: type('string').describe('Comment to add to the ticket.'),
  externalId: type('string').describe(
    'Scoober job reference, or similar ID used by Scoober to identify this ticket.',
  ),
  'requesterEmail?': type('string | null').describe('E-Mail address of the ticket requester.'),
  responseUrl: type('string').describe('Where should we respond to with progress on this request?'),
  'status?': type('string | null').describe(
    'What status should we set the ticket to: Open, pending or solved.',
  ),
  ticketId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ticket ID to add the comment to.'),
}).describe(
  'Used when Scoober sends a reply about a support incident, to add to a Just Eat Zendesk ticket',
)

export type AddCommentToTicketModel = typeof AddCommentToTicketModelSchema.infer

export const AddMenuViewSchema = type({
  'anonymousUserId?': 'string',
  'app?': 'string',
  'gaUserId?': 'string',
  'globalUserId?': 'string',
  'isSponsored?': 'boolean',
  'latitude?': 'number | null',
  'longitude?': 'number | null',
  'menuDisplayedTimestampUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'outcode?': 'string',
  'searchDisplayedTimestampUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type AddMenuView = typeof AddMenuViewSchema.infer

export const AddReplyMessageModelSchema = type({
  'city?': type('string | null').describe('City this order is located in.'),
  'countryCode?': type('string | null').describe('2 letter ISO code this ticket is about.'),
  description: type('string').describe('Description, i.e.: main body, of the message.'),
  externalId: type('string').describe(
    'External ID for this ticket, e.g. Scoober job ID (assigned by them).',
  ),
  reason: type('string').describe('Scoober contact reason for this ticket.'),
  'restaurantId?': type('string | null').describe('Restaurant Id of the order.'),
  'scooberJobId?': type('string | null').describe('Scoober job ID for this order.'),
  status: type('string').describe('Status of the ticket. Can be: New, pending, solved.'),
  subject: type('string').describe('Subject of the message.'),
  ticketId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Zendesk ticket ID this message is about.'),
}).describe(
  'Information sent when a Just Eat agent sends a follow up message about a Scoober support ticket to Scoober',
)

export type AddReplyMessageModel = typeof AddReplyMessageModelSchema.infer

export const AdditiveSchema = type({
  'code?': type('string').describe('Additive code of Takeaway Standard from TMS'),
  '+': 'reject',
}).describe('List of Additives')

export type Additive = typeof AdditiveSchema.infer

export const AddressSchema = type({
  'address1?': type('string').describe("Site's complete street address"),
  'city?': type('string').describe("City's name"),
  'latitude?': type('number').describe('The address latitude coordinate.'),
  'longitude?': type('number').describe('The address longitude coordinate.'),
  'name?': type('string').describe("Site's institution name or commercial name."),
  'phone?': type('string').describe("Customer's phone number"),
  'postalCode?': type('string').describe('Postal code.'),
  'province?': type('string').describe("Province's name"),
  'specialInstructions?': type('string').describe('Special instructions for delivery'),
  'useLatLongAddress?': type('boolean').describe(
    'When enabled use latitude and longitude address.',
  ),
}).describe('Address information.')

export type Address = typeof AddressSchema.infer

export const AddressGeocodingRequestSchema = type({
  addressLines: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'Lines of the consumers address, a minimum of 3 is preferred but only 1 is required.',
    ),
})

export type AddressGeocodingRequest = typeof AddressGeocodingRequestSchema.infer

export const AllergenSchema = type({
  'code?': type('string').describe('Allergen code of Takeaway Standard from TMS'),
  '+': 'reject',
}).describe('List of  Allergens')

export type Allergen = typeof AllergenSchema.infer

export const AppTypeSchema = type(
  "'Orderpad' | 'OrdertrackerDroid' | 'OrdertrackerTouch' | 'Orderbox' | 'OrderDeliveryService' | 'OrderpadDroid' | 'OrderpadTouch' | 'None'",
).describe('Application type')

export type AppType = typeof AppTypeSchema.infer

export const ApproveCancellationQuerySchema = type({
  'fee?': type('number | null').describe('Approved fee'),
  'notes?': type('string | null').describe('Notes about this cancellation'),
  '+': 'reject',
})

export type ApproveCancellationQuery = typeof ApproveCancellationQuerySchema.infer

export const AttemptedDeliveryResolutionSchema = type({
  'cancellationReason?': type(
    "'new_address_not_within_area' | 'unable_to_reprepare' | 'driver_not_available' | 'area_unsafe' | 'customer_doesnt_want_anymore' | null",
  ).describe('Reason for cancelling order'),
  'hasBeenMarkedAsOnItsWay?': type('boolean').describe(
    "Flag to indicate whether redelivery is on it's way",
  ),
  'redeliveryStatus?': type("'driver_at_address' | 'repreparing' | null").describe(
    'Status of the redelivery request',
  ),
  'redeliveryTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Estimated redelivery time in ISO 8601 format'),
  '+': 'reject',
})

export type AttemptedDeliveryResolution = typeof AttemptedDeliveryResolutionSchema.infer

export const AttemptedDeliveryResponseSchema = type({
  'isViewed?': type('boolean').describe('Has the response been viewed'),
  'message?': type('string | null').describe('Response message from customer'),
  'responseType?': type("'response' | 'already_delivered' | null").describe(
    'Response code from the customer for attempted delivery',
  ),
  '+': 'reject',
})

export type AttemptedDeliveryResponse = typeof AttemptedDeliveryResponseSchema.infer

export const AttemptedDeliveryQuerySchema = type({
  'requestType?': type("'problem_with_address' | 'no_answer' | null").describe(
    'Type of attempted delivery request',
  ),
  'resolution?': type(AttemptedDeliveryResolutionSchema)
    .or('null')
    .describe('The restaurants resolution to the query'),
  'response?': type(AttemptedDeliveryResponseSchema)
    .or('null')
    .describe('The customers reponse to the query'),
  'timeStamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('DateTime that the query was created in ISO 8601 format'),
  '+': 'reject',
})

export type AttemptedDeliveryQuery = typeof AttemptedDeliveryQuerySchema.infer

export const AttemptedDeliveryRequestSchema = type({
  'reasonCode?': type("'problem_with_address' | 'no_answer'").describe(
    'Reason for requesting attempted delivery',
  ),
  '+': 'reject',
})

export type AttemptedDeliveryRequest = typeof AttemptedDeliveryRequestSchema.infer

export const AttemptedDeliveryResolutionCancellationRequestSchema = type({
  'reasonCode?': type(
    "'new_address_not_within_area' | 'unable_to_reprepare' | 'driver_not_available' | 'area_unsafe' | 'customer_doesnt_want_anymore'",
  ).describe('The reason the order has been cancelled'),
  '+': 'reject',
})

export type AttemptedDeliveryResolutionCancellationRequest =
  typeof AttemptedDeliveryResolutionCancellationRequestSchema.infer

export const AttemptedDeliveryResolutionRedeliveryRequestSchema = type({
  'newDueDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('New date and time in ISO 8601 format the order is due to be delivered'),
  'status?': type("'driver_at_address' | 'repreparing' | null").describe(
    'New status of attempted delivery',
  ),
  '+': 'reject',
})

export type AttemptedDeliveryResolutionRedeliveryRequest =
  typeof AttemptedDeliveryResolutionRedeliveryRequestSchema.infer

export const AuthorizeResponseSchema = type({}).describe(
  'The response object for the `authorize` endpoint.',
)

export type AuthorizeResponse = typeof AuthorizeResponseSchema.infer

export const AutoCompleteSearchResponseItemSchema = type({
  'classification?': type("'Restaurant' | 'Cuisine' | 'Dish'").describe(
    'Grouping to which term belongs',
  ),
  'term?': type('string').describe('Auto-completed search term'),
})

export type AutoCompleteSearchResponseItem = typeof AutoCompleteSearchResponseItemSchema.infer

export const AutoCompleteSearchResponseSchema = type({
  'terms?': type(type(AutoCompleteSearchResponseItemSchema).array())
    .and(type('unknown[] <= 10'))
    .describe('Ordered list of suggested term completions'),
})

export type AutoCompleteSearchResponse = typeof AutoCompleteSearchResponseSchema.infer

export const TimeSchema = type({
  'daysOfTheWeek?': type(
    "'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'",
  )
    .array()
    .describe('The days of the week.'),
  'fromDateTime?': type('string').describe(
    'Time of day the availability begins, in local time, format is ISO 8601 hh:mm:ss',
  ),
  'toDateTime?': type('string').describe(
    'Time of day the availability begins, in local time, format is ISO 8601 hh:mm:ss',
  ),
})

export type Time = typeof TimeSchema.infer

export const AvailabilitySchema = type({
  'description?': type('string').describe('The description of the availability.'),
  'id?': type('string').describe('A unique identifier at menu level for a given availability.'),
  'name?': type('string').describe('The name for the availability.'),
  'serviceTypes?': type("'collection' | 'delivery'")
    .array()
    .describe(
      'Values can be "collection" or "delivery" and are used to denote what types of service apply to the availability.',
    ),
  'times?': type(TimeSchema).array().describe('An array of times when the availability is active.'),
})

export type Availability = typeof AvailabilitySchema.infer

export const AvailableFulfilmentTimes409ErrorSchema = type({
  'fault?': type(
    type({
      errors: type(
        type({
          description: type('string').describe(
            'Specific details about the error that may assist you in resolving the issue.',
          ),
          errorCode: type(
            "'FULFILMENT_TIME_BANDS_INVALID' | 'FULFILMENT_TIME_BANDS_NOT_FOUND'",
          ).describe(
            'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
          ),
          '+': 'reject',
        }).describe('Details about the error that may assist you in resolving the issue.'),
      )
        .array()
        .describe('List of errors that may assist you in resolving the issues.'),
      faultId: type('string').describe(
        'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      ),
      traceId: type('string').describe(
        'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
      ),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe(
      'A list of values that helps identify this response back to logs, so we can easily find faults.',
    ),
}).describe('An HTTP 409 error response')

export type AvailableFulfilmentTimes409Error = typeof AvailableFulfilmentTimes409ErrorSchema.infer

export const AvailableTimeSlotsResponseSchema = type({
  'available?': type(
    type({
      'from?': type(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      ).describe('The available offer start time'),
      'to?': type(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      ).describe('The available offer end time'),
    }).describe('Pair of start and end time of available period to create offer'),
  )
    .array()
    .describe('The collection of available time slots in restaurant local time'),
  'overlappingOfferIds?': type('string[]').describe(
    'The collection of overlapped offer ids for same date',
  ),
  '+': 'reject',
})

export type AvailableTimeSlotsResponse = typeof AvailableTimeSlotsResponseSchema.infer

export const BadItemSchema = type({
  'name?': type('string | null').describe('Name of the item'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quantity of bad items',
  ),
  'totalCost?': type('number').describe('Total cost of all bad items'),
  'unitPrice?': type('number').describe('Price of a single item in local currency'),
  '+': 'reject',
})

export type BadItem = typeof BadItemSchema.infer

export const BadItemsGroupedByIssueSchema = type({
  'issue?': type("'Missing' | 'Cold' | 'Damaged' | null").describe('Bad item issue type'),
  'items?': type(type(BadItemSchema).array())
    .or('null')
    .describe('Group of items which have the same issue type'),
  '+': 'reject',
})

export type BadItemsGroupedByIssue = typeof BadItemsGroupedByIssueSchema.infer

export const BadItemClaimStatusSchema = type(
  "'Pending' | 'Viewed' | 'RefundAccepted' | 'RefundRefused'",
).describe('Current status of a bad item claim')

export type BadItemClaimStatus = typeof BadItemClaimStatusSchema.infer

export const BadItemClaimSchema = type({
  'id?': type('string | null').describe('Id of the claim'),
  'issues?': type(type(BadItemsGroupedByIssueSchema).array())
    .or('null')
    .describe('Bad item issues'),
  'refundRefusedReasonCode?': type('string | null').describe(
    'If claim is refused, the reason for refusal',
  ),
  'status?': BadItemClaimStatusSchema.describe('Current status of the claim'),
  'totalCost?': type('number').describe('Total cost of the claim in local currency'),
  '+': 'reject',
})

export type BadItemClaim = typeof BadItemClaimSchema.infer

export const BadItemClaimUpdateSchema = type({
  'comment?': type('string | null').describe('Additional comment'),
  'newStatus?': BadItemClaimStatusSchema.describe('New status of claim'),
  'refundRejectedReasonCode?': type(
    "'AlreadyRefunded' | 'ItemReplaced' | 'PartialRefundRequired' | 'WasNotMissing' | 'WillRedeliver' | 'OrderWasHot' | 'OrderWasOnTime' | 'OrderWasPacked' | 'FoodWasIntact' | 'AddExtraItem' | 'Other'",
  ).describe('If claim is refused, the reason for refusal'),
  '+': 'reject',
})

export type BadItemClaimUpdate = typeof BadItemClaimUpdateSchema.infer

export const HelpActionSchema = type({
  'action?': type('string').describe(
    'The specific action a button tap invokes.  Content depends on type.',
  ),
  'buttonEvent?': type({
    'action?': type('string').describe('Google Analytics action'),
    'category?': type('string').describe('Google Analytics category'),
    'label?': type('string').describe('Google Analytics label (if any)'),
    'value?': type('number').describe('Google Analytics value (if any)'),
  }).describe('The analytics event to send on tap'),
  'buttonType?': type(
    "'Primary' | 'Secondary' | 'TextOnly' | 'CloseButton' | 'Option' | 'OptionExtra' | 'FoodSafety'",
  ).describe('Display type of button'),
  'data?': type('unknown').describe('Data to post back (for use with type: ChapiPost).'),
  'department?': type('string').describe('LiveChat department (for use with type: LiveChat)'),
  'id?': type('string').describe('Unique but meaningful id for the action'),
  'notes?': type('string').describe('Notes to pass to LiveChat (for use with type: LiveChat)'),
  'postText?': type('string[]').describe('Paragraphs to display after button'),
  'preText?': type('string[]').describe('Paragraphs to display before button'),
  'title?': type('string').describe('Caption for the button'),
  'type?': type(
    "'LogIn' | 'Call' | 'Chatbot' | 'LiveChat' | 'ChapiGet' | 'ChapiPost' | 'Link' | 'HelpArticleLink' | 'EndFlow' | 'Email' | 'Deferred' | 'OpenModal' | 'CloseModal' | 'NoAction'",
  ).describe('The type of action a button tap invokes'),
}).describe(
  'Represents a possible action (i.e. button) on personalised help home page or as part of a flow',
)

export type HelpAction = typeof HelpActionSchema.infer

export const ExperimentEventSchema = type({
  'id?': type('string').describe('Unique but meaningful id for the experiment'),
  'name?': type('string').describe('A name that describes the experiment'),
  'parentId?': type('string').describe('The parent experiment id of the current experiment'),
  'platform?': type('string').describe('The platform where the experiment comes from'),
  'variantName?': type('string').describe('The name of the variant the user is bucketed into'),
  'version?': type('string').describe('The version of the running experiment'),
}).describe(
  'Represents a possible experiment event on personalised help attached to customisation or to a Help Action. This will be sent from the client as an ExperimentV2 Google Analytics event',
)

export type ExperimentEvent = typeof ExperimentEventSchema.infer

export const FlowStepBaseSchema = type({
  'closeButton?': HelpActionSchema,
  'experimentEvents?': type(ExperimentEventSchema)
    .array()
    .describe('list of experiments running for this client'),
  'screenEvent?': type({ 'dataLayer?': type({ 'screenName?': 'string', '+': 'delete' }) }),
  'title?': 'string',
}).describe('Abstract base schema for flow steps.')

export type FlowStepBase = typeof FlowStepBaseSchema.infer

export const BadItemIssueSelectionStepSchema = type(FlowStepBaseSchema)
  .and(
    type({
      'actions?': type(HelpActionSchema).array().describe('Array of actions (i.e. buttons)'),
      'body?': type('string[]').describe('Array of paragraphs for body text'),
      'foodSafetyAction?': HelpActionSchema.describe('Action that opens Food Safety info'),
      'header?': type('string').describe('Display header'),
      'issueOptionActions?': type(HelpActionSchema.describe('Array of items to choose'))
        .array()
        .describe('Array of actions that select the issue'),
      'leaveReviewAction?': HelpActionSchema.describe('Action to leave a review'),
    }),
  )
  .describe(
    'Flow step used for selecting the issue (e.g. missing / cold) when complaining about order items',
  )

export type BadItemIssueSelectionStep = typeof BadItemIssueSelectionStepSchema.infer

export const BadRequestMarketingResponseSchema = type('unknown').describe(
  '400 Bad Request Returned',
)

export type BadRequestMarketingResponse = typeof BadRequestMarketingResponseSchema.infer

export const BasketErrorTypeSchema = type.enumerated(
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
)

export type BasketErrorType = typeof BasketErrorTypeSchema.infer

export const BasketErrorResponseSchema = type({
  'ErrorType?': BasketErrorTypeSchema,
  'InnerErrors?': type(type({ 'ErrorType?': BasketErrorTypeSchema, 'Message?': 'string' })).array(),
  'Message?': 'string',
}).describe('The error object returned when an operation fails')

export type BasketErrorResponse = typeof BasketErrorResponseSchema.infer

export const BasketGeoLocationSchema = type({ 'Latitude?': 'number', 'Longitude?': 'number' })

export type BasketGeoLocation = typeof BasketGeoLocationSchema.infer

export const BasketLocationSchema = type({
  'GeoLocation?': type(BasketGeoLocationSchema)
    .or('null')
    .describe('Not available across platform yet, but applied for future proofing.'),
  'ZipCode?': 'string',
})

export type BasketLocation = typeof BasketLocationSchema.infer

export const ExperimentValueSchema = type({
  name: type('string').describe('The name of the experiment.'),
  variant: type('string').describe(
    'The value that the user has been bucketed into, also known as the variant. For\r\nexample in an A/B test, this would be "A" or "B".',
  ),
}).describe('Defines data related to an experiment.')

export type ExperimentValue = typeof ExperimentValueSchema.infer

export const BasketProductsRequestSchema = type({
  productIds: type('string[]').describe("An array of product ids that are in the user's basket."),
  restaurantId: type('string').describe(
    'The id of the restaurant that the recommendations are for.',
  ),
  userExperimentValues: type(ExperimentValueSchema)
    .array()
    .describe(
      'An array of experiment name/variant values that the user is part of.\r\nIf none of these match the experiment names that the Cross Sell API\r\nknows about, an error will be thrown.',
    ),
}).describe("Describes a request for product recommendations based on products in a user's basket.")

export type BasketProductsRequest = typeof BasketProductsRequestSchema.infer

export const BasketTotalsSchema = type({ 'SubTotal?': 'number', 'Total?': 'number' })

export type BasketTotals = typeof BasketTotalsSchema.infer

export const CategoryOfferSchema = type({
  'CategoryId?': 'string',
  'DiscountType?': type('string').describe('The type of discount'),
  'DiscountValue?': 'number',
  'OfferId?': type('string | null').describe(
    'The unique identifier of underlying consumer offers, if applicable',
  ),
  'ProductId?': type('string').describe('The unique identifier of product qualified for discount'),
})

export type CategoryOffer = typeof CategoryOfferSchema.infer

export const ModifierSchema = type({
  MaximumAdditionalModifiers: 'number',
  'ModifierId?': 'string',
  'Name?': 'string',
  'Quantity?': 'number',
  'TotalPrice?': 'number',
})

export type Modifier = typeof ModifierSchema.infer

export const ModifierGroupSchema = type({
  MinimumChoices: 'number',
  'ModifierGroupId?': 'string',
  'Modifiers?': type(ModifierSchema).array(),
})

export type ModifierGroup = typeof ModifierGroupSchema.infer

export const RemovedIngredientSchema = type({ 'Details?': 'string' })

export type RemovedIngredient = typeof RemovedIngredientSchema.infer

export const DealProductSchema = type({
  'ModifierGroups?': type(type(ModifierGroupSchema).array()).or('null'),
  'Name?': 'string',
  'ProductId?': 'string',
  'Quantity?': 'number',
  'RemovedIngredients?': type(type(RemovedIngredientSchema).array()).or('null'),
  'TotalPrice?': 'number',
  'Variation?': 'string | null',
})

export type DealProduct = typeof DealProductSchema.infer

export const DealGroupSchema = type({
  'DealGroupId?': 'string',
  'Products?': type(DealProductSchema).array(),
})

export type DealGroup = typeof DealGroupSchema.infer

export const DealSchema = type({
  'BasketProductIds?': 'string[]',
  'CategoryId?': 'string',
  'DealGroups?': type(DealGroupSchema).array(),
  'Name?': 'string',
  'ProductId?': 'string',
  'Quantity?': 'number',
  'TotalPrice?': 'number',
  'Variation?': 'string | null',
})

export type Deal = typeof DealSchema.infer

export const PaymentDirectivesSchema = type({
  'DisableCashPayment?': type('boolean').describe(
    'Indicates if cash payment option should be disabled',
  ),
}).describe('The directives for payment component')

export type PaymentDirectives = typeof PaymentDirectivesSchema.infer

export const ProductSchema = type({
  'BasketProductIds?': 'string[]',
  'CategoryId?': 'string',
  'ModifierGroups?': type(type(ModifierGroupSchema).array()).or('null'),
  'Name?': 'string',
  'ProductId?': 'string',
  'Quantity?': 'number',
  'RemovedIngredients?': type(type(RemovedIngredientSchema).array()).or('null'),
  'TotalPrice?': 'number',
  'Variation?': 'string | null',
})

export type Product = typeof ProductSchema.infer

export const InvalidProductSchema = type({ 'Name?': 'string', 'ProductId?': 'string' })

export type InvalidProduct = typeof InvalidProductSchema.infer

export const ItemDiscountSchema = type({
  'discountPercentage?': type('number').describe('The discount percentage applied.'),
  'modifierGroups?': type(type(ModifierGroupSchema).array())
    .or('null')
    .describe('The collection of preselected modifier groups for the item.'),
  'productId?': type('string').describe('The unique identifier of the discounted product item.'),
  '+': 'reject',
})

export type ItemDiscount = typeof ItemDiscountSchema.infer

export const ItemDiscountPromptSchema = type({
  'description?': type('string').describe(
    'The description of offer to show in prompt for customer',
  ),
  'header?': type('string').describe('The header to show in prompt for customer'),
  'itemDiscounts?': type(ItemDiscountSchema).array().describe('The array of items with discounts'),
  'title?': type('string').describe('The title to show in prompt for customer'),
  '+': 'reject',
})

export type ItemDiscountPrompt = typeof ItemDiscountPromptSchema.infer

export const OfflineProductSchema = type({ 'Name?': 'string', 'ProductId?': 'string' })

export type OfflineProduct = typeof OfflineProductSchema.infer

export const PromptsSchema = type({
  'DiscountApplied?': type(type({ 'Amount?': 'number' })).or('null'),
  'InvalidProducts?': type(InvalidProductSchema).array(),
  'ItemDiscounts?': type(ItemDiscountPromptSchema)
    .array()
    .describe('Collection of item discount prompts to be shown customer'),
  'Offers?': type(
    type({
      'DiscountValue?': 'number',
      'OfferType?': 'string',
      'QualifyingValue?': 'number',
      'ToSpendValue?': 'number',
    }),
  ).array(),
  'OfflineProducts?': type(OfflineProductSchema).array(),
  'RequiresOther?': 'boolean',
  'SpendMore?': type(type({ 'MinimumOrderAmount?': 'number', 'ToSpend?': 'number' })).or('null'),
})

export type Prompts = typeof PromptsSchema.infer

export const RestaurantOfferSchema = type({
  ConsumerSegment: type('string').describe('Consumer Segment to which offer applies'),
  DiscountApplied: type('number').describe('The money value discount'),
  'DiscountCode?': type('string | null').describe(
    'The unique code of the discount, acts as a lock object at payment stage',
  ),
  'DiscountValue?': type('number').describe(
    'The percentage value discount. Returned 0 when offer is not of Percent type',
  ),
  OfferId: type('string').describe('The unique identifier of the offer'),
  OfferType: type('string').describe('The type of the offer'),
})

export type RestaurantOffer = typeof RestaurantOfferSchema.infer

export const BasketSummarySchema = type({
  'BasketTotals?': type({}),
  'CategoryOffers?': type(CategoryOfferSchema).array(),
  'Deals?': type(DealSchema).array(),
  'DeliveryCharge?': 'number',
  MaximumAdditionalOrderItems: 'number',
  'PaymentDirectives?': PaymentDirectivesSchema.describe('The directives to payment component'),
  'Products?': type(ProductSchema).array(),
  'Prompts?': type(PromptsSchema).or('null'),
  'RestaurantOffers?': type(RestaurantOfferSchema)
    .array()
    .describe('The list of restaurant offers'),
})

export type BasketSummary = typeof BasketSummarySchema.infer

export const BasketResponseSchema = type({
  'BasketId?': 'string',
  'BasketSummary?': BasketSummarySchema.describe(
    'Information for displaying the basket to the user.',
  ),
  'CreateDate?': type('string | null').describe('`YYYY-MM-DDThh:mm:ssZ (UTC)`'),
  'IsOrderable?': 'boolean',
  'MenuGroupId?': 'string',
  'RestaurantSeoName?': type('string | null').describe(
    'A unique per tenant identifier for a restaurant used for external operations.',
  ),
  'ServiceType?': 'string',
}).describe('The response object for all basket endpoints.')

export type BasketResponse = typeof BasketResponseSchema.infer

export const BenderErrorResponseSchema = type({
  'error?': type('string').describe('Error Title'),
  'message?': type('string').describe('Error Message Text'),
}).describe('The error object returned when an operation fails')

export type BenderErrorResponse = typeof BenderErrorResponseSchema.infer

export const BenderFlexStateTypeSchema = type(
  "'CODE_RED' | 'OPEN' | 'SEEKING' | 'CLOSED' | 'Off'",
).describe(
  '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
)

export type BenderFlexStateType = typeof BenderFlexStateTypeSchema.infer

export const FlexStateTypeSchema = type("'CODE_RED' | 'OPEN' | 'SEEKING'")

export type FlexStateType = typeof FlexStateTypeSchema.infer

export const SettingsFlexStatesSchema = type({
  'averageAssignableJobLoad?': type('number | null').describe(
    'Average assignable Job load for given state type',
  ),
  'flexStateType?': FlexStateTypeSchema.describe('Flex State Type Options'),
  'triggerUsage?': type('number').describe('Usage percentage for given state type'),
})

export type SettingsFlexStates = typeof SettingsFlexStatesSchema.infer

export const BenderSettingsSchema = type({
  'benderStatus?': type('boolean').describe('Bender On/Off Status'),
  'deliveryZoneId?': type('string').describe('Bender Settings Delivery Zone Id'),
  'protectionThreshold?': type('number').describe('Number of hours of Threshold protection'),
  'settingsFlexStates?': SettingsFlexStatesSchema.describe(
    'Flex states information for given Delivery Zone Id',
  ),
  'targetUsage?': type('number | null').describe('Minimum target Usage Percentage'),
}).describe('The bender settings object for all endpoints.')

export type BenderSettings = typeof BenderSettingsSchema.infer

export const BenderSettingsListSchema = type({
  'benderSettingsList?': type(BenderSettingsSchema).array().describe('List of Bender Settings'),
}).describe('Bender Settings List')

export type BenderSettingsList = typeof BenderSettingsListSchema.infer

export const BonusTypeSchema = type("'TOP_UP_PROMOTION'").describe(
  "Types of bonuses that may be granted to the courier. <p>TOP_UP_PROMOTION - In order to calculate top up promotion skip has a database table containing required acceptance rate and top up value for each existing delivery zone, when the courier's order acceptance rate is greater than the required acceptance rate and the total value is lower than top up value for that given delivery zone, the courier will be granted the difference between the top up value and total order value, know as top up promotion.</p>",
)

export type BonusType = typeof BonusTypeSchema.infer

export const BonusSummarySchema = type({
  'type?': BonusTypeSchema.describe('Types of bonuses that may be granted to the courier.'),
  'value?': type('number').describe('Bonus value'),
}).describe('The zone profile object for a given delivery zone.')

export type BonusSummary = typeof BonusSummarySchema.infer

export const BringOnlineRequestSchema = type({
  'comment?': type('string | null').describe('Any additional information'),
  '+': 'reject',
})

export type BringOnlineRequest = typeof BringOnlineRequestSchema.infer

export const CallReceivedOrUpdatedModelSchema = type({
  'callSid?': type('string').describe('UID used by Twilio, identifying a phone call'),
  'callStep?': type('string').describe('CallStep'),
  'callerId?': type('string').describe("Caller's phone number"),
  'orderId?': type('string').describe('Legacy/friendly Order ID'),
  'queryType?': type('string').describe('QueryType'),
  'resolution?': type('string').describe('Resolution'),
  'status?': type('string').describe('Contains the status of the order, if known'),
  'tags?': type('string').describe(
    'Open-ended tag collection, for on-the-fly adjustment of data slicing; comma separated.',
  ),
})

export type CallReceivedOrUpdatedModel = typeof CallReceivedOrUpdatedModelSchema.infer

export const CallerInformationCallRequestSchema = type({
  'accountSid?': type('string').describe(
    'The SID of the Twilio Account that created the Call resource',
  ),
  'apiVersion?': type('string').describe(
    'The Twilio API version used to start a new TwiML session',
  ),
  'callSid?': type('string').describe('A unique identifier for the call, generated by Twilio'),
  'callStatus?': type('string').describe('A descriptive status for the call'),
  'called?': type('string').describe('The caller identifier'),
  'calledCountry?': type('string').describe('The country of the called sender'),
  'calledState?': type('string').describe('The state of the called sender'),
  'caller?': type('string').describe('The name or phone number of the caller'),
  'callerCountry?': type('string').describe('The country of the called sender'),
  'digits?': type('string').describe('The digits that caller entered on their keypad'),
  'direction?': type('string').describe('A string describing the direction of the call'),
  'finishedOnKey?': type('string').describe(
    'Gets or sets a value that caller pressed to submit their digits input',
  ),
  'from?': type('string').describe('The phone number or client identifier to use as the caller id'),
  'fromCountry?': type('string').describe('The country of the called sender'),
  'to?': type('string').describe('The phone number, SIP address, or client identifier to call'),
  'toCountry?': type('string').describe('The country of the recipient'),
})

export type CallerInformationCallRequest = typeof CallerInformationCallRequestSchema.infer

export const CancelOrderResolutionSchema = type({
  'ReasonCode?': type(
    "'NewAddressNotWithinDeliveryArea' | 'UnableToReprepare' | 'DriverNoLongerAvailable' | 'AreaIsUnsafe' | 'CustomerDoesnotWantOrderAnymore'",
  ).describe('The reason the order has been cancelled'),
})

export type CancelOrderResolution = typeof CancelOrderResolutionSchema.infer

export const CancellationInitiatedBySchema = type(
  "'Unknown' | 'Restaurant' | 'Customer' | 'System'",
).describe('Who initiated the cancellation')

export type CancellationInitiatedBy = typeof CancellationInitiatedBySchema.infer

export const CancellationReasonSchema = type({
  'code?': type(
    "'rest_cancelled_out_of_stock' | 'rest_cancelled_drivers_unavailable' | 'rest_cancelled_customer_requested' | 'rest_cancelled_customer_absent' | 'rest_cancelled_fake_order' | 'rest_cancelled_other' | 'cust_cancelled_delivery_too_long' | 'cust_cancelled_made_mistake' | 'cust_cancelled_other' | 'cust_cancelled_changed_mind' | 'deleted_system_error' | 'deleted_test_order' | 'deleted_rejected_by_restaurant'",
  )
    .or('null')
    .describe('Reason for order cancellation'),
  'description?': type('string | null').describe('Any additional comments'),
  '+': 'reject',
})

export type CancellationReason = typeof CancellationReasonSchema.infer

export const CancellationRestaurantTransactionTypeSchema = type(
  "'Unknown' | 'Compensation' | 'Fee'",
).describe('The transaction type')

export type CancellationRestaurantTransactionType =
  typeof CancellationRestaurantTransactionTypeSchema.infer

export const CancellationRestaurantTransactionSchema = type({
  'amount?': type('number').describe('The total amount of the transaction'),
  'percentage?': type('number').describe('The percentage of the order value of the transaction'),
  'type?': CancellationRestaurantTransactionTypeSchema.describe(
    'The type of cancellation transaction',
  ),
  '+': 'reject',
})

export type CancellationRestaurantTransaction = typeof CancellationRestaurantTransactionSchema.infer

export const CancellationInfoSchema = type({
  'canRequestCompensation?': type('boolean').describe(
    'Can the restaurant claim compensation for this cancellation',
  ),
  'hasRequestedCompensation?': type('boolean').describe(
    'Has the restaurant claimed compensation for this cancellation',
  ),
  'initiatedBy?': CancellationInitiatedBySchema.describe(
    'Whether cancellation has been initiated by restaurant or consumer',
  ),
  'reason?': type(CancellationReasonSchema).or('null').describe('Reason for cancellation'),
  'restaurantAware?': type('boolean').describe('Is restaurant already aware of the cancellation'),
  'restaurantTransaction?': type(CancellationRestaurantTransactionSchema)
    .or('null')
    .describe('Potential compensation or fee applied to the restaurant for the cancellation'),
  '+': 'reject',
})

export type CancellationInfo = typeof CancellationInfoSchema.infer

export const PolicyEligibilitySchema = type({
  'code?': type(
    "'BlockBlacklistedRestaurants' | 'BlockCashCancellationBlacklistedRestaurants' | 'BlockCashOrders' | 'CashCancellationsAreWithinAllowedThreshold' | 'CashOrderInTheWindowAfterAcceptance' | 'MaxCancellationsPerCustomer' | 'MaxCancellationsPerRestaurant' | 'EvaluateMaxOrderValue' | 'NotInTheWindowAfterAcceptance' | 'OrderCancelledStatePolicy' | 'IsRestaurantCancellationCapable' | null",
  ).describe('Policy rule name'),
  'passed?': type('boolean').describe('Passed or not'),
  '+': 'reject',
})

export type PolicyEligibility = typeof PolicyEligibilitySchema.infer

export const PolicyFeeSchema = type({
  'amount?': type('number').describe('Amount to be returned in local currency'),
  'justificationCode?': type(
    "'CancellationOutsideWindow' | 'UnChargeableReason' | 'EmptyAcceptedAt' | 'CancellationInsideWindow' | null",
  ).describe('Justification code'),
  'percentage?': type('number').describe('Percentage to be returned'),
  '+': 'reject',
})

export type PolicyFee = typeof PolicyFeeSchema.infer

export const PolicyOutcomeSchema = type({
  'decision?': type("'Offered' | 'Declined' | null").describe('Decision after policy run'),
  'fee?': PolicyFeeSchema.describe('Fee details after the policy run'),
  '+': 'reject',
})

export type PolicyOutcome = typeof PolicyOutcomeSchema.infer

export const PolicyResultSchema = type({
  'eligibility?': type(type(PolicyEligibilitySchema).array())
    .or('null')
    .describe('Eligibility details'),
  'outcome?': PolicyOutcomeSchema.describe('Result of the policy run'),
  '+': 'reject',
})

export type PolicyResult = typeof PolicyResultSchema.infer

export const CancellationResolutionSchema = type({
  'at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date and time of the cancellation in ISO 8601 format'),
  'by?': type("'Agent' | 'Restaurant' | 'System' | null").describe(
    'Role of cancellation requester',
  ),
  'feeApplied?': type('number').describe('Approved amount'),
  'notes?': type('string | null').describe('Additional notes'),
  'state?': type("'Approved' | null").describe('State of the cancellation resolution'),
  'userName?': type('string | null').describe('User name who created this cancellation'),
  '+': 'reject',
})

export type CancellationResolution = typeof CancellationResolutionSchema.infer

export const CancellationQueryResponseSchema = type({
  'comments?': type('string | null').describe('Additional comments'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Cancellation query creation date and time in ISO 8601 format'),
  'orderId?': type('string | null').describe('The id of the order'),
  'policyResult?': PolicyResultSchema.describe('Result of the policy run'),
  'reasonCode?': type(
    "'rest_cancelled_customer_requested' | 'rest_cancelled_customer_absent' | 'rest_cancelled_out_of_stock' | 'rest_cancelled_drivers_unavailable' | 'rest_cancelled_fake_order' | 'rest_cancelled_too_busy' | 'rest_cancelled_other' | null",
  ).describe('Reason for order cancellation'),
  'resolution?': CancellationResolutionSchema.describe('Resolution of this cancellation querry'),
  'state?': type("'New' | 'Offered' | 'Declined' | 'Approved' | null").describe(
    'Cancellation query outcome',
  ),
  '+': 'reject',
})

export type CancellationQueryResponse = typeof CancellationQueryResponseSchema.infer

export const CategoriesResponseSchema = type(
  type({
    'Description?': type('string').describe('Category description.'),
    'Id?': type('string').describe('Category identifier.'),
    'Name?': type('string').describe('Category name.'),
  }),
)
  .array()
  .describe('Categories of products for given restaurant.')

export type CategoriesResponse = typeof CategoriesResponseSchema.infer

export const CategoryBaseSchema = type({
  'description?': type('string').describe('The description of the category.'),
  'id?': type('string').describe('A unique identifier at menu level for a given category.'),
  'name?': type('string').describe('The name of the category.'),
})

export type CategoryBase = typeof CategoryBaseSchema.infer

export const CategorySchema = type(CategoryBaseSchema).and(
  type({
    'itemIds?': type('string[]').describe(
      'The ids of the menu items that are within the category. Each id must be unique within the category.',
    ),
  }),
)

export type Category = typeof CategorySchema.infer

export const CategoryRequestSchema = type({
  'Id?': type('string').describe('Id of the Category'),
  'Name?': type('string').describe('Name of the Category'),
})

export type CategoryRequest = typeof CategoryRequestSchema.infer

export const CategoryResponseSchema = type({
  'Id?': type('string').describe('Id of the Category'),
  'Name?': type('string').describe('Name of the Category'),
})

export type CategoryResponse = typeof CategoryResponseSchema.infer

export const ChangeRestaurantContactsRequestSchema = type({
  'ownerMobileNumber?': type('string').describe(
    'Restaurant owner mobile phone number in E.164 format.',
  ),
  'restaurantEmailAddress?': type('string').describe('Restaurant email address'),
  'restaurantPhoneNumber?': type('string').describe('Restaurant phone number in E.164 format.'),
}).describe('Request containing new restaurant and owner contact details')

export type ChangeRestaurantContactsRequest = typeof ChangeRestaurantContactsRequestSchema.infer

export const ChangeRestaurantLogoRequestSchema = type({
  'fileKey?': type('string').describe('Path to the file that was uploaded to the AWS S3 bucket'),
}).describe('Request containing path to new logo file that was  uploaded to AWS S3 bucket')

export type ChangeRestaurantLogoRequest = typeof ChangeRestaurantLogoRequestSchema.infer

export const ChangeRestaurantMenuItemsRequestSchema = type({
  'containsAllergensInfomation?': type('boolean').describe(
    'The value indicating whether request has changes of allergen information',
  ),
  'message?': type('string').describe(
    'The message with the details of what needs to be changed in the menu (item/section/category)',
  ),
}).describe(
  'Request containing information about what to change in the restaurant menu (item/section/category)',
)

export type ChangeRestaurantMenuItemsRequest = typeof ChangeRestaurantMenuItemsRequestSchema.infer

export const ChangeRestaurantMenuPricesRequestSchema = type({
  'fileKeys?': type(
    type('string').describe('Path to the file that was uploaded to the certain AWS S3 bucket'),
  )
    .array()
    .describe('Array of paths to the updated menu files that Were uploaded to the AWS S3 bucket'),
  'message?': type('string').describe(
    'The message with the details of what prices need to be changed',
  ),
}).describe('Request containing information about restaurant menu price changes')

export type ChangeRestaurantMenuPricesRequest = typeof ChangeRestaurantMenuPricesRequestSchema.infer

export const CommunicationChannelsSchema = type("'email' | 'sms' | 'push'")

export type CommunicationChannels = typeof CommunicationChannelsSchema.infer

export const ChannelSubscriptionsSchema = type({
  'subscribedChannels?': type(CommunicationChannelsSchema)
    .array()
    .describe('The list of channels that the consumer should only be subscribed to.'),
})

export type ChannelSubscriptions = typeof ChannelSubscriptionsSchema.infer

export const ChannelSubscriptionsWithDerivedFieldSchema = type({
  'isDefault?': type('boolean').describe(
    'Are these channel subscriptions the default or have they been set elsewhere. This is a read-only derived field.',
  ),
  'subscribedChannels?': type(CommunicationChannelsSchema)
    .array()
    .describe('The list of channels that are subscribed'),
})

export type ChannelSubscriptionsWithDerivedField =
  typeof ChannelSubscriptionsWithDerivedFieldSchema.infer

export const CheckedInStateSchema = type("'CHECKED_IN' | 'NOT_CHECKED_IN'").describe(
  'The state of a courier on a shift. A courier might be checked in or not.',
)

export type CheckedInState = typeof CheckedInStateSchema.infer

export const Checkout404ErrorSchema = type({
  'fault?': type(
    type({
      errors: type(
        type({
          description: type('string').describe(
            'Specific details about the error that may assist you in resolving the issue.',
          ),
          errorCode: type("'TENANT_NOT_SUPPORTED' | 'CHECKOUT_NOT_FOUND'").describe(
            'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
          ),
          '+': 'reject',
        }).describe('Details about the error that may assist you in resolving the issue.'),
      )
        .array()
        .describe('List of errors that may assist you in resolving the issues.'),
      faultId: type('string').describe(
        'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      ),
      traceId: type('string').describe(
        'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
      ),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe(
      'A list of values that helps identify this response back to logs, so we can easily find faults.',
    ),
}).describe('An HTTP 404 error response')

export type Checkout404Error = typeof Checkout404ErrorSchema.infer

export const Checkout409ErrorSchema = type({
  'fault?': type(
    type({
      errors: type(
        type({
          description: type('string').describe(
            'Specific details about the error that may assist you in resolving the issue.',
          ),
          errorCode: type("'CHECKOUT_INVALID'").describe(
            'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
          ),
          '+': 'reject',
        }).describe('Details about the error that may assist you in resolving the issue.'),
      )
        .array()
        .describe('List of errors that may assist you in resolving the issues.'),
      faultId: type('string').describe(
        'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      ),
      traceId: type('string').describe(
        'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
      ),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe(
      'A list of values that helps identify this response back to logs, so we can easily find faults .',
    ),
}).describe('An HTTP 409 error response')

export type Checkout409Error = typeof Checkout409ErrorSchema.infer

export const CheckoutActionSchema = type({
  data: type({ '[string]': 'string' }).describe(
    'Action data dictionary. Key value pairs required to make payment.',
  ),
  type: type('string').describe(
    'Identifier for the type of action data for the payment method dependant on paymentOptionType.',
  ),
}).describe(
  'Action data needed to make payment for payment method in use. This data is dependant on the Payment Service Provider and payment method. When used for checkout where fraud-check is required, device-id, payer email and payer identifier should be provided.',
)

export type CheckoutAction = typeof CheckoutActionSchema.infer

export const CheckoutDefaultErrorSchema = type({
  'fault?': type(
    type({
      errors: type(
        type({
          description: type('string').describe(
            'Specific details about the error that may assist you in resolving the issue.',
          ),
          '+': 'reject',
        }),
      )
        .array()
        .describe('List of errors that may assist you in resolving the issues.'),
      faultId: type('string').describe(
        'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      ),
      traceId: type('string').describe(
        'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
      ),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe(
      'A list of values that helps identify this response back to logs, so we can easily find faults.',
    ),
}).describe('A default HTTP error response')

export type CheckoutDefaultError = typeof CheckoutDefaultErrorSchema.infer

export const CheckoutGet400ErrorSchema = type({
  'fault?': type(
    type({
      errors: type(
        type({
          description: type('string').describe(
            'Specific details about the error that may assist you in resolving the issue.',
          ),
          errorCode: type("'TENANT_INVALID' | 'CHECKOUT_ID_INVALID'").describe(
            'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
          ),
          '+': 'reject',
        }).describe('Details about the error that may assist you in resolving the issue.'),
      )
        .array()
        .describe('List of errors that may assist you in resolving the issues.'),
      faultId: type('string').describe(
        'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      ),
      traceId: type('string').describe(
        'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
      ),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe(
      'A list of values that helps identify this response back to logs, so we can easily find faults.',
    ),
}).describe('An HTTP 400 error response')

export type CheckoutGet400Error = typeof CheckoutGet400ErrorSchema.infer

export const CheckoutIssueSchema = type({
  code: type
    .enumerated(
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
    )
    .describe('The issue code'),
})

export type CheckoutIssue = typeof CheckoutIssueSchema.infer

export const CheckoutGetResponseSchema = type({
  customer: type({
    'firstName?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    )
      .or('null')
      .describe("Customer's first name. \n\nAlso known as Given Name(s).\n"),
    'lastName?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    )
      .or('null')
      .describe("Customer's last name (Optional).\n\nAlso known as Family Name.\n"),
    'phoneNumber?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
    )
      .or('null')
      .describe(
        "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
      ),
  }).describe(
    'Details of the customer making the purchase.\n\nDetails of the customer will need to be submitted to the service. No default values will be set.\n',
  ),
  fulfilment: type({
    'location?': type(
      type({
        'address?': type(
          type({
            'administrativeArea?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                ),
            )
              .or('null')
              .describe(
                'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
              ),
            'lines?': type(
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('Represents part of a street address.'),
              ).array(),
            )
              .and(type('0 <= unknown[] <= 4'))
              .describe('One or more lines representing the street address.'),
            'locality?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                ),
            )
              .or('null')
              .describe('The locality of this address.\n\nAlso known as Town or City.\n'),
            'postalCode?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                ),
            )
              .or('null')
              .describe('Postal code of this address.'),
          }),
        )
          .or('null')
          .describe('The postal address where the customer wants to receive the order.'),
        'geolocation?': type(
          type({
            latitude: type('number').describe('The latitude of the geographical location.'),
            longitude: type('number').describe('The longitude of the geographical location.'),
          }),
        )
          .or('null')
          .describe(
            'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
          ),
      }),
    )
      .or('null')
      .describe(
        'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
      ),
    'time?': type(
      type({
        asap: type('boolean').describe(
          'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
        ),
        'scheduled?': type(
          type({
            from: type('string').describe(
              'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
            ),
            to: type('string').describe(
              'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
            ),
          }),
        )
          .or('null')
          .describe(
            'Scheduled time the customer wants the order to be fulfilled.\n\nIf ASAP is selected and fulfillable, this will be set to the next available fulfilment time.\n',
          ),
      }),
    )
      .or('null')
      .describe('Time the customer wants to receive the order i.e. when order is fulfilled.'),
  }).describe('How and when the items will be received by the customer.'),
  isFulfillable: type('boolean').describe('Whether the proposed order can be placed.'),
  issues: type(
    type(
      CheckoutIssueSchema.describe('Represents a single issue associated with the proposed order.'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 18'))
    .describe(
      'One or more issues associated the proposed order, that may impact whether it can be placed.',
    ),
  restaurant: type({
    availabilityId: type('string').describe(
      'Unique identifier to identify when item(s) are available for ordering.\n',
    ),
    id: type('string').describe('Unique identifier for the restaurant.'),
  }).describe('The restaurant selling the items to be purchased.'),
  serviceType: type("'delivery' | 'collection'").describe('How the order will be dispatched.'),
}).describe('Properties apply to all supported country codes, except where specified.')

export type CheckoutGetResponse = typeof CheckoutGetResponseSchema.infer

export const CheckoutIssueAdditionalItemsRequiredSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueAdditionalItemsRequired =
  typeof CheckoutIssueAdditionalItemsRequiredSchema.infer

export const CheckoutIssueAddressLinesRequiredSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueAddressLinesRequired = typeof CheckoutIssueAddressLinesRequiredSchema.infer

export const CheckoutIssueAdministrativeAreaRequiredSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueAdministrativeAreaRequired =
  typeof CheckoutIssueAdministrativeAreaRequiredSchema.infer

export const CheckoutIssueAgeVerificationFailedSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueAgeVerificationFailed =
  typeof CheckoutIssueAgeVerificationFailedSchema.infer

export const CheckoutIssueDateOfBirthRequiredSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueDateOfBirthRequired = typeof CheckoutIssueDateOfBirthRequiredSchema.infer

export const CheckoutIssueFirstNameRequiredSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueFirstNameRequired = typeof CheckoutIssueFirstNameRequiredSchema.infer

export const CheckoutIssueFulfilmentTimeRequiredSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueFulfilmentTimeRequired =
  typeof CheckoutIssueFulfilmentTimeRequiredSchema.infer

export const CheckoutIssueFulfilmentTimeUnavailableSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueFulfilmentTimeUnavailable =
  typeof CheckoutIssueFulfilmentTimeUnavailableSchema.infer

export const CheckoutIssueGeolocationRequiredSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueGeolocationRequired = typeof CheckoutIssueGeolocationRequiredSchema.infer

export const CheckoutIssueItemsUnorderableSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueItemsUnorderable = typeof CheckoutIssueItemsUnorderableSchema.infer

export const CheckoutIssueLocalityRequiredSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueLocalityRequired = typeof CheckoutIssueLocalityRequiredSchema.infer

export const CheckoutIssueLocationUndeliverableSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueLocationUndeliverable =
  typeof CheckoutIssueLocationUndeliverableSchema.infer

export const CheckoutIssueMinimumOrderValueNotMetSchema = type(CheckoutIssueSchema).and(
  type({
    additionalSpendRequired: type('number').describe(
      'The amount the customer needs to spend to meet minimum order value. This is in the smallest unit of local currency e.g. pence.',
    ),
    currency: type('string').describe(
      'The currency in which the value amounts are returned represented in ISO 4217 format.',
    ),
    minimumOrderValue: type('number').describe(
      'The minimum order value required to complete an order. This is in the smallest unit of local currency e.g. pence.',
    ),
    '+': 'reject',
  }),
)

export type CheckoutIssueMinimumOrderValueNotMet =
  typeof CheckoutIssueMinimumOrderValueNotMetSchema.infer

export const CheckoutIssuePhoneNumberRequiredSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssuePhoneNumberRequired = typeof CheckoutIssuePhoneNumberRequiredSchema.infer

export const CheckoutIssuePostalCodeRequiredSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssuePostalCodeRequired = typeof CheckoutIssuePostalCodeRequiredSchema.infer

export const CheckoutIssueRestaurantNotTakingOrdersSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueRestaurantNotTakingOrders =
  typeof CheckoutIssueRestaurantNotTakingOrdersSchema.infer

export const CheckoutIssueServiceTypeUnavailableSchema = type(CheckoutIssueSchema).and(
  type({ '+': 'reject' }),
)

export type CheckoutIssueServiceTypeUnavailable =
  typeof CheckoutIssueServiceTypeUnavailableSchema.infer

export const CheckoutRequestSchema = type({
  'action?': CheckoutActionSchema.describe(
    'Action data needed to make payment for payment method in use. This data is dependant on the Payment Service Provider and payment method. When used for checkout where fraud-check is required, device-id, payer email and payer identifier should be provided.',
  ),
  'paymentOptionId?': type('string').describe(
    'Token to use for saved card payment. Tokens retrieved from order payment options or basket payment options calls on Public API.',
  ),
  paymentOptionType: type(
    "'AccountCredit' | 'AndroidPay' | 'ApplePay' | 'Card' | 'Cash' | 'GooglePay' | 'PayPal' | 'SavedCard' | 'VCO'",
  ).describe('Identifier used to determine method of payment.'),
  'voucherCode?': type('string').describe('Voucher code to apply to order.'),
}).describe('Details needed to make a payment.')

export type CheckoutRequest = typeof CheckoutRequestSchema.infer

export const CheckoutResponseSchema = type({
  'orderId?': type('string').describe('The Id of the order.'),
  'result?': type("'20000' | '40000' | '50000'").describe(
    'The result of payment attempt. 2xxxx = successful payment. 4xxxxx = validation error, 5xxxx = server error',
  ),
  'tenant?': type('string').describe('The tenant associated with the consumer.'),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC timestamp of the date and time that the response was generated at.'),
}).describe('The result of a payment attempt.')

export type CheckoutResponse = typeof CheckoutResponseSchema.infer

export const CheckoutUpdate400ErrorSchema = type({
  'fault?': type(
    type({
      errors: type(
        type({
          description: type('string').describe(
            'Specific details about the error that may assist you in resolving the issue.',
          ),
          errorCode: type(
            "'TENANT_INVALID' | 'CHECKOUT_ID_INVALID' | 'INVALID_REQUEST' | 'FIRST_NAME_INVALID' | 'LAST_NAME_INVALID' | 'PHONE_NUMBER_INVALID' | 'DATE_OF_BIRTH_INVALID' | 'FULFILMENT_TIME_INVALID' | 'ADDRESS_LINES_INVALID' | 'LOCALITY_INVALID' | 'ADMINISTRATIVE_AREA_INVALID' | 'POSTAL_CODE_INVALID' | 'GEOLOCATION_INVALID' | 'DELIVERY_NOTE_INVALID'",
          ).describe(
            'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
          ),
          '+': 'reject',
        }).describe('Details about the error that may assist you in resolving the issue.'),
      )
        .array()
        .describe('List of errors that may assist you in resolving the issues.'),
      faultId: type('string').describe(
        'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      ),
      traceId: type('string').describe(
        'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
      ),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe(
      'A list of values that helps identify this response back to logs, so we can easily find faults.',
    ),
}).describe('An HTTP 400 error response')

export type CheckoutUpdate400Error = typeof CheckoutUpdate400ErrorSchema.infer

export const CheckoutUpdateRequestSchema = type({
  'customer?': type(
    type({
      'dateOfBirth?': type('string | null').describe(
        "Customer's date of birth represented in ISO 8601 format. If a time is submitted, it will be ignored.\n\nRequired in Australia (AU) and New Zealand (NZ) only for fulfilling an order that contain items being purchased that require age verification.\n",
      ),
      'firstName?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      )
        .or('null')
        .describe("Customer's first name. \n\nAlso known as Given Name(s).\n"),
      'lastName?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      )
        .or('null')
        .describe("Customer's last name (Optional). \n\nAlso known as Family Name.\n"),
      'phoneNumber?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
      )
        .or('null')
        .describe(
          "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
        ),
    }),
  )
    .or('null')
    .describe('Details of the customer making the purchase.'),
  'fulfilment?': type(
    type({
      'location?': type(
        type({
          'address?': type(
            type({
              'administrativeArea?': type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  ),
              )
                .or('null')
                .describe(
                  'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                ),
              'lines?': type(
                type(
                  type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                      )
                      .describe('Represents part of a street address.'),
                  ).array(),
                ).and(type('1 <= unknown[] <= 4')),
              )
                .or('null')
                .describe('One or more lines representing the street address.'),
              'locality?': type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  ),
              )
                .or('null')
                .describe('The locality of this address.\n\nAlso known as Town or City.\n'),
              'postalCode?': type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  ),
              )
                .or('null')
                .describe('Postal code of this address.'),
            }),
          )
            .or('null')
            .describe('The postal address where the customer wants to receive the order.'),
          'geolocation?': type(
            type({
              latitude: type('number').describe('The latitude of the geographical location.'),
              longitude: type('number').describe('The longitude of the geographical location.'),
            }),
          )
            .or('null')
            .describe(
              'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
            ),
        }),
      )
        .or('null')
        .describe(
          'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
        ),
      'time?': type(
        type({
          'asap?': type('boolean').describe(
            'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
          ),
          'scheduled?': type(
            type({
              from: type('string').describe(
                'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
              ),
              to: type('string').describe(
                'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
              ),
            }),
          )
            .or('null')
            .describe(
              'Scheduled time the customer wants the order to be fulfilled.\n\nThe scheduled time will be ignored if ASAP is selected.\n',
            ),
        }),
      )
        .or('null')
        .describe('Time the customer wants to receive the order i.e. when order is fulfilled.'),
    }),
  )
    .or('null')
    .describe('How and when the items will be received by the customer.'),
  'notes?': type(
    type(
      type(
        type({
          note: type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
            .describe('The contents of the note.'),
          type: type("'delivery'").describe('The type of note.'),
        }).describe('Instructions about the order that the customer wants to submit.'),
      ).array(),
    ).and(type('0 <= unknown[] <= 1')),
  )
    .or('null')
    .describe('Instructions about the order that the customer wants to submit.'),
}).describe(
  'Properties apply to all supported country codes, except where specified.\n\nWe do not support a PATCH request on the root path and a 400 status code will be returned.\n',
)

export type CheckoutUpdateRequest = typeof CheckoutUpdateRequestSchema.infer

export const CheckoutUpdateResponseSchema = type({
  isFulfillable: type('boolean').describe('Whether the proposed order can be placed.'),
  issues: type(
    type(
      CheckoutIssueSchema.describe('Represents a single issue associated with the proposed order.'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 18'))
    .describe(
      'One or more issues associated the proposed order, that may impact whether it can be placed.',
    ),
})

export type CheckoutUpdateResponse = typeof CheckoutUpdateResponseSchema.infer

export const ClaimResolutionSchema = type(
  type({
    'decision?': type("'Accepted' | 'PartiallyAccepted' | 'Rejected'").describe(
      'Indicates whether the claim is accepted, partially accepted or rejected - claim is partially accepted if at least one of the claimed items is accepted',
    ),
    'resolvedChannel?': type('string').describe('Channel which was used to resolved the claim'),
    'resolvedDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date when decision on the claim was submitted'),
    'totalClaimedAccepted?': type('number').describe(
      'Total claimed money accepted by the restaurant in smallest unit of relevant currency',
    ),
  }),
)
  .or('null')
  .describe('Representation of the decision made about a claim')

export type ClaimResolution = typeof ClaimResolutionSchema.infer

export const ItemSchema = type({
  'additionalContext?': type('string | null').describe('Comment giving additional context'),
  'decision?': type("'NotDecided' | 'Accepted' | 'Rejected'").describe(
    'Indicates whether decision on the claimed item was made and what was that decision',
  ),
  'id?': type('string').describe('Item identifier'),
  'name?': type('string').describe('Item name'),
  'quantity?': type('number').describe('Quantity of items'),
  'totalClaimed?': type('number').describe(
    'Total claimed money in smallest unit of relevant currency',
  ),
  'unitPrice?': type('number').describe(
    'Price of a single unit in smallest unit of relevant currency',
  ),
}).describe('Information about an item in the claim')

export type Item = typeof ItemSchema.infer

export const ItemDecisionSchema = type({
  'decision?': type("'Accepted' | 'Rejected'").describe('Decision made about the item'),
  'id?': type('string').describe('Item identifier'),
}).describe('Decision on the item')

export type ItemDecision = typeof ItemDecisionSchema.infer

export const JustificationSchema = type(
  type({
    'comments?': type('string | null').describe(
      'Comment from the restaurant owner in case they rejected at least one of the items and want to type their own rejection reason',
    ),
    'reason?': type(
      "'AlreadyRefunded' | 'ItemReplaced' | 'PartialRefundRequired' | 'WasNotMissing' | 'WillRedeliver' | 'OrderWasHot' | 'OrderWasOnTime' | 'OrderWasPacked' | 'FoodWasIntact' | 'AddExtraItem' | 'Other'",
    ).describe('One of the predefined reasons'),
  }),
)
  .or('null')
  .describe('The reason of the claim rejection and optional comments from the restaurant')

export type Justification = typeof JustificationSchema.infer

export const OrderClaimRestaurantResponseSchema = type(
  type({
    'decision?': type("'Accepted' | 'Rejected' | 'PartiallyAccepted'").describe(
      'Decision on the claim',
    ),
    'items?': type(type(ItemDecisionSchema).array())
      .or('null')
      .describe('Decisions on the items of a claim'),
    'justification?': JustificationSchema.describe('Reasons why of the decision for the claim'),
  }),
)
  .or('null')
  .describe('Restaurant response for the claim')

export type OrderClaimRestaurantResponse = typeof OrderClaimRestaurantResponseSchema.infer

export const OrderClaimSchema = type({
  'affectedItems?': type(type(ItemSchema).array())
    .or('null')
    .describe('Information about the claimed items'),
  'currency?': type('string').describe('Name of currency in ISO 4217 format'),
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date when the claim will be accepted automatically in case the owner of the restaurant ignores it',
  ),
  'friendlyOrderReference?': type('string').describe('Just Eat friendly order reference'),
  'id?': type('string').describe('Claim identifier'),
  'issueType?': type("'Missing' | 'Damaged' | 'Cold' | 'LateOrder' | 'FoodNotArrived'").describe(
    'Type of claim',
  ),
  'orderId?': type('string').describe('Just Eat order identifier'),
  'resolution?': ClaimResolutionSchema.describe('Representation of the claim resolution'),
  'restaurantResponse?': OrderClaimRestaurantResponseSchema.describe(
    'Restaurant response on the claim',
  ),
  'state?': type("'Open' | 'Closed'").describe(
    'Indicates whether a decision about the claim was made',
  ),
  'submittedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when the claim was submitted'),
  'totalClaimed?': type('number').describe(
    'Total claimed money in smallest unit of relevant currency',
  ),
}).describe('Claim information')

export type OrderClaim = typeof OrderClaimSchema.infer

export const ClaimResponseSchema = OrderClaimSchema.describe('Response containing a single claim')

export type ClaimResponse = typeof ClaimResponseSchema.infer

export const ClaimsResponseSchema = type({
  'claims?': type(OrderClaimSchema).array().describe('Array with claims'),
}).describe('Response containing claims for a restaurant which match the given filter')

export type ClaimsResponse = typeof ClaimsResponseSchema.infer

export const ClientOrderStateSchema = type
  .enumerated(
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
  )
  .describe('The state of the client order')

export type ClientOrderState = typeof ClientOrderStateSchema.infer

export const CodeTypeSchema = type('0 | 1 | 2').describe('')

export type CodeType = typeof CodeTypeSchema.infer

export const CollectionActionTypeSchema = type("'REPLACE' | 'APPEND' | 'PREPEND' | 'REMOVE'")

export type CollectionActionType = typeof CollectionActionTypeSchema.infer

export const CommunicationPreferencesSchema = type({
  'marketing?': ChannelSubscriptionsWithDerivedFieldSchema.describe(
    'The marketing communication preferences.',
  ),
})

export type CommunicationPreferences = typeof CommunicationPreferencesSchema.infer

export const CommunicationTypesSchema = type("'marketing'")

export type CommunicationTypes = typeof CommunicationTypesSchema.infer

export const CompensationReasonCodeSchema = type(
  "'Unknown' | 'NotSet' | 'BeingPrepared' | 'OnItsWay' | 'Delivered'",
).describe('Compensation reason code')

export type CompensationReasonCode = typeof CompensationReasonCodeSchema.infer

export const CompensationReasonSchema = type({
  'code?': CompensationReasonCodeSchema.describe('Compensation reason code'),
  'comments?': type('string | null').describe('Additional comments'),
  'description?': type('string | null').describe('Additional description'),
  '+': 'reject',
})

export type CompensationReason = typeof CompensationReasonSchema.infer

export const MarketingErrorSchema = type({
  'description?': type('string').describe(
    'Specific details about the error that may assist the you in resolving the issue',
  ),
  'errorCode?': type('string').describe(
    'A value that helps identify this response back to logs, so we can easily find this specific fault',
  ),
  '+': 'reject',
})

export type MarketingError = typeof MarketingErrorSchema.infer

export const MarketingErrorResponseSchema = type({
  'errors?': type(type(MarketingErrorSchema).array())
    .or('null')
    .describe('Underlying errors associated with the error'),
  'faultId?': type('string').describe(
    'A value that helps identify this response back to logs, so we can easily find this specific fault',
  ),
  'message?': type('string').describe(
    'Specific details about the error that may assist the you in resolving the issue',
  ),
  '+': 'reject',
})

export type MarketingErrorResponse = typeof MarketingErrorResponseSchema.infer

export const ConflictMarketingResponseSchema =
  MarketingErrorResponseSchema.describe('409 Conflict Returned')

export type ConflictMarketingResponse = typeof ConflictMarketingResponseSchema.infer

export const ConnectTokenRequestSchema = type({
  'acr_values?': type('string').describe(
    'Allows passing in additional authentication related information for the `password` grant type - the following  are special proprietary `acr_values`:\n- `idp:name_of_idp` bypasses the login/home realm screen and forwards the user directly to the selected identity provider (if allowed per client configuration)\n- `tenant:name_of_tenant` can be used to pass a tenant name to the token endpoint',
  ),
  client_id: type('string').describe('client identifier'),
  'client_secret?': type('string').describe(
    'The client secret - either in the post body, or as a basic authentication header.',
  ),
  'code?': type('string').describe(
    'The authorization code (required for `authorization_code` grant type)',
  ),
  'code_verifier?': type('string').describe('PKCE proof key'),
  'device_code?': type('string').describe(
    'The device code (required for `urn:ietf:params:oauth:grant-type:device_code` grant type)',
  ),
  grant_type: type(
    "'authorization_code' | 'client_credentials' | 'password' | 'refresh_token' | 'urn:ietf:params:oauth:grant-type:device_code'",
  ).describe('The grant type which determines the type of flow. A custom value is also allowed.'),
  'password?': type('string').describe(
    'Resource owner password (required for `password` grant type)',
  ),
  'redirect_uri?': type('string').describe('Required for the `authorization_code` grant type'),
  'refresh_token?': type('string').describe(
    'The refresh token (required for `refresh_token` grant type)',
  ),
  'scope?': type('string').describe(
    'One or more registered scopes. If not specified, a token for all explicitly  allowed scopes will be issued.',
  ),
  'username?': type('string').describe(
    'Resource owner username (required for `password` grant type)',
  ),
})

export type ConnectTokenRequest = typeof ConnectTokenRequestSchema.infer

export const ConnectTokenResponseSchema = type({
  'access_token?': type('string').describe(
    'The access token. This is a JSON web token (JWT) encoded as Base64 URL-encoding. This is returned if the `response_type` included `token`.',
  ),
  'expires_in?': type('number.integer').describe(
    'The number of seconds until the access token expires.',
  ),
  'id_token?': type('string').describe(
    'An ID token. This is a JSON web token (JWT) encoded as Base64 URL-encoding. \nThis is returned if the `response_type` included `id_token`.',
  ),
  'scope?': type('string').describe('The original scopes you provided.'),
  'token_type?': type('string').describe(
    'This is always `bearer`, and is returned only  when `token` is specified as a `response_type`.',
  ),
})

export type ConnectTokenResponse = typeof ConnectTokenResponseSchema.infer

export const ConsumerMarketingPreferenceSchema = type(
  type({
    'channelName?': type("'Email' | 'Push' | 'Sms'").describe('The channel name.'),
    'dateUpdated?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date of the marketing preference change'),
    'isSubscribed?': type('boolean').describe('Should the channel be subscribed to?'),
  }),
).array()

export type ConsumerMarketingPreference = typeof ConsumerMarketingPreferenceSchema.infer

export const ConsumerCreateSchema = type({
  emailAddress: type('string.email')
    .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
    .describe("The consumer's email address"),
  firstName: type('string')
    .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
    .describe("The consumer's first name"),
  lastName: type('string')
    .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
    .describe("The consumer's last name"),
  'marketingPreferences?': ConsumerMarketingPreferenceSchema.describe(
    'The selected marketing preferences for the consumer',
  ),
  'password?': type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
    .describe("The consumer's password"),
  'registrationSource?': type("'Native' | 'Guest'").describe(
    'The registration source of the consumer. Australia and New Zealand only support Guest',
  ),
})

export type ConsumerCreate = typeof ConsumerCreateSchema.infer

export const ConsumerCreateResponseSchema = type({
  token: type('string').describe('The One Time Access Code (OTAC)'),
  type: type("'otac'").describe(
    'The type of token. At the moment, this will only ever be a One Time Access Code (OTAC)\n',
  ),
})

export type ConsumerCreateResponse = typeof ConsumerCreateResponseSchema.infer

export const ConsumerErrorResponseSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'codeText?': 'string',
})

export type ConsumerErrorResponse = typeof ConsumerErrorResponseSchema.infer

export const ConsumerSegmentSchema = type("'All' | 'NewToRestaurant'")

export type ConsumerSegment = typeof ConsumerSegmentSchema.infer

export const ConsumerOfferTypeSchema = type("'Percent' | 'FreeItem' | 'Bogof' | 'StampCard'")

export type ConsumerOfferType = typeof ConsumerOfferTypeSchema.infer

export const ConsumerOffersPrioritySchema = type({
  type: type("'Exclusive' | 'Stackable' | 'Universal'").describe(
    'All offers are evaluated based on type and priority value in descending order.\nUniversal offers are always executed. Exclusive offers are evaluated after Universal offers, the first Exclusive offer triggered will return effects\nIf an Exclusive offer is triggered, the Stackable offers will be skipped.',
  ),
  value: type('number').describe(
    'The offers are evaluated based on priority in descending order. The first triggered will return effects',
  ),
  '+': 'reject',
})

export type ConsumerOffersPriority = typeof ConsumerOffersPrioritySchema.infer

export const ConsumerOffersProductCategorySchema = type({
  categoryId: type('string').describe('The unique identifier of the product category.'),
  'categoryName?': type('string').describe('The name of the product category.'),
  'preferableModifierIds?': type('string[] | null').describe(
    'The collection of preselected modifiers for the items in category.',
  ),
  '+': 'reject',
})

export type ConsumerOffersProductCategory = typeof ConsumerOffersProductCategorySchema.infer

export const ConsumerOffersProductSchema = type({
  id: type('string').describe('The unique identifier of the product.'),
  'preferableModifierIds?': type('string[] | null').describe(
    'The collection of preselected modifiers for the item.',
  ),
  'showModifiersSelectionDialog?': type('boolean').describe(
    'Determinate if modifiers selection dialogue will be shown to customer.',
  ),
  '+': 'reject',
})

export type ConsumerOffersProduct = typeof ConsumerOffersProductSchema.infer

export const ConsumerOfferQualifyingConditionsSchema = type({
  'minimumOrderValue?': type('number | null').describe(
    'The minimum order value required to be eligible for the Offer in smallest unit of relevant currency.',
  ),
  'qualifyingProductCategories?': type(
    type(type(ConsumerOffersProductCategorySchema).array()).and(type('unknown[] >= 1')),
  )
    .or('null')
    .describe(
      'One of the products from category needed to be included in the basket to make offer applicable',
    ),
  'qualifyingProducts?': type(
    type(type(ConsumerOffersProductSchema).array()).and(type('unknown[] >= 1')),
  )
    .or('null')
    .describe('One of those products needed to be included in the basket to make offer applicable'),
  '+': 'reject',
})

export type ConsumerOfferQualifyingConditions = typeof ConsumerOfferQualifyingConditionsSchema.infer

export const ConsumerOfferSchema = type({
  'campaignId?': type('string | null').describe('The unique identifier of the offer campaign.'),
  consumerSegment: ConsumerSegmentSchema.describe('Consumer Segment to which offer applies'),
  offerId: type('string').describe('The unique identifier of the offer.'),
  offerType: ConsumerOfferTypeSchema.describe('The type of the offer.'),
  priority: ConsumerOffersPrioritySchema.describe(
    'The offers priority dictates the order and combination approach when multiple offers are executed together.',
  ),
  'qualifyingConditions?': type(ConsumerOfferQualifyingConditionsSchema)
    .or('null')
    .describe('Conditions that must be met in order to get the offer.'),
  restaurantId: type('string').describe(
    'The unique identifier of the restaurant providing the offers.',
  ),
  '+': 'reject',
})

export type ConsumerOffer = typeof ConsumerOfferSchema.infer

export const ConsumerOfferNotificationSchema = type({
  'campaignId?': type('string | null').describe('The unique identifier of the offer campaign.'),
  consumerSegment: ConsumerSegmentSchema.describe('Consumer Segment to which offer applies'),
  'description?': type('string | null').describe('The description of the offer.'),
  offerId: type('string').describe('The unique identifier of the offer.'),
  offerType: ConsumerOfferTypeSchema.describe('The type of the offer.'),
  restaurantId: type('string').describe(
    'The unique identifier of the restaurant providing the offers.',
  ),
})

export type ConsumerOfferNotification = typeof ConsumerOfferNotificationSchema.infer

export const ConsumerOfferPromptSchema = type({
  'description?': type('string').describe(
    'The description of offer to show in prompt for customer',
  ),
  'header?': type('string | null').describe('The header to show in prompt for customer'),
  'title?': type('string').describe('The title to show in prompt for customer'),
  '+': 'reject',
})

export type ConsumerOfferPrompt = typeof ConsumerOfferPromptSchema.infer

export const ConsumerOfferStampCardDiscountSchema = type({
  discountCode: type('string').describe(
    'The unique code of the discount, acts as a lock object at payment stage',
  ),
  discountValue: type('number').describe(
    'The discount value in smallest unit of relevant currency.',
  ),
  '+': 'reject',
})

export type ConsumerOfferStampCardDiscount = typeof ConsumerOfferStampCardDiscountSchema.infer

export const ConsumerOfferBogofSchema = type(ConsumerOfferSchema).and(
  type({
    'productCategories?': type(
      type(type(ConsumerOffersProductCategorySchema).array()).and(type('unknown[] >= 1')),
    )
      .or('null')
      .describe(
        'One of the products from category needed to be included in the basket to make offer applicable.\nThe second occurrence of such product gets 100% discount',
      ),
    products: type(type(ConsumerOffersProductSchema).array())
      .and(type('unknown[] >= 1'))
      .describe(
        'One of those products needed to be included in the basket to make offer applicable.\nThe second occurrence of such product gets 100% discount',
      ),
    prompt: ConsumerOfferPromptSchema.describe('A prompt displayed to consumer'),
    '+': 'reject',
  }),
)

export type ConsumerOfferBogof = typeof ConsumerOfferBogofSchema.infer

export const ConsumerOfferFreeItemSchema = type(ConsumerOfferSchema).and(
  type({
    freeProduct: ConsumerOffersProductSchema.describe(
      'The product that gets 100% discount applied [Deprecated - use freeProducts instead]',
    ),
    'freeProducts?': type(type(ConsumerOffersProductSchema).array())
      .and(type('unknown[] >= 1'))
      .describe('One or more of those products gets 100% discount applied'),
    'maximumRedemptions?': type('number >= 1').describe(
      'The maximum number of discounted items for this offer',
    ),
    prompt: ConsumerOfferPromptSchema.describe('A prompt displayed to consumer'),
    qualifyingProducts: type(type(ConsumerOffersProductSchema).array())
      .and(type('unknown[] >= 1'))
      .describe(
        'One of those products needed to be included in the collection of products to make offer applicable [Deprecated - use `qualifyingConditions` instead]',
      ),
    '+': 'reject',
  }),
)

export type ConsumerOfferFreeItem = typeof ConsumerOfferFreeItemSchema.infer

export const ConsumerOfferPercentSchema = type(ConsumerOfferSchema).and(
  type({
    amount: type('number').describe('The percentage value discount'),
    'qualifyingValue?': type('number | null').describe(
      'The minimum order value required to be eligible for the Offer in smallest unit of relevant currency. [Deprecated - use `qualifyingConditions` instead]',
    ),
    '+': 'reject',
  }),
)

export type ConsumerOfferPercent = typeof ConsumerOfferPercentSchema.infer

export const ConsumerOfferStampCardSchema = type(ConsumerOfferSchema).and(
  type({
    discounts: type(ConsumerOfferStampCardDiscountSchema)
      .array()
      .describe('The list of completed stamp card discounts'),
    '+': 'reject',
  }),
)

export type ConsumerOfferStampCard = typeof ConsumerOfferStampCardSchema.infer

export const ConsumerOffersBasketItemSchema = type({
  'productId?': type('string | null').describe('The `ProductId` of basket item.'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'The quantity of basket item.',
  ),
  '+': 'reject',
})

export type ConsumerOffersBasketItem = typeof ConsumerOffersBasketItemSchema.infer

export const ConsumerOffersBasketSchema = type({
  'basketItems?': type(type(ConsumerOffersBasketItemSchema).array())
    .or('null')
    .describe('The collection of the basket items.'),
  '+': 'reject',
})

export type ConsumerOffersBasket = typeof ConsumerOffersBasketSchema.infer

export const ConsumerOffersNotificationsRequestSchema = type({
  'applicableDateTimeUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "Overrides the current time for determining whether offers are active.\nEnables offers to be returned that have become\ninactive after the order was added to a consumer's basket.",
    ),
  restaurantIds: type('string[]')
    .and(type('11 <= unknown[] <= 150'))
    .describe(
      'The identifiers of the restaurants. Allows offers to be returned for many restaurants.',
    ),
  '+': 'reject',
})

export type ConsumerOffersNotificationsRequest =
  typeof ConsumerOffersNotificationsRequestSchema.infer

export const ConsumerOffersNotificationsResponseSchema = type({
  'offerNotifications?': type(ConsumerOfferNotificationSchema)
    .array()
    .describe(
      'Provide consumer offer notifications for given restaurants, containing offer description but not exact details like discount etc.',
    ),
}).describe('Holder of Consumer Offer Notifications')

export type ConsumerOffersNotificationsResponse =
  typeof ConsumerOffersNotificationsResponseSchema.infer

export const ConsumerOffersRequestSchema = type({
  'applicableDateTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Overrides the current time for determining whether offers are active.\nEnables offers to be returned that for the time in future (e.g. Pre-order)',
  ),
  'consumerId?': type('string | null').describe('Global Consumer Id'),
  consumerOffersBasket: ConsumerOffersBasketSchema.describe('The consumer basket content'),
  restaurantId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The identifier of the restaurant.'),
  '+': 'reject',
})

export type ConsumerOffersRequest = typeof ConsumerOffersRequestSchema.infer

export const ConsumerOffersResponseSchema = type({
  'offers?': type(
    type(
      type(
        type(type(ConsumerOfferFreeItemSchema).and({ offerType: "'FreeItem'" })).or(
          type(ConsumerOfferPercentSchema).and({ offerType: "'Percent'" }),
        ),
      ).or(type(ConsumerOfferStampCardSchema).and({ offerType: "'StampCard'" })),
    ).or(type(ConsumerOfferBogofSchema).and({ offerType: "'Bogof'" })),
  )
    .array()
    .describe(
      'Provide applicable consumer offers based on provided `restaurantId` and basket content.',
    ),
}).describe('Holder of consumer offers')

export type ConsumerOffersResponse = typeof ConsumerOffersResponseSchema.infer

export const ConsumerOrderGeopositionSchema = type({
  'latitude?': type('number').describe('The latitude.'),
  'longitude?': type('number').describe('The longitude.'),
}).describe('A geoposition.')

export type ConsumerOrderGeoposition = typeof ConsumerOrderGeopositionSchema.infer

export const ConsumerOrderAddressSchema = type({
  'addressLines?': type('string[]').describe('The lines of the address.'),
  'city?': type('string').describe('The city or town.'),
  'countryCode?': type('string').describe('The ISO 3166-1 alpha-2 country code.'),
  'locality?': type('string').describe('The locality, such as a district or suburb, if any.'),
  'location?': ConsumerOrderGeopositionSchema,
  'postalCode?': type('string').describe('The postal code.'),
  'region?': type('string').describe('The region, such as a county, province or state.'),
}).describe('A postal address.')

export type ConsumerOrderAddress = typeof ConsumerOrderAddressSchema.infer

export const ConsumerOrderApplicationInfoSchema = type({
  'clientIdentifier?': type('string').describe(
    'The client identifier associated with the order, if any, such as a device Id or IP address.',
  ),
  'feature?': type('string').describe('The name of the Just Eat feature that placed the order.'),
  'name?': type('string').describe('The name of the application that placed the order.'),
  'userAgent?': type('string').describe('The User Agent of the client that placed the order.'),
  'version?': type('string').describe('The version of the application that placed the order.'),
}).describe('Information about an application used to place an order.')

export type ConsumerOrderApplicationInfo = typeof ConsumerOrderApplicationInfoSchema.infer

export const ConsumerOrderBulkDiscountSchema = type({
  'amount?': type('number').describe('The amount of the bulk discount.'),
  'name?': type('string').describe('The name of the bulk discount.'),
  'productTypeId?': type('string').describe('The Id of the product type the discount applies to.'),
}).describe('A bulk discount.')

export type ConsumerOrderBulkDiscount = typeof ConsumerOrderBulkDiscountSchema.infer

export const ConsumerOrderDiscountSchema = type({
  'amount?': type('number').describe('The amount of the discount.'),
  'name?': type('string').describe('The name of the discount.'),
}).describe('A discount.')

export type ConsumerOrderDiscount = typeof ConsumerOrderDiscountSchema.infer

export const ConsumerOrderMealAccessorySchema = type({
  'accessoryId?': type('string').describe('The accessory Id.'),
  'name?': type('string').describe('The name of the accessory.'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The quantity of the accessory.',
  ),
  'unitPrice?': type('number').describe('The unit price of the accessory.'),
}).describe('An accessory for a meal.')

export type ConsumerOrderMealAccessory = typeof ConsumerOrderMealAccessorySchema.infer

export const ConsumerOrderMealPartSchema = type({
  'groupId?': type('string').describe('The group Id.'),
  'mealPartId?': type('string').describe('The meal part Id.'),
  'name?': type('string').describe('The name of the meal part.'),
  'optionalAccessories?': type(ConsumerOrderMealAccessorySchema)
    .array()
    .describe('The optional meal part accessories, if any.'),
  'requiredAccessories?': type(ConsumerOrderMealAccessorySchema)
    .array()
    .describe('The required meal part accessories, if any.'),
  'synonym?': type('string').describe('The synonym of the meal part.'),
}).describe('A part of a meal.')

export type ConsumerOrderMealPart = typeof ConsumerOrderMealPartSchema.infer

export const ConsumerOrderBasketItemSchema = type({
  'bulkDiscounts?': type(ConsumerOrderBulkDiscountSchema)
    .array()
    .describe('The bulk discounts, if any.'),
  'combinedPrice?': type('number').describe(
    'The combined price for the item, including any accessories and/or discounts.',
  ),
  'description?': type('string').describe('The description for the item.'),
  'discounts?': type(ConsumerOrderDiscountSchema).array().describe('The discounts, if any.'),
  'name?': type('string').describe('The name of the item.'),
  'optionalAccessories?': type(ConsumerOrderMealAccessorySchema)
    .array()
    .describe('The optional meal part accessories, if any.'),
  'parts?': type(ConsumerOrderMealPartSchema).array().describe('The parts of the meal, if any.'),
  'productId?': type('string').describe('The product Id.'),
  'requiredAccessories?': type(ConsumerOrderMealAccessorySchema)
    .array()
    .describe('The required meal part accessories, if any.'),
  'synonym?': type('string').describe('The synonym of the item.'),
  'unitPrice?': type('number').describe('The unit price for the item.'),
}).describe('An item in a basket.')

export type ConsumerOrderBasketItem = typeof ConsumerOrderBasketItemSchema.infer

export const ConsumerOrderOfferSchema = type({
  'id?': type('string').describe('The offer Id.'),
  'offerAmount?': type('number').describe('The value of the offer.'),
  'offerType?': type('string').describe('The type of the offer.'),
  'qualifyingValue?': type('number').describe('The qualifying value for the offer.'),
}).describe('An offer applied to a basket.')

export type ConsumerOrderOffer = typeof ConsumerOrderOfferSchema.infer

export const ConsumerOrderBasketSummaryItemSchema = scope({
  ConsumerOrderMealAccessorySchema: ConsumerOrderMealAccessorySchema,
  ConsumerOrderBasketSummaryItemSchema: [
    {
      'accessories?': [
        'ConsumerOrderMealAccessorySchema[]',
        '@',
        'The accessories in the basket summary item.',
      ],
      'id?': ['string', '@', 'The Id of the item, such as a product Id or meal part Id.'],
      'items?': [
        'ConsumerOrderBasketSummaryItemSchema[]',
        '@',
        'The items in the basket summary item.',
      ],
      'name?': ['string', '@', 'The name of the item.'],
      'price?': ['number', '@', 'The price of the item for the associated quantity.'],
      'quantity?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The quantity of the item.',
      ],
      'synonym?': ['string', '@', 'The synonym of the item.'],
      'unitPrice?': ['number', '@', 'The unit price of the item.'],
    },
    '@',
    'A summarised item in a basket.',
  ],
}).export().ConsumerOrderBasketSummaryItemSchema

export type ConsumerOrderBasketSummaryItem = typeof ConsumerOrderBasketSummaryItemSchema.infer

export const ConsumerOrderBasketSummarySchema = type({
  'items?': type(ConsumerOrderBasketSummaryItemSchema)
    .array()
    .describe('The items in the basket summary.'),
}).describe('A summary of the items in the basket for an order.')

export type ConsumerOrderBasketSummary = typeof ConsumerOrderBasketSummarySchema.infer

export const ConsumerOrderTipItemSchema = type({
  'amount?': type('number').describe('The cash value of the tip.'),
  'name?': type('string').describe('The name of the type of the tip.'),
  'value?': type('number').describe(
    'The value of the tip relative to its type, such as the percentage.',
  ),
}).describe('A tip.')

export type ConsumerOrderTipItem = typeof ConsumerOrderTipItemSchema.infer

export const ConsumerOrderBasketInfoSchema = type({
  'currencyCode?': type('string').describe(
    'The ISO-4217 currency code associated with the basket.',
  ),
  'discounts?': type({ '[string]': 'number' }).describe(
    'The discounts applied to the basket, if any.',
  ),
  'fees?': type({ '[string]': 'number' }).describe('The fees applied to the basket, if any.'),
  'items?': type(ConsumerOrderBasketItemSchema).array().describe('The items in the basket.'),
  'metadata?': type({ '[string]': 'string' }).describe('Arbitrary metadata about the basket.'),
  'offers?': type(ConsumerOrderOfferSchema)
    .array()
    .describe('The offer discounts applied to the basket.'),
  'subtotal?': type('number').describe('The subtotal for the basket before any discounts or fees.'),
  'summary?': ConsumerOrderBasketSummarySchema,
  'tips?': type({ '[string]': ConsumerOrderTipItemSchema }).describe(
    'The tips associated with the basket.',
  ),
  'total?': type('number').describe('The total value of the basket.'),
}).describe('Information about the items in the basket for an order.')

export type ConsumerOrderBasketInfo = typeof ConsumerOrderBasketInfoSchema.infer

export const ConsumerOrderConsumerInfoSchema = type({
  'contactNumber?': type('string').describe("The consumer's contact number."),
  'deliveryAddress?': ConsumerOrderAddressSchema,
  'email?': type('string').describe("The consumer's email address."),
  'id?': type('string').describe('The consumer Id.'),
  'name?': type('string').describe("The consumer's name."),
  'timeZone?': type('string').describe('The IANA time zone Id the consumer is located in.'),
}).describe('Information about a consumer.')

export type ConsumerOrderConsumerInfo = typeof ConsumerOrderConsumerInfoSchema.infer

export const ConsumerOrderConsumerReviewSchema = type({
  'comments?': type('string').describe('Any comments left by the consumer in the review.'),
  'scores?': type({ '[string]': 'number' }).describe(
    'The scores given for the scored attributes of the review by the consumer.',
  ),
}).describe("A consumer's review of an order.")

export type ConsumerOrderConsumerReview = typeof ConsumerOrderConsumerReviewSchema.infer

export const ConsumerOrderCuisineInfoSchema = type({
  'id?': type('string').describe('The Id of the cuisine.'),
  'name?': type('string').describe('The name of the cuisine.'),
  'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ranking for the cuisine.',
  ),
}).describe('Information about a restaurant cuisine.')

export type ConsumerOrderCuisineInfo = typeof ConsumerOrderCuisineInfoSchema.infer

export const ConsumerOrderDateTimeRangeSchema = type({
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end of the range.'),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start of the range.'),
}).describe('A range of date and time values.')

export type ConsumerOrderDateTimeRange = typeof ConsumerOrderDateTimeRangeSchema.infer

export const ConsumerOrderLinkSchema = type({
  'href?': type('string').describe('The URL of the link.'),
  'templated?': type('boolean').describe('A value indicating whether the URL is templated.'),
}).describe('A link to an API resource.')

export type ConsumerOrderLink = typeof ConsumerOrderLinkSchema.infer

export const ConsumerOrderErrorResponseSchema = type({
  '_links?': type({ '[string]': ConsumerOrderLinkSchema }).describe(
    'The links information, if any.',
  ),
  'detail?': type({}).describe('The optional error detail.'),
  'errorCode?': type('string').describe('The API error code, if any.'),
  'errorId?': type('string').describe('The error Id.'),
  'fingerprint?': type('string').describe('The error fingerprint, if available.'),
  'message?': type('string').describe('The error message.'),
  'requestId?': type('string').describe('The request Id, if available.'),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the error.'),
  'version?': type('string').describe('The version of the API that generated the error.'),
}).describe('An error response.')

export type ConsumerOrderErrorResponse = typeof ConsumerOrderErrorResponseSchema.infer

export const ConsumerOrderImageSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'The optional height of the image, in pixels.',
  ),
  'imageType?': type('string').describe('The type of the image, such as a logo.'),
  'uri?': type('string').describe('The URI of the image.'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'The optional width of the image, in pixels.',
  ),
}).describe('An image.')

export type ConsumerOrderImage = typeof ConsumerOrderImageSchema.infer

export const ConsumerOrderOrderInfoSchema = type({
  'canReorder?': type('boolean').describe(
    'A value indicating whether the order can be re-ordered.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the order was created.'),
  'isAsap?': type('boolean').describe(
    'A value indicating whether the order should be fulfilled as soon as possible.',
  ),
  'isForDelivery?': type('boolean').describe(
    'A value indicating whether the order is for delivery.',
  ),
  'notes?': type({ '[string]': 'string' }).describe(
    'Any notes associated with the order given by the consumer.',
  ),
}).describe('Additional information about an order.')

export type ConsumerOrderOrderInfo = typeof ConsumerOrderOrderInfoSchema.infer

export const ConsumerOrderPaymentItemSchema = type({
  'cardType?': type('string').describe('The card type, such as VISA, if used.'),
  'deferredFee?': type('number').describe('The deferred fee value, if any.'),
  'fee?': type('number').describe('The payment fee, if any.'),
  'lastCardDigits?': type('string').describe('The last digits of a payment card, if used.'),
  'paymentMethod?': type(
    "'None' | 'Cash' | 'Card' | 'AccountCredit' | 'Voucher' | 'PayPal' | 'Interac' | 'ApplePay'",
  ).describe('The payment method, such as cash or card.'),
  'pspName?': type('string').describe('The name of the Payment Service Provider, if any.'),
  'transactionReference?': type('string').describe('The transaction reference, if any.'),
  'value?': type('number').describe('The payment value.'),
  'voucherCode?': type('string').describe('The voucher code used, if any.'),
}).describe('An individual payment.')

export type ConsumerOrderPaymentItem = typeof ConsumerOrderPaymentItemSchema.infer

export const ConsumerOrderTaxItemSchema = type({
  'name?': type('string').describe('The name of the tax.'),
  'rate?': type('number').describe('The tax rate.'),
  'value?': type('number').describe('The value of the tax due.'),
}).describe('A tax item.')

export type ConsumerOrderTaxItem = typeof ConsumerOrderTaxItemSchema.infer

export const ConsumerOrderTotalsSchema = type({
  'accountCredits?': type('number').describe(
    'The total amount of account credit(s) applied to the order.',
  ),
  'complimentary?': type('number').describe(
    'The total amount of promotional credit(s) applied to the order.',
  ),
  'discounts?': type('number').describe('The total amount of discount(s) applied to the order.'),
  'fees?': type('number').describe('The total amount of fees applied to the order.'),
  'subtotal?': type('number').describe('The subtotal for the order.'),
  'taxes?': type('number').describe('The total amount of taxes applied to the order.'),
  'tips?': type('number').describe('The total amount of tips applied to the order.'),
  'totalPaid?': type('number').describe(
    'The total paid for the order, after taking into account credit, vouchers etc.',
  ),
  'totalToPay?': type('number').describe('The total to pay for the order.'),
  'vouchers?': type('number').describe('The total amount of any voucher(s) applied to the order.'),
}).describe('A class containing payment totals.')

export type ConsumerOrderTotals = typeof ConsumerOrderTotalsSchema.infer

export const ConsumerOrderPaymentInfoSchema = type({
  'currencyCode?': type('string').describe(
    'The ISO-4217 currency code associated with the payment.',
  ),
  'fees?': type({ '[string]': 'number' }).describe('The amount of fees applied to the order.'),
  'paidAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the order was paid for, if known.'),
  'payments?': type(ConsumerOrderPaymentItemSchema).array().describe('The individual payment(s).'),
  'taxes?': type({ '[string]': ConsumerOrderTaxItemSchema }).describe(
    'The taxes applied to the order.',
  ),
  'totals?': ConsumerOrderTotalsSchema,
}).describe('Information about a payment.')

export type ConsumerOrderPaymentInfo = typeof ConsumerOrderPaymentInfoSchema.infer

export const ConsumerOrderRestaurantCapabilitySchema = type({
  'isCapable?': type('boolean').describe(
    'A value indicating whether the restaurant is capable of fulfilling the capability.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe('Arbitrary metadata about the capability.'),
  'name?': type('string').describe('The name of the capability.'),
}).describe('A capability of a restaurant.')

export type ConsumerOrderRestaurantCapability = typeof ConsumerOrderRestaurantCapabilitySchema.infer

export const ConsumerOrderRestaurantInfoSchema = type({
  'capabilities?': type({ '[string]': ConsumerOrderRestaurantCapabilitySchema }).describe(
    'The capabilities of the restaurant.',
  ),
  'contactNumber?': type('string').describe('The contact telephone number for the restaurant.'),
  'cuisines?': type(ConsumerOrderCuisineInfoSchema)
    .array()
    .describe('The cuisines associated with the restaurant.'),
  'displayName?': type('string').describe('The display name of the restaurant.'),
  'id?': type('string').describe('The Id of the restaurant.'),
  'images?': type({ '[string]': ConsumerOrderImageSchema }).describe(
    'The images associated with the restaurant.',
  ),
  'isClosed?': type('boolean').describe(
    'A value indicating whether the restaurant is currently closed.',
  ),
  'isOffline?': type('boolean').describe(
    'A value indicating whether the restaurant is currently offline.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe('Arbitrary metadata about the restaurant.'),
  'nextClosesAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the restaurant next closes, if open.'),
  'nextOpensAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the restaurant next opens, if closed.'),
  'postalAddress?': ConsumerOrderAddressSchema,
  'seoName?': type('string').describe('The SEO name of the restaurant.'),
  'timeZone?': type('string').describe('IANA time zone Id the restaurant is located in.'),
}).describe('Information about a restaurant.')

export type ConsumerOrderRestaurantInfo = typeof ConsumerOrderRestaurantInfoSchema.infer

export const ConsumerOrderReviewInfoSchema = type({
  'averageScore?': type('number | null').describe(
    'The average score for the attributes of the review.',
  ),
  'canReview?': type('boolean').describe('A value indicating whether the order can be reviewed.'),
  'comments?': type('string').describe('Any comments left by the consumer in the review.'),
  'isReviewed?': type('boolean').describe(
    'A value indicating whether the order has been reviewed.',
  ),
  'maximumScore?': type('number').describe(
    'The maximum score that can be given to an attribute of the review.',
  ),
  'ratingCode?': type('string').describe('The rating code for the review.'),
  'scores?': type({ '[string]': 'number' }).describe(
    'The scores given for the scored attributes of the review.',
  ),
}).describe('Information about the review for an order.')

export type ConsumerOrderReviewInfo = typeof ConsumerOrderReviewInfoSchema.infer

export const ConsumerOrderStatusHistoryItemSchema = type({
  'confidence?': type('string').describe('The confidence level of the status.'),
  'dueDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The due date at the date and time associated with the timestamp, if any.'),
  'reason?': type('string').describe(
    "The reason for the order's status, if known.\nIf your client does not understand this reason, assume that it has no value.",
  ),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp associated with this order status.'),
  'value?': type('string').describe(
    'The order status at the date and time associated with the timestamp.',
  ),
}).describe('Information about the status of an order at a specific point in time.')

export type ConsumerOrderStatusHistoryItem = typeof ConsumerOrderStatusHistoryItemSchema.infer

export const ConsumerOrderStatusNotificationsInfoSchema = type({
  'channelKey?': type('string').describe(
    'The key for the status updates notification channel, if any.',
  ),
  'channelName?': type('string').describe('The name of the status updates notification channel.'),
  'providerName?': type('string').describe(
    'The name of the status updates notification provider, such as PubNub.',
  ),
}).describe('Status updates notification information for an order.')

export type ConsumerOrderStatusNotificationsInfo =
  typeof ConsumerOrderStatusNotificationsInfoSchema.infer

export const ConsumerOrderTrackingInfoSchema = type({
  'channelKey?': type('string').describe('The key for the tracking channel, if any.'),
  'channelName?': type('string').describe('The name of the tracking channel.'),
  'providerName?': type('string').describe('The name of the tracking provider, such as PubNub.'),
}).describe('Tracking information for an order.')

export type ConsumerOrderTrackingInfo = typeof ConsumerOrderTrackingInfoSchema.infer

export const ConsumerOrderUpcomingStatusItemSchema = type({
  'sortOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sort order of the upcoming status.',
  ),
  'value?': type('string').describe('The upcoming status for the order.'),
}).describe('Information about an upcoming status an order is expected to reach.')

export type ConsumerOrderUpcomingStatusItem = typeof ConsumerOrderUpcomingStatusItemSchema.infer

export const ConsumerOrderStatusInfoSchema = type({
  'confidence?': type('string').describe("The confidence level of the order's status."),
  'currentDueDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The current due date of the order, if any.'),
  'delay?': type('string').describe('How delayed the order is.'),
  'estimatedCompletion?': ConsumerOrderDateTimeRangeSchema,
  'expectPreorderNotificationAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the restaurant is expected to accept a preorder, if any.'),
  'finishedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the order was finished, if completed successfully.'),
  'history?': type(ConsumerOrderStatusHistoryItemSchema)
    .array()
    .describe("The history of the order's statuses, if available."),
  'initialDueDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The initial due date of the order, if any.'),
  'isActive?': type('boolean').describe(
    'A value indicating whether the status of the order may change further.',
  ),
  'isDelayed?': type('boolean').describe('A value indicating whether the order is delayed.'),
  'isDueDateDynamic?': type('boolean').describe(
    'A value indicating whether the current due date was determined\ndynamically, for example from the current location of a delivery driver.',
  ),
  'isRecent?': type('boolean').describe('A value indicating whether the order is a recent order.'),
  'notifications?': ConsumerOrderStatusNotificationsInfoSchema,
  'statusReason?': type('string').describe(
    'The reason for the status of the order, if known.\nIf your client does not understand this status reason, assume that it has no value.',
  ),
  'timeZone?': type('string').describe('IANA time zone Id associated with the order.'),
  'tracking?': ConsumerOrderTrackingInfoSchema,
  'upcoming?': type(ConsumerOrderUpcomingStatusItemSchema)
    .array()
    .describe('The expected upcoming order statuses for the order, if known.'),
  'value?': type('string').describe('The current status of the order.'),
}).describe('Information about the status of an order.')

export type ConsumerOrderStatusInfo = typeof ConsumerOrderStatusInfoSchema.infer

export const ConsumerOrderOrderSchema = type({
  '_links?': type({ '[string]': ConsumerOrderLinkSchema }).describe(
    'The links information, if any.',
  ),
  'application?': ConsumerOrderApplicationInfoSchema,
  'basket?': ConsumerOrderBasketInfoSchema,
  'consumer?': ConsumerOrderConsumerInfoSchema,
  'friendlyId?': type('string').describe('The friendly order Id.'),
  'id?': type('string').describe('The Id of the order.'),
  'information?': ConsumerOrderOrderInfoSchema,
  'metadata?': type({ '[string]': 'string' }).describe('Arbitrary metadata about the order.'),
  'payment?': ConsumerOrderPaymentInfoSchema,
  'restaurant?': ConsumerOrderRestaurantInfoSchema,
  'review?': ConsumerOrderReviewInfoSchema,
  'status?': ConsumerOrderStatusInfoSchema,
  'tenant?': type('string').describe('The tenant associated with the order.'),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC timestamp of the date and time that the response was generated at.'),
}).describe('An order.')

export type ConsumerOrderOrder = typeof ConsumerOrderOrderSchema.infer

export const ConsumerOrderPaginationInfoSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current number of results.'),
  'links?': type({ '[string]': ConsumerOrderLinkSchema }).describe('The pagination links.'),
  'token?': type('string').describe('The pagination token for the next page of results, if any.'),
  'total?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The total number of results, if known.'),
}).describe('Pagination information for a request.')

export type ConsumerOrderPaginationInfo = typeof ConsumerOrderPaginationInfoSchema.infer

export const ConsumerOrderOrderHistorySchema = type({
  '_links?': type({ '[string]': ConsumerOrderLinkSchema }).describe(
    'The links information, if any.',
  ),
  '_pagination?': ConsumerOrderPaginationInfoSchema,
  'consumerId?': type('string').describe('The Id of the consumer.'),
  'orders?': type(ConsumerOrderOrderSchema).array().describe("The consumer's orders."),
  'tenant?': type('string').describe('The tenant associated with the consumer.'),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC timestamp of the date and time that the response was generated at.'),
}).describe('The order history of a consumer.')

export type ConsumerOrderOrderHistory = typeof ConsumerOrderOrderHistorySchema.infer

export const ConsumerOrderOrderStatusSchema = type({
  'consumerId?': type('string').describe('The Id of consumer associated with the order.'),
  'id?': type('string').describe('The Id of the order.'),
  'isForDelivery?': type('boolean').describe(
    'A value indicating whether the order is for delivery.',
  ),
  'restaurantName?': type('string').describe(
    'The name of the restaurant associated with the order.',
  ),
  'status?': ConsumerOrderStatusInfoSchema,
  'tenant?': type('string').describe('The tenant associated with the order.'),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC timestamp of the date and time that the response was generated at.'),
}).describe('The status of an order.')

export type ConsumerOrderOrderStatus = typeof ConsumerOrderOrderStatusSchema.infer

export const ConsumerOrderReorderResponseSchema = type({
  'basketId?': type('string').describe('The basket Id.'),
  'menuId?': type('string').describe('The menu Id.'),
  'restaurantId?': type('string').describe('The restaurant Id.'),
  'restaurantSeoName?': type('string').describe('The restaurant SEO name.'),
  'serviceType?': type('string').describe('The service type, such as collection or delivery.'),
  'tenant?': type('string').describe('The tenant.'),
  'unavailableProductIds?': type('string[]').describe('The unavailable product Ids.'),
  '+': 'reject',
}).describe('A reorder response.')

export type ConsumerOrderReorderResponse = typeof ConsumerOrderReorderResponseSchema.infer

export const ConsumerOrdersPlacementLinkSchema = type({
  'href?': type('string').describe('The URL of the link.'),
  'templated?': type('boolean').describe('A value indicating whether the URL is templated.'),
  '+': 'reject',
}).describe('A link to an API resource.')

export type ConsumerOrdersPlacementLink = typeof ConsumerOrdersPlacementLinkSchema.infer

export const ConsumerOrdersPlacementErrorResponseSchema = type({
  '_links?': type({ '[string]': ConsumerOrdersPlacementLinkSchema }).describe(
    'The links information, if any.',
  ),
  'detail?': type('unknown | null').describe('The optional error detail.'),
  'errorCode?': type('string').describe('The API error code.'),
  'errorId?': type('string').describe('The API error Id.'),
  'fingerprint?': type('string | null').describe('The error fingerprint, if available.'),
  'message?': type('string | null').describe('The error message.'),
  'requestId?': type('string | null').describe('The request Id, if available.'),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the error.'),
  'version?': type('string | null').describe('The version of the API that generated the error.'),
  '+': 'reject',
}).describe('An error response.')

export type ConsumerOrdersPlacementErrorResponse =
  typeof ConsumerOrdersPlacementErrorResponseSchema.infer

export const ConsumerOrdersPlacementReferralStateSchema = type("'None' | 'ReferredByWeb'").describe(
  'Order referral source',
)

export type ConsumerOrdersPlacementReferralState =
  typeof ConsumerOrdersPlacementReferralStateSchema.infer

export const ConsumerOrdersPlacementRequestV1Schema = type({
  applicationId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Id of application that is placing the order.',
  ),
  'applicationName?': type('string | null').describe(
    'The name of application that is placing the order.',
  ),
  applicationVersion: type('string').describe(
    'The version of application that is placing the order.',
  ),
  basketId: type('string').describe('The basket Id.'),
  'customerNotes?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'Dictionary of the customer notes to add to the order. The keys of the dictionary are the notes capabilities that the restaurant has.',
    ),
  deviceId: type('string').describe('The identifier/ip of the device that is placing the order.'),
  deviceName: type('string').describe('The name of the device that is placing the order.'),
  'referralState?': ConsumerOrdersPlacementReferralStateSchema.describe('Order referral source'),
  'removedIngredientsEnabled?': type('boolean').describe(
    'A value indicating whether the basket contains removed ingredients.',
  ),
  '+': 'reject',
}).describe('An object representing the request to place an order for a given basket Id.')

export type ConsumerOrdersPlacementRequestV1 = typeof ConsumerOrdersPlacementRequestV1Schema.infer

export const ConsumerOrdersPlacementRequestV2Schema = type({
  basketId: type('string').describe('The basket Id.'),
  'customerNotes?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'Dictionary of the customer notes to add to the order. The keys of the dictionary are the notes capabilities that the restaurant has.',
    ),
  'referralState?': ConsumerOrdersPlacementReferralStateSchema.describe('Order referral source'),
  '+': 'reject',
}).describe('An object representing the request to place an order for a given basket Id.')

export type ConsumerOrdersPlacementRequestV2 = typeof ConsumerOrdersPlacementRequestV2Schema.infer

export const ConsumerOrdersPlacementResponseSchema = type({
  'friendlyOrderId?': type('string').describe('The friendly order Id.'),
  'orderId?': type('string').describe('The id of the order.'),
  '+': 'reject',
}).describe('An order placement response.')

export type ConsumerOrdersPlacementResponse = typeof ConsumerOrdersPlacementResponseSchema.infer

export const ConsumerStatusSchema = type('0 | 1 | 2').describe('')

export type ConsumerStatus = typeof ConsumerStatusSchema.infer

export const CourierFeedbackRequestSchema = type({
  'additionalComment?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 210 || ctx.mustBe('at most 210 characters'),
    ),
  )
    .or('null')
    .describe('An additional free form comment accompanying the feedback'),
  isPositiveFeedback: type('boolean').describe(
    'A flag to determine if the feedback is overall positive',
  ),
  'reasons?': type('string[]').describe('A list of reasons describing the feedback'),
})

export type CourierFeedbackRequest = typeof CourierFeedbackRequestSchema.infer

export const CourierStatusSchema = type(
  "'ONBOARDING' | 'STALLED' | 'SURPLUS' | 'ACTIVE' | 'INACTIVE' | 'RELIABILITY_ISSUES' | 'VEHICLE_ISSUES' | 'INCIDENT_ISSUES' | 'OTHER_ACCOUNT_ISSUES' | 'EXPIRED_DOCUMENTS' | 'REJECTED' | 'WITHDRAWN' | 'BANNED' | 'LEFT_NETWORK'",
).describe(
  'The courier application status. A courier could have one of these status associated with their application, here is a brief example of each status. <p>`ON-BOARDING` - Courier is actively trying to be on-boarded and will progress through the courier on-boarding program</p><p>`STALLED` - Courier has not proceeded with a step inside the courier on-boarding program for 14 days and will not to proceed further</p><p>`SURPLUS` - Zone has been closed for On-boarding; courier cannot proceed until zone on-boarding re-opens</p><p>`ACTIVE` - Courier has interacted with the app within the last two weeks and will be automatically scheduled based on their availability, receive notifications and may complete orders</p><p>`INACTIVE` - Courier has not interacted with the app for at least two weeks, and will not be scheduled for shifts. May interact with the app to convert their status to active, and be eligible for shifts and deliveries</p><p>`RELIABILITY_ISSUES` - No longer in use, historically account was suspended due to frequent flakes or rejected orders</p><p>`VEHICLE_ISSUES` - Account suspended due to reported vehicle problems, but may reactivate by contacting courier support</p><p>`INCIDENT_ISSUES` - Account suspended indefinitely due to significant concern (used exclusively by Incidents team)</p><p>`OTHER_ACCOUNT_ISSUES` - General account suspension, usually in connection with problems not categorised under regular courier status</p><p>`EXPIRED_DOCUMENTS` - General account suspension, typically for expired right to work documentation</p><p>`REJECTED` - Applicant did not meet minimum requirements for access to the network</p><p>`WITHDRAWN` - Applicant decided not to proceed with onboarding</p><p>`BANNED` - Courier’s access to the network was revoked following escalation</p><p>`LEFT_NETWORK` - Courier voluntarily left the network</p>',
)

export type CourierStatus = typeof CourierStatusSchema.infer

export const JobStatusSchema = type(
  "'UNASSIGNED' | 'ASSIGNED_PENDING_ACCEPTED' | 'ASSIGNED' | 'ACCEPTED' | 'PARKING' | 'ARRIVED' | 'ENTERED' | 'COMPLETED'",
).describe('All possible job status during a delivery process.')

export type JobStatus = typeof JobStatusSchema.infer

export const OrderCancelledSchema = type({
  'cancellationTime?': type('number').describe('Current timestamp for the cancelled order.'),
  'collectJobStatus?': JobStatusSchema.describe('The collect job status for the cancelled order.'),
  'courierId?': type('string').describe('Courier identifier for the cancelled order.'),
  'deliveryId?': type('string').describe('Deliver identifier for the cancelled order.'),
  'isAlcoholDelivery?': type('boolean').describe(
    'The cancelled order contains alcoholic products when true.',
  ),
  'isCashPayment?': type('boolean').describe('The cancelled order was cash payment when true.'),
  'orderNumber?': type('string').describe('Order number for the cancelled order.'),
  'restaurantName?': type('string').describe('Restaurant name for the cancelled order.'),
}).describe('The order cancelled object holds the details of a cancelled order.')

export type OrderCancelled = typeof OrderCancelledSchema.infer

export const DoNotUseStatusSchema = type(
  "'IN_USE' | 'NOT_IN_USE' | 'UNRESPONSIVE' | 'PAUSE_ORDERS' | 'CANCELLATION'",
).describe('The usability status of a courier')

export type DoNotUseStatus = typeof DoNotUseStatusSchema.infer

export const SyncFlexStateTypeSchema = type("'CODE_RED' | 'OPEN' | 'SEEKING' | 'CLOSED'").describe(
  '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
)

export type SyncFlexStateType = typeof SyncFlexStateTypeSchema.infer

export const CourierZoneFlexStateSchema = type({
  'deliveryZoneId?': type('string').describe('Delivery zone identifier for flex state.'),
  'deliveryZoneName?': type('string').describe('Delivery zone name for flex state.'),
  'flexAvailable?': type('boolean').describe('Flex states are enabled when true'),
  'flexStateType?': SyncFlexStateTypeSchema.describe(
    '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
  ),
}).describe(
  'The courier zone flex state object, contains the flex state type and the flex availability status for a given delivery zone.',
)

export type CourierZoneFlexState = typeof CourierZoneFlexStateSchema.infer

export const FeesSchema = type({
  'bonuses?': type(type(BonusSummarySchema).array())
    .and(type('unknown[] == 1'))
    .describe('List of bonuses that may be granted to the courier under specific situations.'),
  'deliveryFee?': type('number').describe('Delivery fee paid by the customer'),
  'driveScoreSubsidy?': type('number').describe('Drive score subsidy paid to courier'),
  'jobPay?': type('number').describe(
    'Job pay is the sum of the pay components subsidy, drive score subsidy and delivery fee.',
  ),
  'reimbursements?': type('number').describe(
    'Reimbursements paid to courier. This might occur in the event of an order cancellation, order other refundable reasons.',
  ),
  'subsidy?': type('number').describe('Skip subsidy paid to courier'),
  'tip?': type('number').describe(
    'Tip the courier might get from customers when an order is placed',
  ),
}).describe('The calculated courier payment components.')

export type Fees = typeof FeesSchema.infer

export const JobTypeSchema = type("'COLLECT' | 'DELIVER'").describe(
  'The job type classifies the type of job assigned to the courier. When an order is placed by the customer, two jobs are created for the courier, a collect job and a deliver job, basically the courier have to complete both jobs, first the collect job, which is the one where the order is collected from the restaurant and the deliver job as the job of delivering the order to the customer.',
)

export type JobType = typeof JobTypeSchema.infer

export const SyncPaymentTypeSchema = type("'PAID' | 'UNPAID'").describe('The order payment status.')

export type SyncPaymentType = typeof SyncPaymentTypeSchema.infer

export const JobDetailsSchema = type({
  'alcoholDelivery?': type('boolean').describe('The order contains alcoholic products when true.'),
  'amount?': type('number').describe(
    "The courier's balance regarding the job. When cash orders happen usually the courier pays out of his pocket, that would add credit to him until he's paid in full.",
  ),
  'courierId?': type('string').describe('Courier identifier for the job details'),
  'deliveryId?': type('string').describe('Delivery identifier for the job.'),
  'destination?': AddressSchema.describe('The job address complete information.'),
  'distance?': type('number').describe(
    'The distance between the courier location and the job destination.',
  ),
  'fees?': FeesSchema.describe('The calculated components of the courier payment for the job.'),
  'groceryDelivery?': type('boolean').describe('The order contains grocery delivery when true.'),
  'jobType?': JobTypeSchema.describe(
    'The job type classifies the type of job assigned to the courier. When an order is placed by the customer, two jobs are created for the courier, a collect job and a deliver job, basically the courier have to complete both jobs, first the collect job, which is the one where the order is collected from the restaurant, finally the deliver job as the job of delivering the order to the customer.',
  ),
  'orderNumber?': type('string').describe(
    'Incrementing number generated for each particular order.',
  ),
  'paymentType?': SyncPaymentTypeSchema.describe(
    'The order payment status associated with the job.',
  ),
  'restaurantName?': type('string').describe("Restaurant's name."),
  'status?': JobStatusSchema.describe(
    'All the possible job status that might occur during a delivery process.',
  ),
  'time?': type('number').describe('Job creation time stamp.'),
}).describe('The details of a job which may be assigned to a courier for delivery.')

export type JobDetails = typeof JobDetailsSchema.infer

export const OrderAcceptanceTimesSchema = type({
  'currentSystemTimestamp?': type('number').describe(
    'The time the delivery offer was made to the courier.',
  ),
  'expirationTimestamp?': type('number').describe(
    'The time when the offer to the courier will expire. Usually the courier has 60 seconds to accept a new offer.',
  ),
  'viewedTimestamp?': type('number').describe(
    'The time the delivery offer was viewed by the courier',
  ),
}).describe('The acceptance times used to present the offer to the courier.')

export type OrderAcceptanceTimes = typeof OrderAcceptanceTimesSchema.infer

export const ShiftTypeSchema = type(
  "'REGULAR' | 'ON_CALL' | 'OVERFLOW' | 'ALCOHOL_ELIGIBLE' | 'UNKNOWN'",
).describe('The types of shifts available for the couriers.')

export type ShiftType = typeof ShiftTypeSchema.infer

export const VehicleSchema = type("'CAR' | 'BICYCLE' | 'TRICYCLE' | 'VAN' | 'TRUCK'").describe(
  'All The types of vehicle available.',
)

export type Vehicle = typeof VehicleSchema.infer

export const ShiftSchema = type({
  'deliveryZoneId?': type('string').describe('Delivery zone id the shift was created for.'),
  'endDate?': type('number').describe('Timestamp for when the shift was ended.'),
  'id?': type('string').describe('Shift identifier.'),
  'shiftType?': ShiftTypeSchema.describe('Type of shift the courier is on'),
  'startDate?': type('number').describe('Timestamp for when the shift was started.'),
  'vehicle?': VehicleSchema.describe('Type of vehicle on shift'),
}).describe('The shift object associated with a courier on a courier sync payload update.')

export type Shift = typeof ShiftSchema.infer

export const TopUpPromotionSchema = type({
  'currentAcceptanceRate?': type('number').describe(
    'The current order acceptance rate calculated for the courier.',
  ),
  'requiredAcceptanceRate?': type('number').describe(
    'The required acceptance rate the courier should have to be eligible for top up bonus subsidy.',
  ),
  'showAcceptanceRate?': type('boolean').describe(
    'Enables showing the courier acceptance rate when true',
  ),
}).describe('The zone profile object for a given delivery zone.')

export type TopUpPromotion = typeof TopUpPromotionSchema.infer

export const CourierSyncSchema = type({
  'cancelledOrderSummaries?': type(type(OrderCancelledSchema).array())
    .and(type('unknown[] == 1'))
    .describe('List with a summary of all the cancelled orders associated with the courier.'),
  'checkedInState?': CheckedInStateSchema.describe(
    'The state of a courier on a shift. A courier might be checked in or not.',
  ),
  'doNotUseStatus?': DoNotUseStatusSchema.describe('The courier usability status.'),
  'earlyCheckoutAvailable?': type('boolean').describe(
    'The possibility of an early checkout of the shift is available when true.',
  ),
  'firstName?': type('string').describe(
    'First name of the courier in which the updated sync payload was requested for.',
  ),
  'flexStateForAssignedZones?': type(type(CourierZoneFlexStateSchema).array())
    .and(type('unknown[] == 2'))
    .describe(
      'List of flex state types for each delivery zone the courier is currently on a delivery process or have already delivered orders.',
    ),
  'isLiveFlexStatesAvailable?': type('boolean').describe(
    'The live flex states are enabled when true.',
  ),
  'jobs?': type(type(JobDetailsSchema).array())
    .and(type('unknown[] == 2'))
    .describe('The list of jobs assigned to the courier.'),
  'lastName?': type('string').describe(
    'Last name of the courier in which the updated sync payload was requested for.',
  ),
  'localSaveSeconds?': type('number').describe(
    'Static value with the amount of seconds the application is supposed to save a fresh courier location. The logic implemented expects the application to save a new location when the elapsed seconds is greater equal than local send seconds.',
  ),
  'name?': type('string').describe(
    'Name of the courier in which the updated sync payload was requested for.',
  ),
  'orderAcceptanceTimes?': OrderAcceptanceTimesSchema.describe(
    'The acceptance times used to present the offer to the courier.',
  ),
  'remainingJobs?': type('number').describe('Amount of remaining jobs assignable to the courier.'),
  'serverGateMeters?': type('number').describe(
    'Static value with the distance in meters the application is supposed to send a fresh location to the server. The logic implemented expects the application to send a new location to the server when the distance to the previous location is greater equal than server gate meters.',
  ),
  'serverSendSeconds?': type('number').describe(
    'Static value with the amount of seconds the application is supposed to send a fresh location to the server. The logic implemented expects the application to send a new location to the server when the elapsed seconds is greater equal than server send seconds.',
  ),
  'shift?': ShiftSchema.describe('The shift details in which the courier is signed up for.'),
  'status?': CourierStatusSchema.describe('The courier application status.'),
  'timestamp?': type('number').describe('Current timestamp for the courier sync updated payload.'),
  'timezone?': type('string').describe('Time zone in which the courier shift was started.'),
  'topUpPromotion?': TopUpPromotionSchema.describe(
    'Calculated top up promotion settings for the courier.',
  ),
  'totalDeliveries?': type('number').describe('Number of deliveries completed by the courier.'),
}).describe(
  'The courier sync payload holds the updated values for deliveries, personal information, location and shifts associated with a particular courier.',
)

export type CourierSync = typeof CourierSyncSchema.infer

export const CreateAttemptedDeliveryQuerySchema = type({
  'ReasonCode?': type("'ProblemWithAddress' | 'NoAnswer'").describe(
    'The reason the attempted delivery event was created',
  ),
})

export type CreateAttemptedDeliveryQuery = typeof CreateAttemptedDeliveryQuerySchema.infer

export const CreateCancellationQuerySchema = type({
  'comments?': type('string | null').describe('Additional comments'),
  'reasonCode?': type(
    "'rest_cancelled_customer_requested' | 'rest_cancelled_customer_absent' | 'rest_cancelled_out_of_stock' | 'rest_cancelled_drivers_unavailable' | 'rest_cancelled_fake_order' | 'rest_cancelled_too_busy' | 'rest_cancelled_other' | null",
  ).describe('Reason for order cancellation'),
  '+': 'reject',
})

export type CreateCancellationQuery = typeof CreateCancellationQuerySchema.infer

export const CreateModifierSchema = type({ 'ModifierId?': 'string', 'Quantity?': 'number' })

export type CreateModifier = typeof CreateModifierSchema.infer

export const CreateModifierGroupSchema = type({
  'ModifierGroupId?': 'string',
  'Modifiers?': type(CreateModifierSchema).array(),
})

export type CreateModifierGroup = typeof CreateModifierGroupSchema.infer

export const CreateRemovedIngredientSchema = type({ 'Details?': 'string' })

export type CreateRemovedIngredient = typeof CreateRemovedIngredientSchema.infer

export const CreateProductSchema = type({
  'Date?': type('string').describe('`YYYY-MM-DDThh:mm:ssZ (UTC)`'),
  'ModifierGroups?': type(type(CreateModifierGroupSchema).array()).or('null'),
  'ProductId?': 'string',
  'Quantity?': 'number',
  'RemovedIngredients?': type(type(CreateRemovedIngredientSchema).array()).or('null'),
})

export type CreateProduct = typeof CreateProductSchema.infer

export const CreateDealGroupSchema = type({
  'DealGroupId?': 'string',
  'Products?': type(CreateProductSchema).array(),
})

export type CreateDealGroup = typeof CreateDealGroupSchema.infer

export const CreateDealSchema = type({
  'Date?': type('string').describe('`YYYY-MM-DDThh:mm:ssZ (UTC)`'),
  'DealGroups?': type(CreateDealGroupSchema).array(),
  'ProductId?': 'string',
  'Quantity?': 'number',
})

export type CreateDeal = typeof CreateDealSchema.infer

export const CreateGeoLocationSchema = type({ 'Latitude?': 'number', 'Longitude?': 'number' })

export type CreateGeoLocation = typeof CreateGeoLocationSchema.infer

export const CreateLocationSchema = type({
  'GeoLocation?': type(CreateGeoLocationSchema)
    .or('null')
    .describe('Not available across platform yet, but applied for future proofing.'),
  'ZipCode?': 'string',
})

export type CreateLocation = typeof CreateLocationSchema.infer

export const VariationModifierResponseSchema = type({
  'AdditionalPrice?': type('number').describe('The additional price'),
  'ModifierGroupId?': type('string').describe('Id of the modifier group'),
  'Selected?': type('boolean').describe('Whether this modifier is permitted on this variation'),
  'VariationId?': type('string').describe('Id of the variation'),
  'VariationName?': type('string').describe('Name of the variation'),
})

export type VariationModifierResponse = typeof VariationModifierResponseSchema.infer

export const UpdateModifierRequestSchema = type({
  'AdditionPrice?': type('number').describe('Additional price'),
  'Id?': type('string').describe('Id'),
  'Name?': type('string').describe('Name'),
  'Variations?': type(VariationModifierResponseSchema).array().describe('Variations permitted'),
})

export type UpdateModifierRequest = typeof UpdateModifierRequestSchema.infer

export const UpdateModifierGroupRequestSchema = type({
  'Id?': type('string').describe('Id'),
  'Modifiers?': type(UpdateModifierRequestSchema).array().describe('Modifiers within this group'),
  'Name?': type('string').describe('Name'),
})

export type UpdateModifierGroupRequest = typeof UpdateModifierGroupRequestSchema.infer

export const UpdateMenuItemVariationRequestSchema = type({
  'Id?': type('string').describe('Id'),
  'Name?': type('string').describe('Name'),
  'Price?': type('number').describe('Price'),
})

export type UpdateMenuItemVariationRequest = typeof UpdateMenuItemVariationRequestSchema.infer

export const CreateMenuItemRequestSchema = type({
  'Category?': CategoryRequestSchema.describe('Category of the Menu Item'),
  'Description?': type('string').describe('Description of the Menu Item'),
  'HasAllergens?': type('boolean').describe('Whether the menu item has any allergens'),
  'Labels?': type('string[]').describe('Labels of the Menu Item'),
  Name: type('string').describe('Name of the Menu Item'),
  'OptionGroups?': type(UpdateModifierGroupRequestSchema)
    .array()
    .describe('A list of options groups of the Menu Item'),
  'PreferenceGroups?': type(UpdateModifierGroupRequestSchema)
    .array()
    .describe('A list of preference groups of the Menu Item'),
  'ReceiptNumber?': type('string').describe(
    'The Receipt number or kitchen number of the Menu Item',
  ),
  'Variations?': type(UpdateMenuItemVariationRequestSchema)
    .array()
    .describe('Any variations of the Menu Item'),
})

export type CreateMenuItemRequest = typeof CreateMenuItemRequestSchema.infer

export const CreateMessageModelSchema = type({
  'city?': type('string | null').describe('City this order is located in.'),
  'countryCode?': type('string | null').describe(
    '2 letter ISO code for the country this ticket is about.',
  ),
  description: type('string').describe('Description, main body, of the message to send.'),
  reason: type('string').describe('Scoober contact reason for this ticket.'),
  'restaurantId?': type('string | null').describe('Restaurant Id of the order.'),
  'scooberJobId?': type('string | null').describe('Scoober job ID, if known.'),
  status: type('string').describe('Status of the Zendesk ticket.'),
  subject: type('string').describe('Subject of the message to send.'),
  ticketId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Zendesk ticket ID this message is about.'),
}).describe('Information needed to create a message for the Scoober ops team')

export type CreateMessageModel = typeof CreateMessageModelSchema.infer

export const CreateOffersRequestSchema = type({
  'daysOfWeek?': type(
    "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Days of week to run the offer'),
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date when offer ends'),
  'endTime?': type(
    type(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/),
  )
    .or('null')
    .describe('Timestamp when offer ends during the day'),
  'freeProducts?': type(
    type(
      type({
        'id?': type('string').describe('The unique identifier of the product.'),
        'modifiers?': type(
          type(
            type({
              'modifierId?': type('string').describe('The unique identifier of the modifier.'),
              'quantity?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('The required quantity of the modifier.'),
            }),
          ).array(),
        )
          .or('null')
          .describe('The collection of preselected modifiers for the item.'),
      }),
    ).array(),
  )
    .or('null')
    .describe('The product that gets 100% discount applied'),
  'offerDescription?': type('string | null').describe('The description of the offer.'),
  'offerTemplateId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Internal id of offer template',
  ),
  'qualifyingProductIds?': type('string[] | null').describe(
    'One of those products needed to be included in the collection of products to make offer applicable',
  ),
  'qualifyingValue?': type(
    type({
      'currency?': type('string').describe('Currency code in ISO 4217 format'),
      'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Smallest unit of local currency',
      ),
    }),
  )
    .or('null')
    .describe('Minimum qualifying value for offer to be applied'),
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date when offer starts'),
  'startTime?': type(
    type(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/),
  )
    .or('null')
    .describe('Timestamp when offer starts during the day'),
}).describe('The request object for creating of new offer group.')

export type CreateOffersRequest = typeof CreateOffersRequestSchema.infer

export const CreateOrderDetailsSchema = type({ 'Location?': CreateLocationSchema })

export type CreateOrderDetails = typeof CreateOrderDetailsSchema.infer

export const CreateRequestSchema = type({
  'Deals?': type(type(CreateDealSchema.describe('Individual deal to added to new basket.')).array())
    .or('null')
    .describe('All deals to added to new basket.'),
  'MenuGroupId?': 'string',
  'OrderDetails?': CreateOrderDetailsSchema.describe(
    'Information needed to allow an order to be placed on a basket.',
  ),
  'Products?': type(
    type(CreateProductSchema.describe('Individual product to added to new basket.')).array(),
  )
    .or('null')
    .describe('All products to added to new basket.'),
  'RestaurantSeoName?': type('string | null').describe(
    'A unique per tenant identifier for a restaurant used for external operations.',
  ),
}).describe('The request object for creating a basket.')

export type CreateRequest = typeof CreateRequestSchema.infer

export const CreateRestaurantCompensationQuerySchema = type({
  'Comments?': type('string').describe('Any other comments to add to the request'),
  'ReasonCode?': type("'NotSet' | 'BeingPrepared' | 'OnItsWay' | 'Delivered' | 'Unknown'").describe(
    'The reason why compensation is due',
  ),
})

export type CreateRestaurantCompensationQuery = typeof CreateRestaurantCompensationQuerySchema.infer

export const CreateSupportTicketRequestSchema = type({
  'message?': type('string').describe('The message with the support details'),
  'subject?': type('string').describe('Subject of the ticket'),
  'type?': type('string').describe('Type the ticket belongs to'),
}).describe('Request containing support ticket information')

export type CreateSupportTicketRequest = typeof CreateSupportTicketRequestSchema.infer

export const CreateTicketModelSchema = type({
  'city?': type('string | null').describe('City of the delivery in question of this ticket.'),
  'country?': type('string | null').describe(
    '2 letter ISO code of the country this pertains to. Will be inferred from queried API.',
  ),
  'courier?': type('string | null').describe('Courier who created this query.'),
  description: type('string').describe('Description (main body) of the ticket.'),
  externalId: type('string').describe(
    'We will note this as incident/ticket/query ID used by the calling party and include it for their future reference.',
  ),
  'language?': type('string | null').describe(
    '2 letter ISO code of the language for the ticket. Will be inferred from queried API.',
  ),
  reason: type('string').describe('Scoober reason code for the creation of this ticket.'),
  'requesterEmail?': type('string | null').describe('Ticket requester e-mail address.'),
  'requesterName?': type('string | null').describe('Ticket requester name.'),
  responseUrl: type('string').describe('Where should we respond to with progress on this request?'),
  'scooberJobId?': type('string | null').describe('Scoober job ID for this order.'),
  'senderType?': type('string[] | null').describe('Scoober transmits a sender type value.'),
  'status?': type('string | null').describe(
    'Ticket status to set on creation of this ticket. Possible values: New, pending, solved.',
  ),
  subject: type('string').describe('Subject of the ticket.'),
}).describe(
  'Information needed to create a ticket on the Just Eat Zendesk instance for a Scoober delivery support incident',
)

export type CreateTicketModel = typeof CreateTicketModelSchema.infer

export const CurrentUserResponseSchema = type({
  'accountType?': type("'Registered' | 'Guest'").describe('The account type of the consumer.'),
  'email?': type('string.email | null').describe("The consumer's email address."),
  'firstName?': type('string | null').describe("The consumer's first name."),
  'globalUserId?': type('string | null').describe('Global identifier for consumer and tenant.'),
  'lastName?': type('string | null').describe("The consumer's last name."),
})

export type CurrentUserResponse = typeof CurrentUserResponseSchema.infer

export const CustomerOrderDetailsErrorTypeSchema = type(
  "'None' | 'Unknown' | 'OrderTimeNotFound' | 'OrderAddressNotFound' | 'BasketNotFound' | 'AvailabilityNotFound' | 'Unauthorized' | 'UpdateOrderAddressError' | 'UpdateOrderTimeError' | 'DependencyError' | 'InvalidZipcode' | 'InvalidMenuId'",
)

export type CustomerOrderDetailsErrorType = typeof CustomerOrderDetailsErrorTypeSchema.infer

export const CustomerOrderDetailsErrorResponseSchema = type({
  'ErrorType?': CustomerOrderDetailsErrorTypeSchema.describe('Value of the error thrown'),
  'Exceptions?': type('string[]').describe('List of exceptions thrown during the request'),
  'Message?': type('string').describe('Detailed message on the error thrown'),
}).describe('The error object returned when an operation fails')

export type CustomerOrderDetailsErrorResponse = typeof CustomerOrderDetailsErrorResponseSchema.infer

export const CustomisationResponseSchema = type({
  'config?': type({
    'liveChatEnabled?': type('boolean').describe('Should we enable Live Chat'),
    'personalisedHelpEnabled?': type('boolean').describe('Should we show Personalised Help'),
  }),
  'experimentEvents?': type(ExperimentEventSchema)
    .array()
    .describe('list of experiments running for this client'),
  'helpSessionId?': type('string').describe('Unique id for this help session'),
  'personalisation?': type({
    'callRestaurantAction?': HelpActionSchema,
    'dataLayer?': type('unknown').describe('Key/values to be passed to analytics'),
    'orderActions?': type(HelpActionSchema).array().describe('Actions pertaining to the order'),
    'topLevelActions?': type(HelpActionSchema)
      .array()
      .describe('Top-level actions not necessarily pertaining to the order'),
  }),
}).describe('Information about initial options to show to user')

export type CustomisationResponse = typeof CustomisationResponseSchema.infer

export const CustomisationResponseWebSchema = type({
  'config?': type({
    'liveChatEnabled?': type('boolean').describe('Should we enable Live Chat'),
    'personalisedHelpEnabled?': type('boolean').describe('Should we show Personalised Help'),
  }).describe('General config / feature toggles'),
  'helpSessionId?': type('string').describe('Unique id for this help session'),
  'order?': type({
    'friendlyReference?': type('string').describe('Friendly order id.  Usually numeric'),
    'id?': type('string').describe('Alphanumeric order id'),
    'status?': type({
      'dateText?': type('string').describe('The date / time to display to the customer'),
      'isActive?': type('boolean').describe('Is this an active order?'),
      'isFinishedWithNegativeOutcome?': type('boolean').describe(
        'Is this order in a final, unhappy (e.g. Cancelled) state?',
      ),
      'isFinishedWithPositiveOutcome?': type('boolean').describe(
        'Is this order in a final, happy, state?',
      ),
      'isForDelivery?': type('boolean').describe(
        'Is this a delivery order (as opposed to collection)?',
      ),
      'preAcceptance?': type('boolean').describe(
        'Is this order still awaiting acceptance from a restaurant?',
      ),
      'preamble?': type('string').describe("Friendly 'preamble' text to display to the customer"),
      'statusText?': type('string').describe('Friendly text to display to the customer'),
      'value?': type('string').describe('The consumer status of the order'),
    }).describe('Information related to the status of the order'),
  }).describe("The customer's most recent or specified order"),
  'personalisation?': type({
    'callRestaurantAction?': HelpActionSchema.describe(
      'Action to call the restaurant, if possible at this time',
    ),
    'dataLayer?': type('unknown').describe('Key/values to be passed to analytics'),
    'orderActions?': type(HelpActionSchema).array().describe('Actions pertaining to the order'),
    'topLevelActions?': type(HelpActionSchema)
      .array()
      .describe('Top-level actions not necessarily pertaining to the order'),
  }).describe('The actions that are relevant to this customer / order'),
  'restaurant?': type({
    'name?': type('string').describe('Name of the restaurant'),
    'telephone?': type('string').describe("Restaurant's telephone number"),
    'thumbnail?': type('string').describe("URI for the restaurant's thumbnail image"),
  }).describe('The restaurant of the most recent or specified order'),
  'user?': type({
    'isLoggedIn?': type('boolean').describe('Is the user currently logged in?'),
    'name?': type('string').describe("The user's name"),
  }).describe('The current user'),
}).describe('Information about initial options to show to user')

export type CustomisationResponseWeb = typeof CustomisationResponseWebSchema.infer

export const DayOfWeekSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6').describe('')

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const DealItemVariationSchema = type({
  'additionPrice?': type('number').describe(
    'Selecting this modifier will increase the base price of the variation by this amount in the minor unit of the currency.',
  ),
  'dealItemVariationId?': type('string').describe(
    'A referenced variation id that can be a part of a deal group.',
  ),
  'maxChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of times this deal item variation can be chosen within a given deal group.',
  ),
  'minChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of times this deal item variation can be chosen within a given deal group.',
  ),
})

export type DealItemVariation = typeof DealItemVariationSchema.infer

export const DeliveryDriverInfoSchema = type({
  'arrivalTimeAtRestaurant?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The ISO-8601 datetime arrival time of the driver'),
  'deliveryState?': type("'Accepted' | 'TransmissionFailed' | null").describe(
    'Current state of the delivery',
  ),
  'driverContactNumber?': type('string | null').describe("The driver's contact telephone number"),
  'driverName?': type('string | null').describe("The driver's first name"),
  'dynamicArrivalEstimate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The ISO-8601 datetime dynamic estimated arrival of the driver'),
  'estimatedArrivalTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The ISO-8601 datetime estimated arrival of the driver'),
  '+': 'reject',
})

export type DeliveryDriverInfo = typeof DeliveryDriverInfoSchema.infer

export const DeliveryFeeSchema = type({
  'deliveryCharge?': type({
    'currency?': type('string').describe('Currency code in ISO 4217 format'),
    'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Smallest unit of local currency',
    ),
  }).describe('base delivery charge for a given zone'),
  'freeDelivery?': type({
    'currency?': type('string').describe('Currency code in ISO 4217 format'),
    'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Smallest unit of local currency',
    ),
  }).describe('Free delivery over order price'),
  'minimumOrder?': type({
    'currency?': type('string').describe('Currency code in ISO 4217 format'),
    'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Smallest unit of local currency',
    ),
  }).describe('Minimum order value'),
  'smallOrderCharge?': type({
    'currency?': type('string').describe('Currency code in ISO 4217 format'),
    'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Smallest unit of local currency',
    ),
  }).describe('delivery charge for orders that has order value less then `minimumOrder`'),
  'zoneId?': type('string').describe('Id of assigned zone'),
  'zoneName?': type('string').describe('Name of assigned zone'),
})

export type DeliveryFee = typeof DeliveryFeeSchema.infer

export const DeliveryZoneSchema = type({
  'deliveryMinutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'geographical zone generated by SKIP, based on delivery minutes.',
  ),
  'unboundedZone?': type({
    'coordinates?': type(
      type({
        'coordinates?': type(
          type({
            'latitude?': type('number').describe('geographical point latitude'),
            'longitude?': type('number').describe('geographical point longitude'),
          }),
        )
          .array()
          .describe('geographical coordinates of linear ring'),
      }),
    )
      .array()
      .describe(
        'geographical polygon https://tools.ietf.org/html/rfc7946#section-3.1.4. It might consist from multiple linear rings',
      ),
  }).describe('json representation of delivery zone'),
  'zoneId?': type('string').describe('id of the zone'),
})

export type DeliveryZone = typeof DeliveryZoneSchema.infer

export const VoucherTypeSchema = type('0 | 1 | 2').describe('Type of voucher')

export type VoucherType = typeof VoucherTypeSchema.infer

export const DiscountSchema = type({
  'Amount?': type('number').describe('The amount of discount'),
  'VoucherType?': VoucherTypeSchema.describe('The type of discount'),
  '+': 'reject',
})

export type Discount = typeof DiscountSchema.infer

export const DiscoveryResponseAvailabilitySchema = type({
  'availableFrom?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Date and time the restaurant is available from. Format - 'yyyy-dd-MMTHH:mm:ssZ'"),
})

export type DiscoveryResponseAvailability = typeof DiscoveryResponseAvailabilitySchema.infer

export const DiscoveryResponseAvailabilitiesSchema = type({
  'canPreOrder?': type('boolean').describe('If the restaurant is in a pre order state'),
  'isOpen?': type('boolean').describe(
    'If the restaurant is in an open state. This also assumes it is accepting orders',
  ),
  'nextAvailability?': DiscoveryResponseAvailabilitySchema.describe(
    'When the restaurant is next available',
  ),
  'serviceType?': type("'Unknown' | 'Delivery' | 'Collection'").describe(
    'The type of service the restaurant availability is',
  ),
})

export type DiscoveryResponseAvailabilities = typeof DiscoveryResponseAvailabilitiesSchema.infer

export const DiscoveryResponseCuisineSchema = type({
  'name?': type('string').describe('Display name of the cuisine'),
  'seoName?': type('string').describe('Sanitized name of the cuisine, compatible with URLs'),
})

export type DiscoveryResponseCuisine = typeof DiscoveryResponseCuisineSchema.infer

export const DiscoveryResponseItemSchema = type({
  'availabilities?': type(DiscoveryResponseAvailabilitiesSchema)
    .array()
    .describe('Availabilities of the restaurant'),
  'cuisines?': type(DiscoveryResponseCuisineSchema).array().describe('Cuisines of the restaurant'),
  'name?': type('string').describe('Display name of the restaurant'),
  'restaurantId?': type('string').describe('Id of the restaurant'),
})

export type DiscoveryResponseItem = typeof DiscoveryResponseItemSchema.infer

export const DiscoveryResponseSchema = type({
  'searchResults?': type(DiscoveryResponseItemSchema)
    .array()
    .describe('Restaurants serving the requested area'),
})

export type DiscoveryResponse = typeof DiscoveryResponseSchema.infer

export const DueTimeChangeSchema = type({
  'newTimeDue?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('New DateTime of the order due in ISO 8601 format'),
  '+': 'reject',
})

export type DueTimeChange = typeof DueTimeChangeSchema.infer

export const EposStateSchema = type(
  "'None' | 'Failed' | 'FailedAcknowledged' | 'FailedDismissed'",
).describe('Current state of sending Order to EPOS system')

export type EposState = typeof EposStateSchema.infer

export const ExperimentContextSchema = type({
  'Client?': type("'Web' | 'Android' | 'iOS' | 'Mobile' | 'All' | 'Test'").describe(
    'Type of client making the request.',
  ),
  'ClientVersion?': type('string').describe('The version of the experiment client.'),
  'Culture?': type('string').describe('Culture of the request.'),
  'IsBetaClient?': type('boolean').describe('Client is a beta instance.'),
  'UserAgent?': type('string').describe('Browser user agent.'),
  'UserBucket?': type('string.uuid').describe(
    'Representation of how the user has been partitioned into experiments.',
  ),
})

export type ExperimentContext = typeof ExperimentContextSchema.infer

export const ExperimentErrorResponseSchema = type({ 'Message?': 'string' }).describe(
  'The error object returned when an operation fails',
)

export type ExperimentErrorResponse = typeof ExperimentErrorResponseSchema.infer

export const ExperimentResultResponseSchema = type({
  'AssociatedTicket?': type('string').describe('Associated jira experiment ticket.'),
  'Name?': type('string').describe('The experiment name.'),
  'ParentTicket?': type('string').describe('Parent jira experiment ticket.'),
  'Partition?': type('string').describe('Experiment partition.'),
  'Version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Version number of the experiment.',
  ),
})

export type ExperimentResultResponse = typeof ExperimentResultResponseSchema.infer

export const ExperimentResultsResponseSchema = type({
  'Active?': type({ '[string]': ExperimentResultResponseSchema }).describe(
    'The active (enabled) experiments.',
  ),
})

export type ExperimentResultsResponse = typeof ExperimentResultsResponseSchema.infer

export const ExternalSearchResponseSchema = type({
  'Restaurants?': type(
    type({
      'Address?': type({
        'City?': 'string',
        'FirstLine?': 'string',
        'Latitude?': 'number',
        'Longitude?': 'number',
        'Postcode?': 'string',
      }),
      'DeliveryEtaMinutes?': type({
        'Approximate?': 'number',
        'RangeLower?': 'number',
        'RangeUpper?': 'number',
      }),
      'DriveDistance?': 'number',
      'DriveInfoCalculated?': 'boolean',
      'Id?': 'number',
      'IsOpenNow?': 'boolean',
      'IsOpenNowForDelivery?': 'boolean',
      'Name?': 'string',
      'UniqueName?': 'string',
      'Url?': 'string',
    }),
  ).array(),
})

export type ExternalSearchResponse = typeof ExternalSearchResponseSchema.infer

export const ServiceTypeFeeConfigurationSchema = type({
  'amount?': type('number').describe(
    'The value to apply to the basket for this Fee in the smallest unit of currency',
  ),
}).describe('Distinct values which are configured for a particular service type')

export type ServiceTypeFeeConfiguration = typeof ServiceTypeFeeConfigurationSchema.infer

export const FeeSchema = type({
  'description?': type('string').describe('A description of what the Fee is'),
  'serviceTypes?': type({
    'collection?': ServiceTypeFeeConfigurationSchema.describe(
      'Configuration of the fee for the collection service type',
    ),
    'default?': ServiceTypeFeeConfigurationSchema.describe(
      'Configuration of the fee for any service type which is not explicitly configured',
    ),
    'delivery?': ServiceTypeFeeConfigurationSchema.describe(
      'Configuration of the fee for the delivery service type',
    ),
  }).describe(
    'Contains Service type specific fee values. If set, default can be used to apply a fee to as yet unspecified service types',
  ),
}).describe('The object which encapsulates a Fee')

export type Fee = typeof FeeSchema.infer

export const TextAndActionsStepSchema = type(FlowStepBaseSchema)
  .and(
    type({
      'actions?': type(HelpActionSchema).array().describe('Array of actions (i.e. buttons)'),
      'body?': type('string[]').describe('Array of paragraphs for body text'),
      'header?': type('string').describe('Display header'),
    }),
  )
  .describe("'Default' flow step, consisting of text and next-step actions")

export type TextAndActionsStep = typeof TextAndActionsStepSchema.infer

export const ItemSelectionStepSchema = type(FlowStepBaseSchema)
  .and(
    type({
      'actions?': type(HelpActionSchema).array().describe('Array of actions (i.e. buttons)'),
      'body?': type('string[]').describe('Array of paragraphs for body text'),
      'header?': type('string').describe('Display header'),
      'items?': type(
        type({
          'id?': type('string').describe('Unique id of item'),
          'name?': type('string').describe('Name of item'),
          'price?': type('string').describe('Formatted price of item'),
        }),
      )
        .array()
        .describe('Array of items in order to choose from'),
    }),
  )
  .describe('Flow step used for selecting problematic items')

export type ItemSelectionStep = typeof ItemSelectionStepSchema.infer

export const RequestCsatStepSchema = type(FlowStepBaseSchema)
  .and(
    type({
      'quitFlowAction?': HelpActionSchema.describe('Action to close flow without giving CSAT'),
    }),
  )
  .describe('Flow step used for asking if customer was satisfied with flow')

export type RequestCsatStep = typeof RequestCsatStepSchema.infer

export const LateOrderUpdateReceivedStepSchema = type(FlowStepBaseSchema)
  .and(
    type({
      'actions?': type(HelpActionSchema).array().describe('Array of actions (i.e. buttons)'),
      'header?': type('string').describe('Display header'),
      'message?': type('string').describe('Message from restaurant'),
      'messageHeader?': type('string').describe('Header for the message from restaurant'),
      'newDueDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('New expected due date'),
    }),
  )
  .describe(
    "Flow step used to display the restaurant's response to a customer's Late Order update request",
  )

export type LateOrderUpdateReceivedStep = typeof LateOrderUpdateReceivedStepSchema.infer

export const FlowStepSchema = type(
  type(
    type(type(TextAndActionsStepSchema).or(ItemSelectionStepSchema)).or(
      BadItemIssueSelectionStepSchema,
    ),
  ).or(RequestCsatStepSchema),
)
  .or(LateOrderUpdateReceivedStepSchema)
  .describe('The possible steps that can be returned as part of flows')

export type FlowStep = typeof FlowStepSchema.infer

export const FlowResponseSchema = type({
  'modals?': type({ '[string]': FlowStepSchema }).describe(
    'Dictionary of strings to `FlowStepResponses`',
  ),
  'stepResponse?': type({
    'data?': FlowStepSchema,
    'type?':
      "'TextAndActions' | 'ItemSelection' | 'BadItemIssueSelection' | 'RequestCsat' | 'LateOrderUpdateReceived'",
  }),
})

export type FlowResponse = typeof FlowResponseSchema.infer

export const GeneratePresignedFIleUploadUrlRequestSchema = type({
  'fileName?': type('string').describe(
    'The name of file that will be uploaded to the AWS S3 bucket',
  ),
  'fileSizeInBytes?': type('number').describe(
    'The size of file that will be uploaded to the AWS S3 bucket, in bytes',
  ),
}).describe(
  'Request that contains information about file that will be uploaded to an AWS S3 bucket',
)

export type GeneratePresignedFIleUploadUrlRequest =
  typeof GeneratePresignedFIleUploadUrlRequestSchema.infer

export const GeneratePresignedFIleUploadUrlResponseSchema = type({
  'fields?': type({
    'Content-Type?': type('string').describe('Content-Type of uploaded file'),
    'Policy?': type('string').describe(
      'The Base64 encoded security policy that describes what is permitted in the request',
    ),
    'X-Amz-Algorithm?': type('string').describe(
      'The signing algorithm that you used to calculate the signature.',
    ),
    'X-Amz-Credential?': type('string').describe(
      'a string of the following form `<aws-access-key-id>/<date>/<aws-region>/<aws-service>/aws4_request`',
    ),
    'X-Amz-Date?': type('string').describe(
      'The date value specified in the ISO8601 formatted string.',
    ),
    'X-Amz-Security-Token?': type('string').describe('AWS account token'),
    'X-Amz-Signature?': type('string').describe('The HMACSHA256 hash of the security policy'),
    'bucket?': type('string').describe('Name of the bucket in which file will be uploaded'),
    'key?': type('string').describe('File name that will be obtained after uploading'),
  }).describe('Request metadata to make upload to S3 bucket'),
  'url?': type('string').describe('The URL of the bucket in which file will be uploaded'),
}).describe(
  'Response that provides all needed metadata to build signed request to upload file to AWS S3 bucket from a client application',
)

export type GeneratePresignedFIleUploadUrlResponse =
  typeof GeneratePresignedFIleUploadUrlResponseSchema.infer

export const GeoLocationSchema = type({
  'accuracy?': type('number').describe('How accurate the location is'),
  'heading?': type('number').describe('The direction of travel'),
  'latitude?': type('number | null').describe('The latitude component of the location'),
  'longitude?': type('number | null').describe('The longitude component of the location'),
  'speed?': type('number').describe('The speed of travel'),
  '+': 'reject',
})

export type GeoLocation = typeof GeoLocationSchema.infer

export const GeometrySchema = type({
  'coordinates?': type('number[]')
    .and(type('unknown[] == 2'))
    .describe('first element of the array represents longitude, second latitude'),
  'type?': type('string').describe('type of primitive'),
}).describe('Geometry information for consumers location')

export type Geometry = typeof GeometrySchema.infer

export const GetAvailableFulfilmentTimesResponseSchema = type({
  asapAvailable: type('boolean').describe(
    'If the option to fulfil an order as soon as possible is available.',
  ),
  times: type(
    type(
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Start time represented in ISO 8601 UTC (Zulu Time).'),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'End time represented in ISO 8601 UTC (Zulu Time).\n\nThis time can be equal to the from time.\n',
        ),
      }).describe('A time band for when an order can be fulfilled.'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 576'))
    .describe('Collection of time bands for when an order can be fulfilled.'),
})

export type GetAvailableFulfilmentTimesResponse =
  typeof GetAvailableFulfilmentTimesResponseSchema.infer

export const GetDeliveryFeesResponseSchema = type({
  'deliveryFees?': type(DeliveryFeeSchema).array().describe('restaurant delivery fees'),
})

export type GetDeliveryFeesResponse = typeof GetDeliveryFeesResponseSchema.infer

export const GetDeliveryZonesResponseSchema = type({
  'deliveryZones?': type(type(DeliveryZoneSchema).array())
    .and(type('unknown[] <= 5'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'restaurant delivery zones. Maximum `deliveryZones` response size should be less than 20KB',
    ),
})

export type GetDeliveryZonesResponse = typeof GetDeliveryZonesResponseSchema.infer

export const GetSettingsResponseSchema = type({
  'deliveryAreaFeatureState?': type("'Unreleased' | 'Disabled' | 'Enabled'").describe(
    'Delivery area feature state.',
  ),
  'deliveryFeesFeatureState?': type("'Unreleased' | 'Disabled' | 'Enabled'").describe(
    'Delivery fees feature state.',
  ),
  'isRestaurantWhiteListed?': type('boolean').describe(
    "We are going to use smooth 'delivery fees' feature rollout. So, in the first iteration feature will be available for a several restaurants.",
  ),
})

export type GetSettingsResponse = typeof GetSettingsResponseSchema.infer

export const SupportRequestTypeSchema = scope({
  SupportRequestTypeSchema: [
    {
      'name?': ['string', '@', 'Human readable name'],
      'subTypes?': ['SupportRequestTypeSchema[]', '@', 'Possible sub-types of request'],
      'value?': ['string', '@', 'Type value which will be used for Zendesk ticket as a tag'],
    },
    '@',
    'Object that represents type/sub-type of request',
  ],
}).export().SupportRequestTypeSchema

export type SupportRequestType = typeof SupportRequestTypeSchema.infer

export const GetSupportRequestTypesResponseSchema = type(SupportRequestTypeSchema)
  .array()
  .describe('Array of types request belongs to')

export type GetSupportRequestTypesResponse = typeof GetSupportRequestTypesResponseSchema.infer

export const SupportRequestSchema = type({
  'id?': type('string').describe('The Id of the request'),
  'status?': type("'new' | 'open' | 'closed' | 'pending' | 'solved' | 'hold' | 'deleted'").describe(
    'Request status',
  ),
  'subject?': type('string').describe('Request subject'),
  'submittedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Request placed date'),
}).describe('Object that represents support request')

export type SupportRequest = typeof SupportRequestSchema.infer

export const GetSupportRequestsResponseSchema = type({
  'paging?': type({
    'count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The total number of results'),
  }).describe('Consists of pagination information'),
  'requests?': type(SupportRequestSchema).array().describe('List of restaurant support requests'),
}).describe('Response representing support requests from restaurant')

export type GetSupportRequestsResponse = typeof GetSupportRequestsResponseSchema.infer

export const GiftCardsErrorResponseSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'codeText?': 'string',
})

export type GiftCardsErrorResponse = typeof GiftCardsErrorResponseSchema.infer

export const GroupTypeSchema = type('0 | 1 | 2').describe('')

export type GroupType = typeof GroupTypeSchema.infer

export const IgnoredRestaurantIdsSchema = type({
  'ignoredRestaurantIds?': type('string[]').describe(
    'A list of restaurant ids that were present in a request but were ignored.',
  ),
})

export type IgnoredRestaurantIds = typeof IgnoredRestaurantIdsSchema.infer

export const IngredientsSchema = type({
  'name?': type('string').describe('Name of ingredient'),
  '+': 'reject',
}).describe('List of ingredients')

export type Ingredients = typeof IngredientsSchema.infer

export const InternalServerErrorMarketingResponseSchema = MarketingErrorResponseSchema.describe(
  '500 Internal Server Error Returned',
)

export type InternalServerErrorMarketingResponse =
  typeof InternalServerErrorMarketingResponseSchema.infer

export const LateOrderCompensationOptionSchema = type({
  'amount?': type('number').describe('Cost of the option in local currency'),
  'isRecommended?': type('boolean').describe('Whether this option is the recommended option'),
  '+': 'reject',
})

export type LateOrderCompensationOption = typeof LateOrderCompensationOptionSchema.infer

export const LateOrderCompensationResponseSchema = type({
  'acceptedAmount?': type('number | null').describe('The amount of compensation if accepted'),
  'isAccepted?': type('boolean').describe('Has the late order compensation request been accepted'),
  'rejectedReasonCode?': type(
    "'ExtraItem' | 'StuckInTraffic' | 'BusierThanExpected' | 'BadWeather' | 'UnexpectedProblems' | null",
  ).describe('The rejection reason if not accepted'),
  '+': 'reject',
})

export type LateOrderCompensationResponse = typeof LateOrderCompensationResponseSchema.infer

export const LateOrderCompensationQuerySchema = type({
  'compensationOptions?': type(type(LateOrderCompensationOptionSchema).array())
    .or('null')
    .describe('List of possible options for compensation'),
  'isViewed?': type('boolean').describe('Has this compensation query been viewed'),
  'queryId?': type('string | null').describe('The ID of the late order compensation query'),
  'response?': type(LateOrderCompensationResponseSchema)
    .or('null')
    .describe('The restaurants response to the late order compensation query'),
  '+': 'reject',
})

export type LateOrderCompensationQuery = typeof LateOrderCompensationQuerySchema.infer

export const LateOrderCompensationResolutionRequestSchema = type({
  'acceptedAmount?': type('number | null').describe('Accepted compensation amount'),
  'isAccepted?': type('boolean').describe('Is compensation accepted'),
  'rejectedReasonCode?': type(
    "'ExtraItem' | 'StuckInTraffic' | 'BusierThanExpected' | 'BadWeather' | 'UnexpectedProblems' | null",
  ).describe('Reason code for rejection'),
  '+': 'reject',
})

export type LateOrderCompensationResolutionRequest =
  typeof LateOrderCompensationResolutionRequestSchema.infer

export const LateOrderCompensationRestaurantResolutionSchema = type({
  'acceptedAmount?': type('number.integer').describe(
    'The monetary amount of compensation granted, in cents/pence. Required when `isAccepted = true`.',
  ),
  'isAccepted?': type('boolean').describe(
    'Flag to indicate whether a compensation request has been accepted or rejected.',
  ),
  'orderId?': type('string').describe(
    'The ID of the late order compensation request that this response relates to.',
  ),
  'rejectedReasonCode?': type(
    "'BadTraffic' | 'BadWeather' | 'BusierThanExpected' | 'CompensatedWithItem' | 'NoReason'",
  ).describe(
    "\n- `BadTraffic` : The driver was stuck in heavy traffic, sorry.\n- `BadWeather` : The bad weather was delaying our deliveries, sorry.\n- `BusierThanExpected` : Our restaurant was busier than we expected.\n- `CompensatedWithItem` : We gave you something from the menu free of charge to make up for it.\n- `NoReason` : We're really sorry your order was late. We hope you enjoyed your food.",
  ),
})

export type LateOrderCompensationRestaurantResolution =
  typeof LateOrderCompensationRestaurantResolutionSchema.infer

export const LateOrderInfoSchema = type({
  'isLateOrder?': type('boolean').describe('Is there a late order request'),
  'lateOrderProcessed?': type('boolean').describe(
    'Has the late order request been processed by the restaurant',
  ),
  '+': 'reject',
})

export type LateOrderInfo = typeof LateOrderInfoSchema.infer

export const LateOrderRequestSchema = type({
  'additionalMinutesToAdd?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Amount of minutes added'),
  'lateOrderStatus?': type("'None' | 'Preparing' | 'OnItsWay' | 'Delivered' | null").describe(
    'Reason to adding minutes',
  ),
  '+': 'reject',
})

export type LateOrderRequest = typeof LateOrderRequestSchema.infer

export const LateOrderRestaurantResponseSchema = type({
  'additionalDeliveryTimeToAddMinutes?': type('number.integer').describe(
    'The amount of time to add to the current delivery estimate in minutes',
  ),
  'lateOrderStatus?': type("'Preparing' | 'OnItsWay' | 'Delivered'").describe(
    'The updated later order query status',
  ),
})

export type LateOrderRestaurantResponse = typeof LateOrderRestaurantResponseSchema.infer

export const LegacyTempOfflineStatusSchema = type(
  "'Unset' | 'None' | 'TempOffline' | 'ClosedToday' | 'ClosedDueToEvent' | 'FailedJctConnection' | 'NoTrOverride' | 'IgnoredOrders'",
).describe(
  '\n- `Unset` : Legacy value meaning online.\n- `None` : Legacy value meaning online.\n- `TempOffline` : The restaurant will go temporarily offline, typically for an undetermined amount of time (no end date).\n- `ClosedToday` : The restaurant will closed for the day and the event will end the next morning.\n- `ClosedDueToEvent` : The restaurant will go offline for an event (e.g. a holiday), these events will typically have an end time.\n- `FailedJctConnection` : The restaurant will go offline due to the POS device losing connection.\n- `NoTrOverride` : The restaurant will go offline for another reason that the restaurant cannot override.\n- `IgnoredOrders` : The restaurant will go offline due to ignoring orders.',
)

export type LegacyTempOfflineStatus = typeof LegacyTempOfflineStatusSchema.infer

export const OfflineItemsResponseSchema = type({
  'id?': type('string').describe('Item identifier.'),
  'nextAvailableAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when item(s) will be brought back online (ISO-8601 Date Time UTC).'),
  'type?': type('string').describe('Item type identifier.'),
})

export type OfflineItemsResponse = typeof OfflineItemsResponseSchema.infer

export const ListOfOfflineItemsResponseSchema = type({
  'offlineItems?': type(OfflineItemsResponseSchema)
    .array()
    .describe('List of offline items for a given restaurant.'),
  'paging?': type({
    'cursors?': type({
      'after?': type('string').describe(
        'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached.',
      ),
    }).describe('Consists of cursors markers used in pagination.'),
  }).describe('Consists of pagination information.'),
})

export type ListOfOfflineItemsResponse = typeof ListOfOfflineItemsResponseSchema.infer

export const LiveMetricsSchema = type({
  'aajlTimestamp?': type('number').describe(
    'Timestamp for the average assignable job load retrieved for a given delivery zone.',
  ),
  'currentAajl?': type('number').describe(
    'Average assignable job load retrieved for a given delivery zone.',
  ),
  'marketplaceRank?': type('number').describe(
    'Current marketplace rank value retrieved for a given delivery zone.',
  ),
  'marketplaceRankStatus?': type('boolean').describe('Marketplace On/Off status'),
  'throttlingStatus?': type('boolean').describe('Zone Throttling On/Off status'),
  'zoneThrottling?': type('number').describe(
    'Current zone throttling value retrieved for a given delivery zone.',
  ),
}).describe('The live metrics object for a given delivery zone.')

export type LiveMetrics = typeof LiveMetricsSchema.infer

export const ManufacturerSchema = type({
  'brand?': type('string | null').describe('Brand name'),
  'city?': type('string | null').describe('City'),
  'manufacturer?': type('string | null').describe('Manufacturer name'),
  'origin?': type('string | null').describe('Country'),
  'postalCode?': type('string | null').describe('Postal Code'),
  'streetAddress?': type('string | null').describe('Street Address'),
})

export type Manufacturer = typeof ManufacturerSchema.infer

export const MarketingContentResponseSchema = type({
  'selected?': type('string[]').describe(
    "The set of 'select' properties from the request that meet the following criteria: \n  1) The user has data for the property\n  2) The data for the given user is present in the 'accepted values' specified in the request.",
  ),
  '+': 'delete',
})

export type MarketingContentResponse = typeof MarketingContentResponseSchema.infer

export const MarketingReportResponseSchema = type({
  '[string]': type({
    'dataExtractionDateUTC?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC datetime that the report data was extracted from BigQuery'),
    'reportData?': type('unknown | null').describe('Report data as JSON object'),
  }),
}).describe('The report data and the extraction date')

export type MarketingReportResponse = typeof MarketingReportResponseSchema.infer

export const MarketplaceRankSchema = type({
  'aajl?': type('number').describe('Average Assignable Job Load'),
  'enabled?': type('boolean').describe('Status of the corresponding rank'),
  'rank?': type('number').describe('Rank position of Average Assignable Job Load'),
}).describe('The marketplace rank object used to build a Ranking for a given delivery zone.')

export type MarketplaceRank = typeof MarketplaceRankSchema.infer

export const MarketplaceRankingSettingsSchema = type({
  'id?': type('string').describe('Delivery Zone Id'),
  'marketplaceRankingStatus?': type('boolean').describe('Marketplace On/Off Status'),
  'ranks?': type(type(MarketplaceRankSchema).array())
    .and(type('unknown[] == 9'))
    .describe(
      'Array of marketplace rank objects used to build a Ranking for a given delivery zone.',
    ),
}).describe('The marketplace ranking settings object for all endpoints.')

export type MarketplaceRankingSettings = typeof MarketplaceRankingSettingsSchema.infer

export const MarketplaceRankingSettingsListSchema = type({
  'marketplaceRankSettingsList?': type(type(MarketplaceRankingSettingsSchema).array())
    .and(type('unknown[] == 3'))
    .describe('List of Marketplace Ranking Settings'),
}).describe('Marketplace Ranking Settings List')

export type MarketplaceRankingSettingsList = typeof MarketplaceRankingSettingsListSchema.infer

export const MenuBaseSchema = type({
  'currency?': type('string').describe(
    'The currency of the items on the menu in ISO 4217 format, i.e. GBP, EUR or AUD',
  ),
  'description?': type('string').describe('A top level description for the menu.'),
  'name?': type('string').describe('The name of the restaurant.'),
  'restaurantId?': type('string').describe(
    'A unique identifier at tenant level for a given restaurant.',
  ),
})

export type MenuBase = typeof MenuBaseSchema.infer

export const MenuItemBaseSchema = type({
  'description?': type('string').describe('The description of the menu item.'),
  'id?': type('string').describe('A unique identifier at menu level for a menu item.'),
  'labels?': type(type("'hot' | 'vegetarian' | 'alcohol'").array())
    .and(type('0 <= unknown[] <= 3'))
    .describe('Used to toggle front end icons for the available labels.'),
  'name?': type('string').describe('The name of the menu item.'),
  'requireOtherProducts?': type('boolean').describe(
    'Cannot be selected as a stand alone item, it has to be ordered with other items. Typically this will apply to menu items within drinks and dessert categories.',
  ),
  'type?': type("'menuItem' | 'deal'").describe(
    'Indicates whether this is a regular meal item or a deal item.',
  ),
})

export type MenuItemBase = typeof MenuItemBaseSchema.infer

export const MenuDealGroupBaseSchema = type({
  'id?': type('string').describe('A unique identifier at menu level for a deal group.'),
  'name?': type('string').describe('The name of the deal group.'),
  'numberOfChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many deal item variations must be selected to satisfy this deal group.',
  ),
})

export type MenuDealGroupBase = typeof MenuDealGroupBaseSchema.infer

export const MenuDealGroupSchema = type(MenuDealGroupBaseSchema).and(
  type({
    'dealItemVariations?': type(DealItemVariationSchema)
      .array()
      .describe(
        'The ids of the variations that can be selected in order to satisfy this deal group.',
      ),
    'id?': type('string').describe('A unique identifier at menu level for a deal group.'),
    'name?': type('string').describe('The name of the deal group.'),
    'numberOfChoices?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('How many deal item variations must be selected to satisfy this deal group.'),
  }),
)

export type MenuDealGroup = typeof MenuDealGroupSchema.infer

export const MenuModifierSchema = type({
  'additionPrice?': type('number').describe(
    'Selecting this modifier will increase the base price of the variation by this amount in the minor unit of the currency.',
  ),
  'id?': type('string').describe('A unique identifier relative to the menu for a modifier.'),
  'maxChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of times this modifier can be chosen within a given modifier group.',
  ),
  'minChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of times this modifier can be chosen within a given modifier group.',
  ),
  'name?': type('string').describe('The name of the modifier.'),
})

export type MenuModifier = typeof MenuModifierSchema.infer

export const MenuModifierGroupSchema = type({
  'id?': type('string').describe('A unique identifier relative to the menu for a modifier group.'),
  'maxChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of modifiers that must be selected to satisfy this modifier group.',
  ),
  'minChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of modifiers that must be selected to satisfy this modifier group.',
  ),
  'modifiers?': type(MenuModifierSchema)
    .array()
    .describe('The modifiers that can be selected to satisfy this modifier group.'),
  'name?': type('string').describe(
    'A name for the modifier group, usually phrased as a question, e.g. Would you like any extras?',
  ),
})

export type MenuModifierGroup = typeof MenuModifierGroupSchema.infer

export const VariationSchema = type({
  'availabilityIds?': type('string[]').describe(
    'Maps to an availability item, availabilities determines which days and times the item can be sold.',
  ),
  'basePrice?': type('number').describe(
    'The base price of this variation in the minor unit of the currency.',
  ),
  'dealGroupsIds?': type('string[]').describe(
    'Maps to the deal groups that are applicable to this variation.',
  ),
  'dealOnly?': type('boolean').describe(
    'This flag indicates the variation is only available as part of a deal, the item will not be displayed as a stand alone menu item.',
  ),
  'id?': type('string').describe(
    'A unique identifier at menu level for a variation, can be shared with parent menu item id.',
  ),
  'kitchenNumber?': type('string').describe(
    'Identifies the item with a number on the physical menu that the kitchen understand e.g. on a Chinese menu number 16 could correspond to "BBQ ribs"',
  ),
  'modifierGroupsIds?': type('string[]').describe(
    'Maps to the modifier groups that are applicable to this variation.',
  ),
  'name?': type('string').describe('The name of the variation.'),
  'type?': type("'noVariation' | 'variation'").describe(
    "Denotes the type of variation, `Variation` if there's multiple variations of the parent `menuitem`, `NoVariation` if there's only one",
  ),
})

export type Variation = typeof VariationSchema.infer

export const MenuItemSchema = type(MenuItemBaseSchema).and(
  type({
    'dealGroups?': type(MenuDealGroupSchema)
      .array()
      .describe('A set of deal groups for this menu item.'),
    'imageUrl?': type('string').describe('A menu item image URL.'),
    'modifierGroups?': type(MenuModifierGroupSchema)
      .array()
      .describe('A set of modifier groups for this menu item.'),
    'variations?': type(VariationSchema).array().describe('A set of variations of this menu item.'),
  }),
)

export type MenuItem = typeof MenuItemSchema.infer

export const MenuSchema = type(MenuBaseSchema).and(
  type({
    'availabilities?': type(AvailabilitySchema)
      .array()
      .describe('A set of availabilities that can later be referenced by individual menu items.'),
    'categories?': type(CategorySchema)
      .array()
      .describe('A set of categories that appear on the menu.'),
    'items?': type(MenuItemSchema).array().describe('All of the menu items within the menu.'),
  }),
)

export type Menu = typeof MenuSchema.infer

export const ModifierResponseSchema = type({
  'AdditionPrice?': type('number').describe('The additional price'),
  'DefaultChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The default number of options allowed to be selected',
  ),
  'Id?': type('string').describe('Id of the modifier'),
  'MaxChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of options allowed to be selected',
  ),
  'MinChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of options allowed to be selected',
  ),
  'Name?': type('string').describe('Name of the modifier'),
  'RemovePrice?': type('number').describe('The cost to remove'),
  'Variations?': type(VariationModifierResponseSchema)
    .array()
    .describe('The variations to which this modifiers applies'),
})

export type ModifierResponse = typeof ModifierResponseSchema.infer

export const ModifierGroupResponseSchema = type({
  'Id?': type('string').describe('Id of Modifier Group'),
  'MaxChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of options allowed to be selected',
  ),
  'MinChoices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of options allowed to be selected',
  ),
  'Modifiers?': type(ModifierResponseSchema)
    .array()
    .describe('A list of modifiers within the group'),
  'Name?': type('string').describe('Name of Modifier Group'),
})

export type ModifierGroupResponse = typeof ModifierGroupResponseSchema.infer

export const VariationResponseSchema = type({
  'Id?': type('string').describe('Id'),
  'Name?': type('string').describe('Name'),
  'OptionGroupIds?': type('string[]').describe(
    'List of option group ids applicable to this variation',
  ),
  'PreferenceGroupIds?': type('string[]').describe(
    'List of preference group ids applicable to this variation',
  ),
  'Price?': type('number').describe('Price'),
  'Type?': type('string').describe('Type'),
})

export type VariationResponse = typeof VariationResponseSchema.infer

export const MenuEditResponseSchema = type({
  'CategoryId?': type('string').describe('Id of the category of the menu item'),
  'CategoryName?': type('string').describe('Name of the category of the menu item'),
  'Description?': type('string').describe('Description of the menu item'),
  'EditType?': type("'Add' | 'Edit' | 'Delete' | 'None'").describe(
    'Action being applied to the menu item',
  ),
  'Labels?': type('string[]').describe('Labels for the menu item'),
  'MenuItemId?': type('string').describe('Id of the menu item'),
  'MenuItemName?': type('string').describe('Name of the menu item'),
  'OptionGroups?': type(ModifierGroupResponseSchema)
    .array()
    .describe('Option groups available for the menu item'),
  'PreferenceGroups?': type(ModifierGroupResponseSchema)
    .array()
    .describe('Preference groups available for the menu item'),
  'ReceiptNumber?': type('string').describe('Receipt or kitchen number of the menu item'),
  'Variations?': type(VariationResponseSchema)
    .array()
    .describe('Variations applicable to the menu item'),
})

export type MenuEditResponse = typeof MenuEditResponseSchema.infer

export const MenuAllEditsResponseSchema = type(MenuEditResponseSchema)
  .array()
  .describe('All pending changes')

export type MenuAllEditsResponse = typeof MenuAllEditsResponseSchema.infer

export const MergedProductSchema = type({
  'id?': type('string | null').describe('The id of the product'),
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .or('null')
    .describe('Deprecated, not in use'),
  'isOffline?': type('boolean').describe('Is this product offline?'),
  'name?': type('string | null').describe('Product name'),
  '+': 'reject',
})

export type MergedProduct = typeof MergedProductSchema.infer

export const ProductGroupSchema = type({
  'products?': type(type(MergedProductSchema).array()).or('null').describe('List of products'),
  '+': 'reject',
})

export type ProductGroup = typeof ProductGroupSchema.infer

export const MenuCategorySchema = type({
  'description?': type('string | null').describe('Description of category'),
  'name?': type('string | null').describe('Name of category'),
  'productGroups?': type(type(ProductGroupSchema).array()).or('null').describe('Product group'),
  '+': 'reject',
})

export type MenuCategory = typeof MenuCategorySchema.infer

export const MenuIngestionResponseSchema = type({
  'correlationId?': type('string').describe(
    'An ID for the asynchronous operation to ingest the menu',
  ),
})

export type MenuIngestionResponse = typeof MenuIngestionResponseSchema.infer

export const MenuItemDetailsResponseSchema = type({
  'Category?': CategoryResponseSchema.describe('Category of the menu item'),
  'Description?': type('string').describe('Description of the menu item'),
  'HasPendingChange?': type('boolean').describe('Whether the item has pending changes'),
  'Id?': type('string').describe('Id of the menu item'),
  'IsDeal?': type('boolean').describe('Is a deal'),
  'Labels?': type('string[]').describe('Labels of the menu item'),
  'Name?': type('string').describe('Name of the menu item'),
  'OptionGroups?': type(ModifierGroupResponseSchema)
    .array()
    .describe('Option groups of the menu item'),
  'PreferenceGroups?': type(ModifierGroupResponseSchema)
    .array()
    .describe('Preference groups of the menu item'),
  'ReceiptNumber?': type('string').describe('The receipt or kitchen number of the menu item'),
  'Variations?': type(VariationResponseSchema)
    .array()
    .describe('Variations applicable to the menu item'),
})

export type MenuItemDetailsResponse = typeof MenuItemDetailsResponseSchema.infer

export const MenuItemResponseSchema = type({
  'Description?': type('string').describe('Description of the menu item'),
  'HasPendingChange?': type('boolean').describe('Whether the item has pending changes'),
  'Id?': type('string').describe('Id of the menu item'),
  'IsDeal?': type('boolean').describe('Is a deal'),
  'Labels?': type('string[]').describe('Labels of the menu item'),
  'Name?': type('string').describe('Name of the menu item'),
  'ReceiptNumber?': type('string').describe('The receipt or kitchen number of the menu item'),
  'Variations?': type(VariationResponseSchema)
    .array()
    .describe('Variations applicable to the menu item'),
})

export type MenuItemResponse = typeof MenuItemResponseSchema.infer

export const MenuItemVariationResponseSchema = type({
  'MenuItemId?': type('string').describe('Id of the menu item'),
  'PreferenceGroupsIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('List of Preference Group Ids'),
  'UnitsOfferedInDealGroup?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Units offered in deal group'),
  'VariationId?': type('string').describe('Id of the variation'),
})

export type MenuItemVariationResponse = typeof MenuItemVariationResponseSchema.infer

export const MenuRecommendationsRequestSchema = type({
  orderRequestDetails: type({
    'dayOfWeek?': type(
      "'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'",
    ).describe('The day of the week that the order is placed for.'),
    'orderedForTime?': type(
      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
    ).describe(
      'The time, local to restaurant, in ISO 8601 format, that the order is requested for. If the ordered for time is not known at the point of this request then the time should be the current local time.\n',
    ),
    'serviceType?': type("'collection' | 'delivery'").describe(
      'The service type, "collection" or "delivery".',
    ),
  }).describe('Defines the time and service type for which the order is requested.'),
  restaurantId: type('string').describe(
    'The id of the restaurant that the recommendations are for.',
  ),
}).describe('Describes a request for dish recommendations for a particular restaurant menu.')

export type MenuRecommendationsRequest = typeof MenuRecommendationsRequestSchema.infer

export const MenuRecommendationsResponseSchema = type({
  themes: type(
    type(
      type({
        'id?': type('string').describe('Unique identifier for the theme.'),
        'recommendations?': type(
          type(
            type({
              'confidence?': type('number').describe('Recommendation confidence score.'),
              'productId?': type('string').describe('ID of a product/dish being recommended.'),
              'type?': type('string').describe(
                'Describes the type of recommendation, i.e. popular, healthy.',
              ),
            }),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 20'))
          .describe('List of dish recommendations for the theme.'),
      }),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 10'))
    .describe(
      'List of the themes of the recommendations, i.e. personal favourites, most popular, etc.',
    ),
}).describe('Contains menu dish recommendations.')

export type MenuRecommendationsResponse = typeof MenuRecommendationsResponseSchema.infer

export const MergedMenuCardSchema = type({
  'categories?': type(type({ '[string]': MenuCategorySchema }))
    .or('null')
    .describe('Menu items of the restaurant with offline/online statuses grouped by category'),
  '+': 'reject',
})

export type MergedMenuCard = typeof MergedMenuCardSchema.infer

export const MergedMenuResponseSchema = type({
  'menuCard?': MergedMenuCardSchema.describe(
    'Menu items of the restaurant with offline/online statuses grouped by category',
  ),
  '+': 'reject',
})

export type MergedMenuResponse = typeof MergedMenuResponseSchema.infer

export const MissingItemSchema = type({
  'itemReference?': type('string | null').describe('Product reference of missing item'),
  'name?': type('string | null').describe('Name of the missing item'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items missing',
  ),
  'refundAmount?': type('number').describe('Total cost of missing item'),
  '+': 'reject',
})

export type MissingItem = typeof MissingItemSchema.infer

export const MissingItemClaimStatusSchema = type(
  "'Unknown' | 'Pending' | 'Viewed' | 'RefundAccepted' | 'RefundRefused'",
).describe('Status of missing item claim')

export type MissingItemClaimStatus = typeof MissingItemClaimStatusSchema.infer

export const MissingItemClaimSchema = type({
  'id?': type('string | null').describe('Id of the missing item claim'),
  'missingItems?': type(type(MissingItemSchema).array())
    .or('null')
    .describe('Items that are missing'),
  'refundRefusedReasonCode?': type('string | null').describe(
    'Reason for refusing if status is refused',
  ),
  'status?': MissingItemClaimStatusSchema.describe('Current status of the missing item claim'),
  'totalAmount?': type('number').describe('Total cost of the claim'),
  'totalNumberItems?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total quantity of items in the claim'),
  '+': 'reject',
})

export type MissingItemClaim = typeof MissingItemClaimSchema.infer

export const NotFoundMarketingResponseSchema =
  MarketingErrorResponseSchema.describe('404 Not Found Returned')

export type NotFoundMarketingResponse = typeof NotFoundMarketingResponseSchema.infer

export const NutritionalSchema = type({
  'alcohol?': type({
    'unit?': type('string').describe('Unit of the item'),
    'value?': type('number | null').describe('Value of the item'),
  }).describe('Alcohol by volume value for product'),
  'caffeine?': type({
    'unit?': type('string').describe('Unit of the item'),
    'value?': type('number | null').describe('Value of the item'),
  }).describe('Caffeine milligram value for product'),
  'calories?': type({
    'unit?': type('string').describe('Unit of the item'),
    'value?': type('number | null').describe('Value of the item'),
  }).describe('Calories value for product'),
  'carbohydrate?': type({
    'unit?': type('string').describe('Unit of the item'),
    'value?': type('number | null').describe('Value of the item'),
  }).describe('Carbohydrate value for product'),
  'energy?': type({
    'unit?': type('string').describe('Unit of the item'),
    'value?': type('number | null').describe('Value of the item'),
  }).describe('Energy value for product'),
  'fat?': type({
    'unit?': type('string').describe('Unit of the item'),
    'value?': type('number | null').describe('Value of the item'),
  }).describe('Fat value for product'),
  'fattyAcidTotal?': type({
    'unit?': type('string').describe('Unit of the item'),
    'value?': type('number | null').describe('Value of the item'),
  }).describe('Fatty Acid value for product'),
  'protein?': type({
    'unit?': type('string').describe('Unit of the item'),
    'value?': type('number | null').describe('Value of the item'),
  }).describe('Protein value for product'),
  'salt?': type({
    'unit?': type('string').describe('Unit of the item'),
    'value?': type('number | null').describe('Value of the item'),
  }).describe('Salt value for product'),
  'sodium?': type({
    'unit?': type('string').describe('Unit of the item'),
    'value?': type('number | null').describe('Value of the item'),
  }).describe('Sodium value for product'),
  'sugar?': type({
    'unit?': type('string').describe('Unit of the item'),
    'value?': type('number | null').describe('Value of the item'),
  }).describe('Sugar value for product'),
})

export type Nutritional = typeof NutritionalSchema.infer

export const PartnerConsumerSegmentSchema = type("'All' | 'NewToRestaurant'")

export type PartnerConsumerSegment = typeof PartnerConsumerSegmentSchema.infer

export const PartnerOfferTypeSchema = type("'Percent' | 'FreeItem' | 'Bogof' | 'StampCard'")

export type PartnerOfferType = typeof PartnerOfferTypeSchema.infer

export const OfferSchema = type({
  'campaignId?': type('string | null').describe('Campaign id'),
  'consumerSegment?': PartnerConsumerSegmentSchema.describe(
    'Consumer Segment to which offer applies',
  ),
  'dayOfWeek?': type(
    "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
  ).describe('Day of week to run the offer'),
  'discountAmount?': type('number').describe('Amount of the discount'),
  'endTime?': type(
    type(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/),
  )
    .or('null')
    .describe('Timestamp when offer ends during the day'),
  'freeProducts?': type(
    type(
      type({
        'id?': type('string').describe('The unique identifier of the product.'),
        'modifiers?': type(
          type(
            type({
              'modifierId?': type('string').describe('The unique identifier of the modifier.'),
              'quantity?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('The required quantity of the modifier.'),
            }),
          ).array(),
        )
          .or('null')
          .describe('The collection of preselected modifiers for the item.'),
      }),
    ).array(),
  )
    .or('null')
    .describe('The product that gets 100% discount applied'),
  'id?': type('string').describe('Internal id of the offer'),
  'offerDescription?': type('string | null').describe('The description of the offer.'),
  'offerType?': PartnerOfferTypeSchema.describe('Type of the offer'),
  'qualifyingProductIds?': type('string[] | null').describe(
    'One of those products needed to be included in the collection of products to make offer applicable',
  ),
  'qualifyingValue?': type(
    type({
      'currency?': type('string').describe('Currency code in ISO 4217 format'),
      'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Smallest unit of local currency',
      ),
    }),
  )
    .or('null')
    .describe('Minimum qualifying value for offer to be applied'),
  'startTime?': type(
    type(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/),
  )
    .or('null')
    .describe('Timestamp when offer starts during the day'),
  'validFrom?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when offer starts'),
  'validTo?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date when offer ends'),
}).describe('The object representing offer entry')

export type Offer = typeof OfferSchema.infer

export const OfferCampaignSchema = type({
  'active?': type('boolean').describe(
    'Calculated, is the campaign enabled and within start and end date',
  ),
  'daysOfWeek?': type(
    "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Days of week to run the campaign'),
  'discountAmount?': type('number').describe('Amount of the discount'),
  'enabled?': type('boolean').describe('Is the offer campaign allowed to be active'),
  'end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date when offer campaign ends'),
  'id?': type('string').describe('Internal id of the offer campaign'),
  'qualifyingValue?': type({
    'currency?': type('string').describe('Currency code in ISO 4217 format'),
    'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Smallest unit of local currency',
    ),
  }).describe('qualifying value for a given offer template'),
  'start?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date when offer campaign starts'),
  'subscribed?': type('boolean').describe('Is restaurant subscribed to this campaign'),
  'type?': type("'CheekyCampaign' | 'DonationCampaign' | 'FastMovingGoodsCampaign'").describe(
    'Type of the offer campaign',
  ),
})

export type OfferCampaign = typeof OfferCampaignSchema.infer

export const OfferTemplateSchema = type({
  'consumerSegment?': PartnerConsumerSegmentSchema.describe('Consumer Segment that offer applies'),
  'discountValue?': type('number').describe('Amount of the discount'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Internal id of the offer template',
  ),
  'maxQualifyingValue?': type({
    'currency?': type('string').describe('Currency code in ISO 4217 format'),
    'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Smallest unit of local currency',
    ),
  }).describe('Maximum qualifying value for a given offer template'),
  'offerType?': PartnerOfferTypeSchema.describe('Type of the offer'),
})

export type OfferTemplate = typeof OfferTemplateSchema.infer

export const OfflineItemsRequestSchema = type({
  'modifierIds?': type('string[]')
    .and(type('0 <= unknown[] <= 25'))
    .describe('Modifier identifiers. Maximum sum of 25 Variation and Modifier IDs.'),
  'nextAvailableAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when items will be brought back online (ISO-8601 Date Time UTC).'),
  'variationIds?': type('string[]')
    .and(type('0 <= unknown[] <= 25'))
    .describe('Variation identifiers. Maximum sum of 25 Variation and Modifier IDs.'),
})

export type OfflineItemsRequest = typeof OfflineItemsRequestSchema.infer

export const OrderpadOfflineProductSchema = type({
  'createdBy?': type('string | null').describe(
    'Application which requested operation e.g. Orderpad, RestaurantApp',
  ),
  'createdOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time in ISO 8601 format taken offline'),
  'nextAvailableAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date and time in ISO 8601 format when item will be brought back online'),
  'productId?': type('string | null').describe('The id of the menu item'),
  'restaurantId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Id of the restaurant',
  ),
  '+': 'reject',
})

export type OrderpadOfflineProduct = typeof OrderpadOfflineProductSchema.infer

export const OfflineProductsResponseSchema = type({
  'offlineProducts?': type(type(OrderpadOfflineProductSchema).array())
    .or('null')
    .describe('Array of men items which are offline currently'),
  '+': 'reject',
})

export type OfflineProductsResponse = typeof OfflineProductsResponseSchema.infer

export const OfflineRestaurantsRequestModelSchema = type({
  allowRestaurantOverride: type('boolean').describe(
    'Whether a restaurant should be allowed to delete this event, regardless of who raised it.',
  ),
  'category?': type('string').describe(
    'A free text category used to group multiple events. This field is not intended to be used by clients.',
  ),
  'duration?': type('string').describe(
    'Either a timespan in the HH:mm format or `untilTomorrow` (this will be the next day at 4:30 am +/- 10 minutes local time). Note if both duration and `endDate` are specified duration takes precedence.',
  ),
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  )
    .or('null')
    .describe('ISO 8601 format of the end datetime of the offline event.'),
  'legacyTempOfflineType?': LegacyTempOfflineStatusSchema,
  name: type('string').describe('Name of the offline event to be created.'),
  reason: type('string').describe('The reason for creating the offline event.'),
  restaurantIds: type('string').describe(
    'A comma separated list of the IDs of the restaurants to include in the offline event. No limit to the number accepted by the endpoint, but unexpected behaviour mat occur at more than 500 IDs.',
  ),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('ISO 8601 format of the start datetime of the offline event.'),
  '+': 'reject',
})

export type OfflineRestaurantsRequestModel = typeof OfflineRestaurantsRequestModelSchema.infer

export const OnlineItemsRequestSchema = type({
  'modifierIds?': type('string[]')
    .and(type('0 <= unknown[] <= 25'))
    .describe('Modifier identifiers. Maximum sum of 25 Variation and Modifier IDs.'),
  'variationIds?': type('string[]')
    .and(type('0 <= unknown[] <= 25'))
    .describe('Variation identifiers. Maximum sum of 25 Variation and Modifier IDs.'),
})

export type OnlineItemsRequest = typeof OnlineItemsRequestSchema.infer

export const OptimizelyDataSchema = type({
  'cdnUrl?': type('string | null').describe('Location of the Optimizely data file'),
  'dataFileRevision?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The index of the Optimizely revision'),
  '+': 'reject',
})

export type OptimizelyData = typeof OptimizelyDataSchema.infer

export const OrderGeoPositionSchema = type({
  'latitude?': type('number').describe("The latitude value of the customer's Geoposition."),
  'longitude?': type('number').describe("The longitude value of the customer's Geoposition."),
}).describe('Geoposition object containing latitude and longitude values.')

export type OrderGeoPosition = typeof OrderGeoPositionSchema.infer

export const OrderAddressSuccessResponseSchema = type({
  'address?': type('string[]').describe(
    "An array of strings containing lines of the customer's order address.",
  ),
  'city?': type('string').describe(
    "String value containing the city name of the customer's order address.",
  ),
  'email?': type('string').describe("The customer's email address."),
  'geoPosition?': type(OrderGeoPositionSchema)
    .or('null')
    .describe(
      "Geoposition object containing latitude and longitude values for the customer's order address",
    ),
  'name?': type('string').describe("The customer's name."),
  'phoneNumber?': type('string').describe("The customer's phone number."),
  'polygonName?': type('string').describe(
    "String value containing the polygon name of customer's order address (in tenants with no polygon name, will be the same as postcode).",
  ),
  'postCode?': type('string').describe(
    "String value containing the postcode of the customer's order address.",
  ),
  'serviceType?': type("'delivery' | 'collection'").describe(
    'Service Type associated with the order details.',
  ),
}).describe('The response object after successfully updating an order address.')

export type OrderAddressSuccessResponse = typeof OrderAddressSuccessResponseSchema.infer

export const OrderEligibleForRestaurantCompensationSchema = type({
  'IsEligible?': type('boolean').describe(
    'Flag that informs if the cancelled order is eligible for compensation',
  ),
  'OrderId?': type('string').describe('Id for the order'),
})

export type OrderEligibleForRestaurantCompensation =
  typeof OrderEligibleForRestaurantCompensationSchema.infer

export const OrderHistoryItemSchema = type({
  'detail?': type('string | null').describe('Additional information about status update'),
  'occurredAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 Date/Time of status update'),
  'orderState?': ClientOrderStateSchema.describe('State order was set to'),
  'updatedBy?': type('string | null').describe('User who made the status update'),
  '+': 'reject',
})

export type OrderHistoryItem = typeof OrderHistoryItemSchema.infer

export const OrderItemAccessorySchema = type({
  'accessoryName?': type('string | null').describe('Name of the accessory'),
  'groupId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Group id of the accessory',
  ),
  'id?': type('string | null').describe('Id of the accessory'),
  'itemReference?': type('string | null').describe(
    'Item reference uniquely identifying a product on the menu but not basket instance of a product',
  ),
  'name?': type('string | null').describe('Name of the accessory'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quantity of accessories',
  ),
  'totalPrice?': type('number').describe('Total price of the accessory'),
  '+': 'reject',
})

export type OrderItemAccessory = typeof OrderItemAccessorySchema.infer

export const OrderItemSchema = scope({
  OrderItemAccessorySchema: OrderItemAccessorySchema,
  OrderItemSchema: {
    'basketIds?': [
      'string[] | null',
      '@',
      "Array of basket id's that make up the item. Can be multiple due to Zeus' grouping of items",
    ],
    'comment?': ['string | null', '@', 'Additional comments'],
    'id?': ['string | null', '@', 'Basket Id of the order item'],
    'itemReference?': [
      'string | null',
      '@',
      'Item reference uniquely identifying a product on the menu but not basket instance of a product',
    ],
    'menuIdentifier?': ['string | null', '@', 'Just Eat menu identifier'],
    'menuNumber?': ['string | null', '@', 'Just Eat menu number'],
    'name?': ['string | null', '@', 'Name of the item'],
    'orderItemAccessories?': [
      'OrderItemAccessorySchema[] | null',
      '@',
      'Array of accessories for this item',
    ],
    'orderItems?': ['OrderItemSchema[] | null', '@', 'Array of sub items for this item'],
    'productCategory?': ['string | null', '@', 'Just Eat product category'],
    'productTypeId?': [
      'number.integer >= -2147483648 & number.integer <= 2147483647',
      '@',
      'Just Eat product type id',
    ],
    'quantity?': [
      'number.integer >= -2147483648 & number.integer <= 2147483647',
      '@',
      'Quantity of the item',
    ],
    'totalPrice?': ['number', '@', 'Total price of this item'],
    '+': 'reject',
  },
}).export().OrderItemSchema

export type OrderItem = typeof OrderItemSchema.infer

export const OrderNumberValiditySchema = type({
  'ComparisonOperator?': type('string | null').describe('The comparison operator (e.g. >, <, ==)'),
  'NumberOfOrders?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of orders for the comparison',
  ),
  '+': 'reject',
})

export type OrderNumberValidity = typeof OrderNumberValiditySchema.infer

export const OrderTypeSchema = type("'Collection' | 'Delivery' | 'Unknown'").describe(
  'Type of order',
)

export type OrderType = typeof OrderTypeSchema.infer

export const PaymentInfoSchema = type({
  'accountCreditAmount?': type('number').describe('Total amount paid for with account credit'),
  'cardAmount?': type('number').describe('Amount paid by card'),
  'cardFee?': type('number').describe('Card fee for the order'),
  'cardNumberLast4Digits?': type('string | null').describe('Last 4 digits of the payment card'),
  'currency?': type('string | null').describe('Name of the currency used for the order'),
  'deliveryCharge?': type('number').describe('Amount of cost that comes from delivery'),
  'discount?': type('number').describe('Total amount of discount'),
  'discountSource?': type('string | null').describe(
    'Source of discount (i.e. Just Eat or restaurant funded)',
  ),
  'feeText?': type('string | null').describe('Type of fee (`spanner`, `card`, `servicecharge`)'),
  'isCashPayment?': type('boolean').describe('Is it a cash order'),
  'leftToPay?': type('number').describe(
    'Amount left for customer to pay in cash after all vouchers and discounts removed from total',
  ),
  'taxes?': type(type({ '[string]': 'number' }))
    .or('null')
    .describe('Tax information for the order'),
  'totalPrice?': type('number').describe('Total price of the order'),
  'voucherAmount?': type('number').describe('Total amount paid for with a voucher'),
  '+': 'reject',
})

export type PaymentInfo = typeof PaymentInfoSchema.infer

export const RestaurantInfoSchema = type({
  'addressCity?': type('string | null').describe('Restaurant address city'),
  'addressLine1?': type('string | null').describe('Restaurant address line 1'),
  'geoLocation?': type(GeoLocationSchema).or('null').describe('Restaurant geolocation'),
  'name?': type('string | null').describe('Restaurant name'),
  'phoneNumber?': type('string | null').describe('Restaurant phone number'),
  'postalCode?': type('string | null').describe('Restaurant name'),
  'vatRegistrationNumber?': type('string | null').describe('Restaurant VAT registration number'),
  'website?': type('string | null').describe('Restaurant website'),
  '+': 'reject',
})

export type RestaurantInfo = typeof RestaurantInfoSchema.infer

export const PartnerInfoSchema = type({
  'friendlyOrderReference?': type('string | null').describe('Friendly order reference'),
  'orderReference?': type('string | null').describe(
    'Reference that partner uses to identify the order',
  ),
  'partnerId?': type('string | null').describe('Partner id of the source'),
  'partnerName?': type('string | null').describe('Partner name of the source'),
  'source?': type('string | null').describe(
    'Where did the order originate (Just Eat, third party etc.)',
  ),
  '+': 'reject',
})

export type PartnerInfo = typeof PartnerInfoSchema.infer

export const OrderPadClientOrderSchema = type({
  'acceptedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 Date/Time order was accepted by the restaurant'),
  'acceptedFor?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 Date/Time time due at the point of acceptance'),
  'addressLines?': type('string[] | null').describe('Customer address'),
  'asSoonAsPossible?': type('boolean').describe('Will be false if order was a preorder'),
  'attemptedDeliveryQuery?': type(AttemptedDeliveryQuerySchema)
    .or('null')
    .describe('Details of any attempted delivery query attached to the order'),
  'badItemClaims?': type(type(BadItemClaimSchema).array())
    .or('null')
    .describe('A list of bad item claims attached to the order'),
  'cancellationInfo?': type(CancellationInfoSchema)
    .or('null')
    .describe('Details of any cancellation attached to the order'),
  'cancelledAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 Date/Time order was cancelled'),
  'city?': type('string | null').describe('Customer city'),
  'customerId?': type('string | null').describe('Platform customer id'),
  'customerNote?': type('string | null').describe('Customer added notes'),
  'deliveredAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO 8601 Date/Time order was delivered'),
  'deliveryDriverInfo?': type(DeliveryDriverInfoSchema)
    .or('null')
    .describe('Delivery driver information'),
  'deliveryDriverUsername?': type('string | null').describe(
    'Delivery drivers user name (usually their phone number)',
  ),
  'deliveryNote?': type('string | null').describe('Delivery specific notes'),
  'eposState?': EposStateSchema.describe(
    'Current state of sending the order to the restaurants EPOS system',
  ),
  'estimatedDeliveryTimeInSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('How long until order will be delivered in seconds (RDS only)'),
  'estimatedHandoverTimeInSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('How long until order needs to be handed over to driver in seconds (RDS only)'),
  'externalCustomerId?': type('string | null').describe(
    'Customer id restaurants can use to identify customer',
  ),
  'id?': type('string | null').describe('Id used to identify the order in Zeus'),
  'isPreorder?': type('boolean').describe('Whether order is a preorder'),
  'isRdsOrder?': type('boolean').describe('Will be true if delivery is being arranged by Just Eat'),
  'lateOrderCompensationQuery?': type(LateOrderCompensationQuerySchema)
    .or('null')
    .describe('Details of any late order compensation query attached to the order'),
  'lateOrderInfo?': type(LateOrderInfoSchema)
    .or('null')
    .describe('Details of any late order query attached to the order'),
  'location?': type(GeoLocationSchema).or('null').describe('Geo location of the customers address'),
  'missingItemClaims?': type(type(MissingItemClaimSchema).array())
    .or('null')
    .describe('A list of missing item claims attached to the order'),
  'modernId?': type('string | null').describe('Just Eat modern order id'),
  'name?': type('string | null').describe('Customer name'),
  'notes?': type('string | null').describe('General order notes'),
  'orderHistory?': type(type(OrderHistoryItemSchema).array())
    .or('null')
    .describe('Ordered history of status updates to the order and when they happened'),
  'orderItems?': type(type(OrderItemSchema).array()).or('null').describe('A list of order items'),
  'orderState?': ClientOrderStateSchema.describe('Current state of the order'),
  'orderType?': OrderTypeSchema.describe('Type of order (collection or delivery)'),
  'paymentInfo?': type(PaymentInfoSchema).or('null').describe('Payment details for the order'),
  'phone?': type('string | null').describe(
    'Customer phone number (will be phone masking number in markets when enabled)',
  ),
  'phoneMaskingCode?': type('string | null').describe(
    'Code to use when calling customer phone masking number about this order',
  ),
  'postcode?': type('string | null').describe('Customer postcode'),
  'preferredTimeDue?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Current agreed delivery time of the order'),
  'prepareOrderFor?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO 8601 Date/Time when order should be prepared for'),
  'previousOrders?': type('string | null').describe(
    'Number of previous Just Eat orders by the customer',
  ),
  'previousOrdersToRestaurant?': type('string | null').describe(
    'Number of previous orders by the customer to this restaurant',
  ),
  'rdsPickupTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO 8601 Date/Time when order will be picked up by RDS partner'),
  'receivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 Date/Time order was paid'),
  'restaurantId?': type('string | null').describe('Restaurant Id of the order'),
  'restaurantInformation?': type(RestaurantInfoSchema)
    .or('null')
    .describe('Restaurant information for the order'),
  'sourcePartner?': type(PartnerInfoSchema)
    .or('null')
    .describe('Information about the source of the order (Just Eat, Third Party etc.)'),
  'startOrderPreparationAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO 8601 Date/Time for restaurant to start preparing the order'),
  'timeDue?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Current agreed delivery time of the order'),
  'withDriverAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO 8601 Date/Time order was handed over to driver'),
  '+': 'reject',
})

export type OrderPadClientOrder = typeof OrderPadClientOrderSchema.infer

export const OrderStateChangeSchema = type({
  newState: ClientOrderStateSchema.describe('New order state'),
  'timeAcceptedFor?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('If accepting order what date time (with offset) are you accepting it for'),
  '+': 'reject',
})

export type OrderStateChange = typeof OrderStateChangeSchema.infer

export const OrderTimeSuccessResponseSchema = type({
  'asap?': type('boolean').describe(
    'True if the user has selected as soon as possible on the order, else false',
  ),
  'dateTime?': type('string').describe('The time the customer has requested their order for.'),
  'orderable?': type('boolean').describe(
    'Boolean value indicating whether the current basket is orderable.',
  ),
  'utcOrderTime?': type('string').describe(
    'The time (in UTC) the customer has requested their order for',
  ),
}).describe('The response object for successful updates to order time.')

export type OrderTimeSuccessResponse = typeof OrderTimeSuccessResponseSchema.infer

export const OrderpadMenuItemSchema = type({
  'id?': type('string | null').describe('The id of the menu item'),
  'isOutOfStock?': type('boolean').describe('Is this menu item out of stock'),
  'name?': type('string | null').describe('Name of the menu item'),
  '+': 'reject',
})

export type OrderpadMenuItem = typeof OrderpadMenuItemSchema.infer

export const OrderpadSetupTypeSchema = type("'Unknown' | 'SignUp' | 'Upgrade' | 'Swap'").describe(
  'Type of order pad set up',
)

export type OrderpadSetupType = typeof OrderpadSetupTypeSchema.infer

export const OrdersDataSchema = type({
  'unreceivedOrders?': type('string[] | null').describe(
    'List of all changed orders for a restaurant',
  ),
  '+': 'reject',
})

export type OrdersData = typeof OrdersDataSchema.infer

export const PagedAfterOnlyCursorResponseSchema = type({
  'paging?': type({
    'cursors?': type({
      'after?': type('string').describe(
        'Cursor parameter to use in the next request to the resource to fetch the next page of data.',
      ),
    }).describe('Consists of cursors markers used in forward only pagination.'),
  }).describe('Consists of pagination information.'),
})

export type PagedAfterOnlyCursorResponse = typeof PagedAfterOnlyCursorResponseSchema.infer

export const PagedAvailabilitiesResponseSchema = type(PagedAfterOnlyCursorResponseSchema).and(
  type({
    'availabilities?': type(AvailabilitySchema)
      .array()
      .describe("List of availabilities for a given restaurant's menu."),
  }),
)

export type PagedAvailabilitiesResponse = typeof PagedAvailabilitiesResponseSchema.infer

export const PagedCategoriesResponseSchema = type(PagedAfterOnlyCursorResponseSchema).and(
  type({
    'categories?': type(CategoryBaseSchema)
      .array()
      .describe("List of categories for a given restaurant's menu."),
  }),
)

export type PagedCategoriesResponse = typeof PagedCategoriesResponseSchema.infer

export const PagedCategoryItemsResponseSchema = type(PagedAfterOnlyCursorResponseSchema).and(
  type({
    'itemIds?': type('string[]').describe(
      'List of item IDs which are assigned to the specified category',
    ),
  }),
)

export type PagedCategoryItemsResponse = typeof PagedCategoryItemsResponseSchema.infer

export const PagedDealItemVariationResponseSchema = type(PagedAfterOnlyCursorResponseSchema).and(
  type({
    'dealItemVariations?': type(DealItemVariationSchema)
      .array()
      .describe('List of deal item variations which form the specified deal group'),
  }),
)

export type PagedDealItemVariationResponse = typeof PagedDealItemVariationResponseSchema.infer

export const StorageSchema = type({
  'stgInstruction?': type('string | null').describe('Storage/Usage instructions'),
})

export type Storage = typeof StorageSchema.infer

export const ProductFoodSafetySchema = type({
  'additives?': type(type(AdditiveSchema).array())
    .and(type('0 <= unknown[] <= 26'))
    .describe('List of additives'),
  'allergens?': type(type(AllergenSchema).array())
    .and(type('0 <= unknown[] <= 29'))
    .describe('List of allergens'),
  'id?': type('string').describe('Encrypted Product/Addon Id'),
  'ingredients?': type(type(IngredientsSchema).array())
    .and(type('0 <= unknown[] <= 80'))
    .describe('List of ingredients'),
  'manufacturer?': ManufacturerSchema.describe('Object for manufacturer data'),
  'nutritional?': NutritionalSchema.describe('Object for nutritional data'),
  'storage?': StorageSchema.describe('Object for storage data'),
  'type?': type('string').describe('Product or Addon'),
  '+': 'reject',
})

export type ProductFoodSafety = typeof ProductFoodSafetySchema.infer

export const PagedFoodSafetyResponseSchema = type(PagedAfterOnlyCursorResponseSchema).and(
  type({
    'data?': type(type(ProductFoodSafetySchema).array())
      .and(type('0 <= unknown[] <= 500'))
      .describe('List of Products with food safety data.'),
  }),
)

export type PagedFoodSafetyResponse = typeof PagedFoodSafetyResponseSchema.infer

export const PagedMenuDealGroupsResponseSchema = type(PagedAfterOnlyCursorResponseSchema).and(
  type({
    'dealGroups?': type(MenuDealGroupBaseSchema)
      .array()
      .describe("List of deal groups for the given menu item on the given restaurant's menu"),
  }),
)

export type PagedMenuDealGroupsResponse = typeof PagedMenuDealGroupsResponseSchema.infer

export const PagedMenuItemsResponseSchema = type(PagedAfterOnlyCursorResponseSchema).and(
  type({
    'items?': type(MenuItemBaseSchema)
      .array()
      .describe("List of menu items for a given restaurant's menu."),
  }),
)

export type PagedMenuItemsResponse = typeof PagedMenuItemsResponseSchema.infer

export const PagedMenuModifierGroupsResponseSchema = type(PagedAfterOnlyCursorResponseSchema).and(
  type({
    'modifierGroups?': type(MenuModifierGroupSchema)
      .array()
      .describe("List of modifier groups for the given menu item on the given restaurant's menu"),
  }),
)

export type PagedMenuModifierGroupsResponse = typeof PagedMenuModifierGroupsResponseSchema.infer

export const PagedVariationsResponseSchema = type(PagedAfterOnlyCursorResponseSchema).and(
  type({
    'variations?': type(VariationSchema)
      .array()
      .describe("List of variations for the given menu item on the given restaurant's menu"),
  }),
)

export type PagedVariationsResponse = typeof PagedVariationsResponseSchema.infer

export const PasswordResetFlowResponseSchema = type({
  'email?': type('string').describe("The consumer's email address."),
  'globalUserId?': type('string').describe('Global identifier for consumer and tenant.'),
})

export type PasswordResetFlowResponse = typeof PasswordResetFlowResponseSchema.infer

export const RequestRestaurantSchema = type({
  'menuId?': type('string').describe("Id of the restaurant's menu"),
  restaurantId: type('string').describe('Id of the restaurant'),
})

export type RequestRestaurant = typeof RequestRestaurantSchema.infer

export const PredictiveSearchRequestSchema = type({
  'location?': type('string').describe("User's location"),
  restaurants: type(type(RequestRestaurantSchema).array())
    .and(type('unknown[] <= 2000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Restaurants that can be included in the search'),
  searchTerm: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("User's search term - at least one character required"),
})

export type PredictiveSearchRequest = typeof PredictiveSearchRequestSchema.infer

export const PredictiveSearchResponseItemSchema = type({
  'category?': type("'Restaurant' | 'Cuisine' | 'Dish'").describe('Grouping to which term belongs'),
  'suggestedTerm?': type('string').describe('Suggested search term'),
})

export type PredictiveSearchResponseItem = typeof PredictiveSearchResponseItemSchema.infer

export const PredictiveSearchResponseSchema = type({
  'suggestions?': type(type(PredictiveSearchResponseItemSchema).array())
    .and(type('unknown[] <= 10'))
    .describe('Ordered list of suggested term completions'),
})

export type PredictiveSearchResponse = typeof PredictiveSearchResponseSchema.infer

export const ProductRecommendationsResponseSchema = type({
  'recommendations?': type(
    type({
      'confidence?': type('number').describe(
        'Gets or sets the confidence level of this recommendation (between 0 and 1).',
      ),
      'imageUrl?': type('string').describe(
        'The URL of the image, if available, to display with the view',
      ),
      'productId?': type('string').describe(
        'Gets or sets the id of the product that is being recommended.',
      ),
    }).describe('Contains information for a single recommended product.'),
  )
    .array()
    .describe('Gets or sets an array of products that are recommended for the source product.'),
  'renderWithView?': type('string').describe(
    'Gets or sets the name of the UI component that the client should use to display the recommendations,\r\nwhich is taken from the experiment data for the user.',
  ),
  'restaurantId?': type('string').describe('Gets or sets the restaurant id'),
}).describe('Contains all recommendations for a product.')

export type ProductRecommendationsResponse = typeof ProductRecommendationsResponseSchema.infer

export const ProductWithOfflineStatusSchema = type({
  'CategoryIds?': type('string[]').describe('List of Category IDs this product belongs to.'),
  'Description?': type('string').describe('Product description.'),
  'Id?': type('string').describe('Product identifier.'),
  'IsOffline?': type('boolean').describe('True if this Product is not available to purchase.'),
  'Name?': type('string').describe('Product name.'),
  'NextAvailableAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time when product will be brought back online.'),
  'Price?': type({
    'CurrencyCode?': type('string').describe('The currency of this Price in ISO 4217 format.'),
    'Value?': type('number').describe('The value of this Price in the minor unit of the currency.'),
  }).describe('The price of this Product.'),
}).describe('Product.')

export type ProductWithOfflineStatus = typeof ProductWithOfflineStatusSchema.infer

export const ProductsResponseSchema = type({
  'Paging?': type({
    'Cursors?': type({
      'After?': type('string').describe(
        'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached.',
      ),
    }).describe('Consists of cursors markers used in pagination.'),
  }).describe('Consists of pagination information.'),
  'Products?': type(ProductWithOfflineStatusSchema)
    .array()
    .describe('List of products for a given restaurant.'),
})

export type ProductsResponse = typeof ProductsResponseSchema.infer

export const PromotedPlacementActivePlacementSchema = type({
  'availableActions?': type("'adjustBudget' | 'cancel' | 'pause' | 'resume' | 'undoCancel'")
    .array()
    .describe('A list of the currently supported actions for this placement.'),
  deliveryArea: type('string').describe('The postcode or location that the placement applies to.'),
  placementId: type('string').describe('The unique identifier of the placement.'),
  purchaseDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time at which this placement was purchased.'),
  status: type({
    'budget?': type({
      code: type("'budgetLow' | 'budgetExhausted'").describe(
        "The status code that describes this placement's current budget status.",
      ),
      '+': 'delete',
    }).describe('The budget status of this placement.'),
    'contract?': type({
      'cancellableAfterDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time after which this placement may be cancelled. Available if the status code is `inNonCancellablePeriod`.',
      ),
      code: type("'inNonCancellablePeriod' | 'cancelled'").describe(
        "The status code that describes this placement's contract status.",
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time at which this placement will end. Available if the status code is "cancelled".',
      ),
      '+': 'delete',
    }).describe("The status of this placement's contract."),
    'pause?': type({
      code: type("'paused'").describe(
        "The status code that describes this placement's pause status.",
      ),
      'pauseDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time at which this placement was paused as a result of a manual action. Available if the status code is "paused".',
      ),
      'resumeDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time at which this placement is scheduled to be resumed. Available if the status code is "paused" and a resume date was specified.',
      ),
      '+': 'delete',
    }).describe('The pause status of this placement.'),
  }).describe(
    "Contains status information for different aspects of this placement. 'normal' status is assumed if no additional status information is available.",
  ),
  weeklyBudget: type({
    maximumAllowable: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The maximum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget that exceeds this amount.',
    ),
    minimumAllowable: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The minimum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget lower than this amount.',
    ),
    recommended: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The recommended budget for this week so that the budget does not run out in the smallest unit of local currency (e.g., pence).',
    ),
    remaining: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The remaining budget for this week in the smallest unit of local currency (e.g., pence).',
    ),
    total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The total budget for this week in the smallest unit of local currency (e.g., pence).',
    ),
  }).describe('Contains information about the weekly budget for this placement.'),
  '+': 'delete',
})

export type PromotedPlacementActivePlacement = typeof PromotedPlacementActivePlacementSchema.infer

export const PromotedPlacementActivePlacementsForRestaurantResponseSchema = type({
  'contract?': type({
    'nonCancellablePeriodEndDate?': type('string').describe(
      'The UTC time after which the non-cancellable period ends for this restaurant. If not specified, this restaurant has week-by-week rolling contracts.',
    ),
  }).describe('Information about the contract for this restaurant.'),
  'metadata?': type({
    'currency?': type('string').describe(
      'The currency used for the budget data in ISO 4217 format, e.g., GBP, EUR or AUD.',
    ),
    'effectiveDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC time at which the request was processed for relative time calculations.'),
    '+': 'delete',
  }).describe('Additional metadata that may assist the rendering of the response.'),
  placements: type(PromotedPlacementActivePlacementSchema)
    .array()
    .describe('List of promoted placements active for a given restaurant.'),
  '+': 'delete',
})

export type PromotedPlacementActivePlacementsForRestaurantResponse =
  typeof PromotedPlacementActivePlacementsForRestaurantResponseSchema.infer

export const PromotedPlacementAvailablePlacementSchema = type({
  deliveryArea: type('string').describe(
    'The postcode or location that is available for starting a placement.',
  ),
  'inAllowList?': type('boolean').describe(
    'Indicates whether this placement is in the allow list for self-service purchase by the restaurant partner.',
  ),
  weeklyBudget: type({
    maximumAllowable: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The maximum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget that exceeds this amount.',
    ),
    minimumAllowable: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The minimum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget lower than this amount.',
    ),
    recommended: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The recommended budget for this week so that the budget does not run out in the smallest unit of local currency (e.g., pence).',
    ),
    '+': 'delete',
  }).describe('Contains information about the required weekly budget for this placement location.'),
  '+': 'delete',
})

export type PromotedPlacementAvailablePlacement =
  typeof PromotedPlacementAvailablePlacementSchema.infer

export const PromotedPlacementAvailablePlacementsForRestaurantResponseSchema = type({
  'metadata?': type({
    'currency?': type('string').describe(
      'The currency used for the budget data in ISO 4217 format, e.g., GBP, EUR or AUD.',
    ),
    'effectiveDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC time at which the request was processed for relative time calculations.'),
    'timeZone?': type('string').describe(
      "The restaurant's timezone in IANA format, e.g., Europe/London.",
    ),
    '+': 'delete',
  }).describe('Additional metadata that may assist the rendering of the response.'),
  'placements?': type(PromotedPlacementAvailablePlacementSchema)
    .array()
    .describe('List of promoted placements available for purchase for a given restaurant.'),
  '+': 'delete',
})

export type PromotedPlacementAvailablePlacementsForRestaurantResponse =
  typeof PromotedPlacementAvailablePlacementsForRestaurantResponseSchema.infer

export const PromotedPlacementCancelPlacementRequestSchema = type(
  type({
    cancellationEffective: type("'atEndOfWeek'").describe(
      'When the cancellation should take effect.',
    ),
    '+': 'delete',
  }),
).or(
  type({
    cancellationEffective: type("'atSpecifiedTime'").describe(
      'When the cancellation should take effect.',
    ),
    cancellationTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC time at which the cancellation should take effect.'),
    '+': 'delete',
  }),
)

export type PromotedPlacementCancelPlacementRequest =
  typeof PromotedPlacementCancelPlacementRequestSchema.infer

export const PromotedPlacementCandidateRestaurantSchema = type({
  'rank?': type('number').describe(
    'The relative rank of this candidate restaurant in relation to others in the response. A smaller number indicates that this restaurant should be shown closer to the beginning of the list.',
  ),
  'restaurantId?': type('string').describe('The unique identifier of the candidate restaurant.'),
  '+': 'delete',
})

export type PromotedPlacementCandidateRestaurant =
  typeof PromotedPlacementCandidateRestaurantSchema.infer

export const PromotedPlacementCandidateRestaurantsResponseSchema = type({
  'candidateRestaurants?': type(PromotedPlacementCandidateRestaurantSchema)
    .array()
    .describe('An array of candidate restaurants that are available for Promoted Placement.'),
  'metadata?': type({
    'availableFilteredPositions?': type('number').describe(
      'The number of Promoted Placement positions available in this location when displaying a filtered list of restaurants.',
    ),
    'availableUnfilteredPositions?': type('number').describe(
      'The number of Promoted Placement positions available in this location when displaying the full list of restaurants.',
    ),
    '+': 'delete',
  }).describe(
    'Contains additional metadata that may affect the rendering of Promoted Placement candidate restaurants.',
  ),
  '+': 'reject',
})

export type PromotedPlacementCandidateRestaurantsResponse =
  typeof PromotedPlacementCandidateRestaurantsResponseSchema.infer

export const PromotedPlacementPlacementInsightsSchema = type({
  'metadata?': type({
    'currency?': type('string').describe(
      'The currency used in the reports in ISO 4217 format, e.g., GBP, EUR or AUD.',
    ),
    '+': 'delete',
  }).describe('Additional metadata that may assist the rendering of the response.'),
  reports: type({
    '[string]': type({
      data: type({
        'overall?': type({
          menuViews: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The total number of menu views.',
          ),
          newCustomers: type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The total number of new customers.'),
          orderValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The total order value in the smallest unit of local currency (e.g., pence).',
          ),
          orders: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The total number of orders.',
          ),
          '+': 'delete',
        }).describe('Total values for this period.'),
        'promotedPlacement?': type({
          menuViews: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The total number of promoted menu views.',
          ),
          newCustomers: type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The total number of new customers as a result of promoted placement.'),
          orderValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The total order value resulting from promoted placement orders in the smallest unit of local currency (e.g., pence).',
          ),
          orders: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The total number of orders resulting from promoted placement menu views.',
          ),
          placementSpend: type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'The total amount spent on promoted placement in the smallest unit of local currency (e.g., pence).',
          ),
          '+': 'delete',
        }).describe('Total values for promoted placement in this period.'),
        '+': 'delete',
      }).describe('The placement insights data for this report period.'),
      period: type({
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC time at which this report was generated.'),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The end date of this report period.'),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The start date of this report period.'),
      }).describe('Describes the time period for this report.'),
      '+': 'delete',
    }).describe('A report for a given time period.'),
  }).describe('Reports keyed by the name of specific time periods.'),
  '+': 'delete',
})

export type PromotedPlacementPlacementInsights =
  typeof PromotedPlacementPlacementInsightsSchema.infer

export const PropertiesSchema = type({
  'accuracyScore?': type('number >= 1 & number <= 100').describe(
    'Just Eat Takeaway address accuracy score',
  ),
  'geocodingProvider?': type('string').describe('the geocoding provider'),
  'matchScore?': type('number >= 1 & number <= 100').describe(
    'Just Eat Takeaway address match score',
  ),
}).describe('Geometry information for consumers location')

export type Properties = typeof PropertiesSchema.infer

export const PushNotificationRegistrationUpdateSchema = type({
  'appType?': AppTypeSchema.describe('Application type'),
  'pushNotificationToken?': type('string | null').describe('Push notification token'),
  '+': 'reject',
})

export type PushNotificationRegistrationUpdate =
  typeof PushNotificationRegistrationUpdateSchema.infer

export const PutProductBackOnTheMenuCommandSchema = type({
  'deletedBy?': type('string | null').describe(
    'Application which requested operation e.g. Orderpad, RestaurantApp',
  ),
  'productIds?': type('string[] | null').describe('List of product Ids to be brought back online'),
  'requestedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Request date and time in ISO 8601 format'),
  '+': 'reject',
})

export type PutProductBackOnTheMenuCommand = typeof PutProductBackOnTheMenuCommandSchema.infer

export const RedeemCommandSchema = type({ 'pin?': 'string' })

export type RedeemCommand = typeof RedeemCommandSchema.infer

export const RedeemCommandResponseSchema = type({
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type RedeemCommandResponse = typeof RedeemCommandResponseSchema.infer

export const RedeemPaycodeCommandSchema = type({ 'paycode?': 'string' })

export type RedeemPaycodeCommand = typeof RedeemPaycodeCommandSchema.infer

export const RedeemPaycodeResponseSchema = type({
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type RedeemPaycodeResponse = typeof RedeemPaycodeResponseSchema.infer

export const RedeliverOrderResolutionSchema = type({
  'NewDueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Updated due date for delivery of the order'),
  'Status?': type("'DriverAtAddress' | 'Repreparing'").describe('The current status of the order'),
})

export type RedeliverOrderResolution = typeof RedeliverOrderResolutionSchema.infer

export const RegistrationRequestSchema = type({
  'appType?': AppTypeSchema.describe('Application type'),
  'password?': type('string | null').describe('Password'),
  'pushNotificationId?': type('string | null').describe(
    'The id used in push notification registration',
  ),
  'username?': type('string | null').describe('Username'),
  '+': 'reject',
})

export type RegistrationRequest = typeof RegistrationRequestSchema.infer

export const RegistrationResponseSchema = type({
  'appType?': type('string | null').describe('Application type'),
  'restaurantId?': type('string | null').describe('The Id of the restaurant'),
  'token?': type('string | null').describe('Created authentication token'),
  'userId?': type('string | null').describe('The Id of the user'),
  '+': 'reject',
})

export type RegistrationResponse = typeof RegistrationResponseSchema.infer

export const ReplaceRestaurantMenuRequestSchema = type({
  'fileKeys?': type(
    type('string').describe(
      'path to the new menu file that Was uploaded to the certain AWS s3 bucket',
    ),
  )
    .array()
    .describe(
      'Array of paths to the new menu files that were uploaded to the certain AWS s3 bucket',
    ),
}).describe('request containing links in s3 to new menu files')

export type ReplaceRestaurantMenuRequest = typeof ReplaceRestaurantMenuRequestSchema.infer

export const RestaurantCapabilitiesPaymentTypeItemSchema = type({
  'cardTypes?': type("'AMEX' | 'DK' | 'MASTERCARD' | 'VISA' | 'VISADK'")
    .array()
    .describe('List of card types (only applies to `Card` payment type)'),
  'maxOrderValueCents?': type('number').describe(
    'Max order value in smallest unit of relevant currency (only applies to `Cash` payment type)',
  ),
  'paymentType?': type("'ApplePay' | 'Card' | 'Cash' | 'GooglePay' | 'PayPal' | 'VCO'").describe(
    'The payment type',
  ),
  'selected?': type('boolean').describe('Flag to indicate if the payment type has been selected'),
  'token?': type('string').describe(
    'Token to be used with the payment type (only applies to `PayPal` payment type)',
  ),
  'voucherAvailable?': type('boolean').describe(
    'Flag to indicate if vouchers are available for the payment type',
  ),
})

export type RestaurantCapabilitiesPaymentTypeItem =
  typeof RestaurantCapabilitiesPaymentTypeItemSchema.infer

export const RestaurantCapabilitiesResponseSchema = type({
  'availablePaymentTypes?': type(RestaurantCapabilitiesPaymentTypeItemSchema)
    .array()
    .describe('List of available payment types'),
  'feeConfig?': type({
    'amountCents?': type('number').describe('The fee amount in smallest unit of relevant currency'),
  }).describe('Details of any additional fees'),
})

export type RestaurantCapabilitiesResponse = typeof RestaurantCapabilitiesResponseSchema.infer

export const RestaurantCommentsOnReviewSchema = type({
  'restaurantComments?': type('string').describe(
    'Restaurant comments in response on the customer review',
  ),
})

export type RestaurantCommentsOnReview = typeof RestaurantCommentsOnReviewSchema.infer

export const RestaurantFinanceDetailsSchema = type({
  'paymentMode?': type("'CardOnly' | 'CardAndCash' | null").describe('Current payment mode'),
  '+': 'reject',
})

export type RestaurantFinanceDetails = typeof RestaurantFinanceDetailsSchema.infer

export const RestaurantSupportDetailsSchema = type({
  'phoneNumber?': type('string | null').describe('Phone number of the restaurant'),
  '+': 'reject',
})

export type RestaurantSupportDetails = typeof RestaurantSupportDetailsSchema.infer

export const RestaurantTempOfflineSchema = type({
  'categories?': type('string[] | null').describe('List of current temp offline categories'),
  'type?': type(
    "'CancellationOutsideWindow' | 'Unset' | 'TempOffline' | 'ClosedToday' | 'ClosedDueTo' | 'OnVacationOpens' | 'OnVacationClosed' | 'None' | 'ClosedDueToEvent' | 'ClosedDueToEmergency' | 'FailedJctConnection' | 'NoTrOverride' | 'IgnoredOrders' | 'ClosedByTempOfflineTool'",
  )
    .or('null')
    .describe('Temp offline type'),
  '+': 'reject',
})

export type RestaurantTempOffline = typeof RestaurantTempOfflineSchema.infer

export const RestaurantConfigurationSchema = type({
  'addressCity?': type('string | null').describe('Address city'),
  'addressLine1?': type('string | null').describe('Address line 1'),
  'brandName?': type('string | null').describe('Name of the brand this restaurant belongs to'),
  'financeDetails?': RestaurantFinanceDetailsSchema.describe('Restaurant finance details'),
  'geoLocation?': GeoLocationSchema.describe('Geo location details'),
  'isDmsEnabled?': type('boolean').describe('Is DMS enabled'),
  'isFlypayEposEnabled?': type('boolean').describe('Is Flypay enabled'),
  'isRdsRestaurant?': type('boolean').describe('Is it RDS restaurant'),
  'logoUrl?': type('string | null').describe('Logo URL'),
  'name?': type('string | null').describe('Name of the restaurant'),
  'phoneNumber?': type('string | null').describe('Phone number'),
  'postalCode?': type('string | null').describe('Post code of the restaurant'),
  'supportDetails?': RestaurantSupportDetailsSchema.describe('Restaurant support details'),
  'tempOffline?': RestaurantTempOfflineSchema.describe('Details of temp offline'),
  'website?': type('string | null').describe('Web site address of the restaurant'),
  '+': 'reject',
})

export type RestaurantConfiguration = typeof RestaurantConfigurationSchema.infer

export const RestaurantDeliveryFeesSchema = type({
  'bands?': type(
    type({
      'fee?': type('number').describe(
        'The delivery fee, in the smallest unit of local currency (e.g. pence).',
      ),
      'minimumAmount?': type('number').describe(
        'The minimum order value (excluding fees) when this fee band applies. The fee with the highest `minimumAmount` that is less than or equal to order value applies. This is in the smallest unit of local currency (e.g. pence).',
      ),
    }),
  )
    .array()
    .describe('Collection of delivery fee bands'),
  'minimumOrderValue?': type('number').describe(
    'The minimum order value (excluding fees) required, in the smallest unit of local currency (e.g. pence).',
  ),
  'restaurantId?': type('string').describe('The identifier of the restaurant'),
})

export type RestaurantDeliveryFees = typeof RestaurantDeliveryFeesSchema.infer

export const RestaurantDetailsLocationPositionSchema = type({
  'coordinates?': type('number[]').and(type('unknown[] == 2')).describe('longitude and latitude'),
  'type?': type("'Point'").describe('type of primitive'),
}).describe('Geoposition of the restaurant in GeoJSON format')

export type RestaurantDetailsLocationPosition = typeof RestaurantDetailsLocationPositionSchema.infer

export const RestaurantDetailsLocationSchema = type({
  'city?': type('string').describe('City of the restaurant'),
  'country?': type('string').describe('Country of the restaurant'),
  'geoPosition?': RestaurantDetailsLocationPositionSchema.describe('Geoposition of the restaurant'),
  'postalCode?': type('string').describe('Post code of the restaurant'),
  'region?': type('string').describe('Region of the restaurant'),
  'streetAddress?': type('string').describe('Street address of the restaurant'),
}).describe('Location of the restaurant')

export type RestaurantDetailsLocation = typeof RestaurantDetailsLocationSchema.infer

export const RestaurantDetailsResponseSchema = type({
  'allergenInformation?': type({
    'phoneNumber?': type('string').describe('Phone number to contact restaurant about allergens'),
    'url?': type('string').describe('Page with information about allergens'),
  }).describe('Allergen details of the restaurant'),
  'contactOptions?': type({
    'emails?': type(
      type({
        'email?': type('string').describe('Email contact'),
        'usedFor?': type(
          type(
            type("'Default' | 'Invoice'").describe('Array containing labels specifying email'),
          ).array(),
        )
          .and(type('unknown[] <= 3'))
          .describe('Type of email contacts'),
      }).describe('An item in emails array containing an email with label'),
    )
      .array()
      .describe('Array containing an email with label items'),
    'phoneNumbers?': type(
      type(
        type({
          'phoneNumber?': type('string').describe('Phone number'),
          'usedFor?': type(
            type(
              type("'Default' | 'Owner' | 'Alternative'").describe(
                'Array containing labels specifying phone number',
              ),
            ).array(),
          )
            .and(type('unknown[] <= 3'))
            .describe('Type of phone number contacts'),
        }).describe('An item in emails array containing an email with label'),
      ).array(),
    )
      .and(type('unknown[] <= 3'))
      .describe('Array containing a phone number with label items'),
  }).describe('Contact details of the restaurant'),
  'cuisines?': type(type('string').describe('Cuisine name'))
    .array()
    .describe('Array of cuisines of restaurant'),
  'id?': type('string').describe('A unique identifier at tenant level for a given restaurant'),
  'legalInformation?': type({
    'companyNumber?': type('string').describe('Company number of the restaurant'),
    'registeredName?': type('string').describe('Legal company name of the restaurant'),
  }).describe('Legal information of the restaurant'),
  'location?': RestaurantDetailsLocationSchema.describe('Location of the restaurant'),
  'name?': type('string').describe('The name of the restaurant.'),
}).describe('response containing details of the restaurant')

export type RestaurantDetailsResponse = typeof RestaurantDetailsResponseSchema.infer

export const RestaurantETAsSchema = type(
  type({
    'etaAtRestaurant?': type('number').describe('Your best estimation in minutes'),
    'restaurantId?': type('string').describe('The unique identifier of the restaurant.'),
  }),
).array()

export type RestaurantETAs = typeof RestaurantETAsSchema.infer

export const RestaurantErrorResponseSchema = type({
  'errorCode?': type('string').describe(
    'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
  ),
  'errorId?': type('string').describe(
    'A value that helps identify this response back to logs, so we can easily find this specific fault',
  ),
  'message?': type('string').describe(
    'Specific details about the error that may assist the you in resolving the issue',
  ),
  'requestId?': type('string').describe(
    'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
  ),
  'statusCode?': type('string').describe('Http response status code'),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date-time when this request was processed'),
})

export type RestaurantErrorResponse = typeof RestaurantErrorResponseSchema.infer

export const RestaurantFeesSchema = type({
  'bagFee?': FeeSchema.describe('A fee applied for bags used for delivery and collection orders'),
}).describe('An object encapsulating all possible fees which a restaurant can apply to itself')

export type RestaurantFees = typeof RestaurantFeesSchema.infer

export const RestaurantInvoiceDownloadInformationSchema = type({
  'downloadUrl?': type('string').describe('The URL to download invoice content'),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time when the download URL expires and becomes invalid to download invoice content',
  ),
}).describe('An information to download invoice content')

export type RestaurantInvoiceDownloadInformation =
  typeof RestaurantInvoiceDownloadInformationSchema.infer

export const RestaurantInvoiceSummarySchema = type({
  'accountBalance?': type('number').describe(
    'Restaurant account balance at the end of the invoice period in smallest unit of relevant currency',
  ),
  'createdDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The invoice created date'),
  'currencyCode?': type('string').describe(
    'The ISO-4217 currency code associated with the invoice',
  ),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The end date of the invoice period'),
  'id?': type('string').describe('The Id of the invoice'),
  'invoiceAmount?': type('number').describe(
    'Invoice amount for the invoice period in smallest unit of relevant currency',
  ),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The start date of the invoice period'),
}).describe('An invoice summary for the invoice period')

export type RestaurantInvoiceSummary = typeof RestaurantInvoiceSummarySchema.infer

export const RestaurantInvoicesSchema = type({
  'invoices?': type(RestaurantInvoiceSummarySchema)
    .array()
    .describe('List of restaurant invoice summaries'),
  'paging?': type({
    'cursors?': type({
      'after?': type('string').describe(
        'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached',
      ),
    }).describe('Consists of cursor markers used in pagination'),
  }).describe('Consists of pagination information'),
})

export type RestaurantInvoices = typeof RestaurantInvoicesSchema.infer

export const RestaurantOfflineStatusSchema = type({
  'AllowRestaurantOverride?': type('boolean | null').describe(
    'Whether a restaurant should be allowed to reverse this offline status change through calls to the Restaurant Events endpoints.',
  ),
  'IsOffline?': type('boolean').describe(
    'Represents the current offline status of the restaurant.',
  ),
  'RestaurantId?': type('string').describe(
    'The unique identifier of the restaurant that has their offline status changed.',
  ),
  'Tenant?': type("'au' | 'dk' | 'es' | 'ie' | 'it' | 'no' | 'uk' | 'nz'").describe(
    'The two letter country code for the market in which the restaurant operates.',
  ),
})

export type RestaurantOfflineStatus = typeof RestaurantOfflineStatusSchema.infer

export const RestaurantOrderAppliedDiscountSchema = type({
  'discountAmount?': type('number').describe(
    'The discount value in smallest unit of relevant currency',
  ),
  'type?': type("'Percent' | 'FirstTimeCustomer' | 'StampCard'").describe('The type of discount'),
}).describe('A discount item in an order')

export type RestaurantOrderAppliedDiscount = typeof RestaurantOrderAppliedDiscountSchema.infer

export const RestaurantOrderCustomerInfoSchema = type({
  'deliveryAddress?': type(type(type('string').describe('The address line')).array())
    .or('null')
    .describe('The delivery address of the order'),
  'name?': type('string | null').describe('The customer name'),
}).describe('Information about a customer')

export type RestaurantOrderCustomerInfo = typeof RestaurantOrderCustomerInfoSchema.infer

export const RestaurantOrderItemSchema = scope({
  RestaurantOrderItemSchema: [
    {
      'description?': ['string', '@', 'The description for the item'],
      'itemId?': ['string', '@', 'The Id of the item'],
      'itemType?': ["'Product' | 'MealPart' | 'Accessory'", '@', 'The type of item'],
      'name?': ['string', '@', 'The name of the item'],
      'quantity?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The quantity of the item',
      ],
      'subItems?': [
        'RestaurantOrderItemSchema[]',
        '@',
        'The sub items of item, such as meal parts of the meal or accessories',
      ],
      'synonym?': ['string', '@', 'The synonym of the item'],
      'unitPrice?': ['number', '@', 'The unit price for the item'],
    },
    '@',
    'An item in an order',
  ],
}).export().RestaurantOrderItemSchema

export type RestaurantOrderItem = typeof RestaurantOrderItemSchema.infer

export const RestaurantOrderPriceBreakdownSchema = type({
  'accountCredits?': type('number').describe(
    'The total amount of account credit(s) applied to the order',
  ),
  'discounts?': type('number').describe('The total amount of discount(s) applied to the order'),
  'fees?': type('number').describe('The total amount of fees applied to the order'),
  'items?': type('number').describe('The total amount of order items'),
  'vouchers?': type('number').describe('The total amount of voucher(s) applied to the order'),
}).describe('The order price breakdown (all amounts in smallest unit of relevant currency)')

export type RestaurantOrderPriceBreakdown = typeof RestaurantOrderPriceBreakdownSchema.infer

export const RestaurantOrderPaymentInfoSchema = type({
  'fees?': type(
    type({
      'type?': type('string').describe('The type of fee, such as delivery or card'),
      'value?': type('number').describe('The fee value in smallest unit of relevant currency'),
    }),
  )
    .array()
    .describe('The fees applied to the order'),
  'paidDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the order was paid for, if known'),
  'paymentLines?': type(
    type({
      'fee?': type('number').describe('The payment fee in smallest unit of relevant currency'),
      'paymentMethod?': type('string').describe('The payment method, such as cash or card'),
      'value?': type('number').describe('The payment value in smallest unit of relevant currency'),
    }).describe('An individual payment line'),
  )
    .array()
    .describe('The payment lines'),
}).describe('Information about a payment')

export type RestaurantOrderPaymentInfo = typeof RestaurantOrderPaymentInfoSchema.infer

export const RestaurantOrderDetailsSchema = type({
  'appliedDiscounts?': type(RestaurantOrderAppliedDiscountSchema)
    .array()
    .describe('List of restaurant applied discounts'),
  'currencyCode?': type('string').describe(
    'The ISO-4217 currency code associated with the all prices and money amounts in order details',
  ),
  'customerInfo?': RestaurantOrderCustomerInfoSchema.describe('Information about a customer'),
  'deliveryPrice?': type('number').describe(
    'The order delivery price in smallest unit of relevant currency',
  ),
  'dueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The due date of the order'),
  'friendlyId?': type('string').describe('The friendly order Id'),
  'id?': type('string').describe('The Id of the order'),
  'orderItems?': type(RestaurantOrderItemSchema).array().describe('List of restaurant order items'),
  'orderNote?': type('string | null').describe('The customer note to the order'),
  'orderPrice?': type('number').describe('The order price in smallest unit of relevant currency'),
  'orderPriceBreakdown?': RestaurantOrderPriceBreakdownSchema.describe(
    'The order price breakdown (all amounts in smallest unit of relevant currency)',
  ),
  'orderStatus?': type("'Completed' | 'Cancelled'").describe('Status of completed order'),
  'paymentInfo?': RestaurantOrderPaymentInfoSchema.describe('Information about a payment'),
  'paymentType?': type("'Card' | 'Cash'").describe('The payment type (cash or card)'),
  'placedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The order placed date'),
  'previousRestaurantOrderCount?': type('number').describe(
    "The customer's previous total number of orders made to this restaurant",
  ),
  'previousTotalOrderCount?': type('number').describe(
    "The customer's previous total number of orders made to all restaurants",
  ),
  'promptAsap?': type('boolean').describe(
    'The flag that shows whether the customer awaits an order as soon as possible',
  ),
  'serviceType?': type("'Delivery' | 'Collection' | 'DineIn'").describe(
    'Type of service (collection, delivery or dine-in)',
  ),
  'statusReason?': type(
    "'TooFar' | 'FakeDelivered' | 'FakeNotDelivered' | 'FaxNotReceived' | 'IncorrectOrder' | 'NoAnswerFromRestaurant' | 'MissedByRestaurant' | 'FakeNotCollected' | 'RestaurantCannotDeliver' | 'RejectedByRestaurant' | 'NewTimeRejected' | 'SystemError' | 'RestaurantIsBusy' | 'TestOrder'",
  ).describe("The reason for the order's status, if known"),
  'transactionReference?': type('string').describe('The payment transaction reference, if known'),
}).describe('An order details')

export type RestaurantOrderDetails = typeof RestaurantOrderDetailsSchema.infer

export const RestaurantOrderSummarySchema = type({
  'currencyCode?': type('string').describe(
    'The ISO-4217 currency code associated with the order price',
  ),
  'deliveryPrice?': type('number').describe(
    'The order delivery price in smallest unit of relevant currency',
  ),
  'friendlyId?': type('string').describe('The friendly order Id'),
  'id?': type('string').describe('The Id of the order'),
  'orderPrice?': type('number').describe('The order price in smallest unit of relevant currency'),
  'orderStatus?': type("'Completed' | 'Cancelled'").describe('Status of completed order'),
  'paymentType?': type("'Card' | 'Cash'").describe('The payment type (cash or card)'),
  'placedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The order placed date'),
  'serviceType?': type("'Collection' | 'Delivery' | 'DineIn'").describe(
    'Type of service (collection, delivery or dine-in)',
  ),
}).describe('An order summary')

export type RestaurantOrderSummary = typeof RestaurantOrderSummarySchema.infer

export const RestaurantOrderHistorySchema = type({
  'orders?': type(RestaurantOrderSummarySchema)
    .array()
    .describe('List of restaurant order summaries'),
  'paging?': type({
    'cursors?': type({
      'after?': type('string').describe(
        'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached',
      ),
    }).describe('Consists of cursors markers used in pagination'),
  }).describe('Consists of pagination information'),
})

export type RestaurantOrderHistory = typeof RestaurantOrderHistorySchema.infer

export const RestaurantOrderSummariesSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of all orders for date range',
  ),
  'currencyCode?': type('string').describe(
    'The ISO-4217 currency code associated with the total values',
  ),
  'totalCardOrderValue?': type('number').describe('Total value of card orders for date range'),
  'totalCashOrderValue?': type('number').describe('Total value of cash orders for date range'),
  'totalCollectionOrderValue?': type('number').describe(
    'Total value of collection orders for date range',
  ),
  'totalDeliveryOrderValue?': type('number').describe(
    'Total value of delivery orders for date range',
  ),
  'totalDeliveryPriceValue?': type('number').describe('Total delivery price value for date range'),
  'totalDineInOrderValue?': type('number').describe('Total value of dine-in orders for date range'),
  'totalOrderValue?': type('number').describe('Total value of all orders for date range'),
}).describe(
  'An orders summary for date range (all total values in smallest unit of relevant currency)',
)

export type RestaurantOrderSummaries = typeof RestaurantOrderSummariesSchema.infer

export const RestaurantPromotedPlacementInfoSchema = type({
  'defaultPromoted?': type('boolean').describe('Should be promoted by default'),
  'restaurantId?': type('string').describe('Id of the restaurant'),
})

export type RestaurantPromotedPlacementInfo = typeof RestaurantPromotedPlacementInfoSchema.infer

export const RestaurantReviewsSchema = type({
  'reviews?': type(
    type({
      'approvedRestaurantComments?': type('string | null').describe(
        'Any comments left by the restaurant in response to the review approved by a moderator',
      ),
      'customerComments?': type('string | null').describe(
        'Any comments left by the customer in their review',
      ),
      'customerName?': type('string').describe(
        'The (first) name of the customer who left the review',
      ),
      'friendlyOrderId?': type('string').describe(
        'The friendly order Id the review is associated with',
      ),
      'id?': type('string').describe('The Id of the review'),
      'rateDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time on which the order was made'),
      'ratingAverage?': type('number').describe('The average score left by the customer'),
      'restaurantComments?': type('string | null').describe(
        'Any comments left by the restaurant in response to the review',
      ),
    }),
  )
    .array()
    .describe('List of restaurant reviews'),
})

export type RestaurantReviews = typeof RestaurantReviewsSchema.infer

export const RestaurantReviewsRatingBreakdownSchema = type({
  'badRatingsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The count of bad (1,2 stars) ratings across all reviews',
  ),
  'goodRatingsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The count of good (5,6 stars) ratings across all reviews'),
  'neutralRatingsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The count of neutral (3,4 stars) ratings across all reviews'),
})

export type RestaurantReviewsRatingBreakdown = typeof RestaurantReviewsRatingBreakdownSchema.infer

export const RestaurantReviewsSummarySchema = type({
  'ratingAverage?': type('number').describe('The average score of all reviews'),
  'ratingsBreakdown?': type({
    'delivery?': RestaurantReviewsRatingBreakdownSchema.describe(
      'The breakdown of good/neutral/bad delivery experience ratings across all reviews',
    ),
    'overall?': RestaurantReviewsRatingBreakdownSchema.describe(
      'The breakdown of good/neutral/bad overall experience ratings across all reviews',
    ),
    'quality?': RestaurantReviewsRatingBreakdownSchema.describe(
      'The breakdown of good/neutral/bad quality experience ratings across all reviews',
    ),
    'service?': RestaurantReviewsRatingBreakdownSchema.describe(
      'The breakdown of good/neutral/bad service experience ratings across all reviews',
    ),
  }).describe('The breakdown of good/neutral/bad reviews for different types of ratings'),
  'reviewsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The count of all reviews',
  ),
})

export type RestaurantReviewsSummary = typeof RestaurantReviewsSummarySchema.infer

export const RestaurantSearchProductSchema = type({
  'fullName?': type('string').describe('The full name of the product'),
  'price?': type('number').describe('The price of the product'),
  'productId?': type('string').describe('The id of the product'),
})

export type RestaurantSearchProduct = typeof RestaurantSearchProductSchema.infer

export const RestaurantSearchResponseItemSchema = type({
  'isSponsored?': type('boolean').describe(
    'Flag to indicate if the restaurant is sponsored, so has been promoted to the top of the results',
  ),
  'products?': type(RestaurantSearchProductSchema)
    .array()
    .describe(
      'Ordered list of products available from the restaurant which matched the search term',
    ),
  'restaurantId?': type('string').describe('The id of the restaurant'),
})

export type RestaurantSearchResponseItem = typeof RestaurantSearchResponseItemSchema.infer

export const RestaurantSearchResponseSchema = type({
  'restaurants?': type(RestaurantSearchResponseItemSchema)
    .array()
    .describe('Ordered list of restaurants'),
})

export type RestaurantSearchResponse = typeof RestaurantSearchResponseSchema.infer

export const RestaurantSettingsResponseSchema = type({
  'isMenuManagementTeaserVisible?': type('boolean').describe(
    'A value indicated whether menu management teaser should be shown on restaurant edit menu page',
  ),
}).describe('response containing settings of the restaurant in partner centre')

export type RestaurantSettingsResponse = typeof RestaurantSettingsResponseSchema.infer

export const RestaurantSmileyRatingsInspectionSchema = type({
  'inspectionDate?': type('string | null').describe(
    'Date of the inspection (dd-mm-yyyy). It can be nullable if no inspection was done in the restaurant.',
  ),
  'rate?': type('number.integer >= 1 & number.integer <= 4 | null').describe(
    'Smiley Rating of this inspection (4 - lower, 1 - higher). It can be nullable if no inspection was done in the restaurant.',
  ),
})

export type RestaurantSmileyRatingsInspection = typeof RestaurantSmileyRatingsInspectionSchema.infer

export const RestaurantSmileyRatingsResponseSchema = type({
  'inspections?': type({
    'first?': RestaurantSmileyRatingsInspectionSchema.describe('First most recent inspection'),
    'fourth?': RestaurantSmileyRatingsInspectionSchema.describe('Fourth most recent inspection'),
    'second?': RestaurantSmileyRatingsInspectionSchema.describe('Second most recent inspection'),
    'third?': RestaurantSmileyRatingsInspectionSchema.describe('Third most recent inspection'),
  }).describe('Object with the last four inspections from most recent to older'),
  'isElite?': type('boolean').describe('Flag that ensures a restaurant is rated as Elite'),
  'restaurantSmileyId?': type('string').describe('Restaurant Smiley Id'),
  'url?': type('string').describe(
    'URL for complete info of this restaurant at https://www.findsmiley.dk',
  ),
  '+': 'reject',
})

export type RestaurantSmileyRatingsResponse = typeof RestaurantSmileyRatingsResponseSchema.infer

export const RestaurantUpdateResponseSchema = type({
  'optimizelyData?': type(OptimizelyDataSchema)
    .or('null')
    .describe('Details of current Optimizely data file and location'),
  'ordersData?': type(OrdersDataSchema)
    .or('null')
    .describe('Data containing all changed orders for a restaurant since last call'),
  '+': 'reject',
})

export type RestaurantUpdateResponse = typeof RestaurantUpdateResponseSchema.infer

export const ReverseGeocodingResponseSchema = type({
  'geometry?': type({
    'coordinates?': type('number[]').and(type('unknown[] == 2')).describe('longitude and latitude'),
    'type?': type('string').describe('type of primitive'),
  }).describe('Geometry information for consumers location'),
  'properties?': type({ 'address?': type('string[]').describe('list of address chunks') }).describe(
    'feature metadata',
  ),
  'type?': type('string').describe('type of primitive'),
}).describe('Best guess address for passed lat-long')

export type ReverseGeocodingResponse = typeof ReverseGeocodingResponseSchema.infer

export const ReviewCommentSchema = type({
  'comment?': type('string | null').describe('Comment left by customer/restaurant'),
  'processed?': type('boolean').describe('Will be false until processed by an agent/automation'),
  'showText?': type('boolean').describe(
    "Text for the review comment will be hidden until it has been passed as OK. E.g. ensuring it doesn't contains swear words",
  ),
  '+': 'reject',
}).describe('Details for a review comment')

export type ReviewComment = typeof ReviewCommentSchema.infer

export const ReviewScoresSchema = type({
  'delivery?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The delivery rating',
  ),
  'quality?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The food quality rating',
  ),
  'service?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The restaurant service rating',
  ),
  '+': 'reject',
}).describe('The star ratings given by a customer')

export type ReviewScores = typeof ReviewScoresSchema.infer

export const ReviewManagementDataSchema = type({
  'customerCity?': type('string | null').describe('The customers city'),
  'customerComment?': ReviewCommentSchema,
  'customerDisplayName?': type('string | null').describe(
    'Customer name shown on the public site. Forename only to avoid disclosing PII',
  ),
  'customerEmail?': type('string.email | null').describe('The customers email'),
  'hideFromSite?': type('boolean').describe(
    "This review is suspect (e.g. a restaurant self-reviewing) so don't display it on the public site",
  ),
  'orderDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When order was placed'),
  'orderNumber?': type('string').describe('The user friendly order number'),
  'processed?': type('boolean').describe(
    'Flag used to indicate that this review has passed through the validation process.',
  ),
  'ratings?': ReviewScoresSchema,
  'restaurantComment?': ReviewCommentSchema,
  'restaurantId?': type('string').describe('The restaurant partner Id'),
  'restaurantName?': type('string | null').describe('The display name for the restaurant'),
  'reviewDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the review was submitted'),
  'reviewId?': type('string | null').describe(
    'Identifier for ratings - will be equivalent to `RatingCode`',
  ),
  'tenant?': type('string | null').describe('A valid country code, e.g. "uk"'),
  '+': 'reject',
}).describe('A customer review for an order')

export type ReviewManagementData = typeof ReviewManagementDataSchema.infer

export const ReviewManagementPagingSchema = type({
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of reviews for the current search',
  ),
  '+': 'reject',
}).describe('Meta data for a set of reviews')

export type ReviewManagementPaging = typeof ReviewManagementPagingSchema.infer

export const ReviewManagementPagedListSchema = type({
  'paging?': ReviewManagementPagingSchema,
  'reviews?': type(type(ReviewManagementDataSchema).array())
    .or('null')
    .describe('The current page of reviews'),
  '+': 'reject',
}).describe(
  'Represents a page of reviews plus data about the overall result set. E.g. total number of results for the search.',
)

export type ReviewManagementPagedList = typeof ReviewManagementPagedListSchema.infer

export const RichMediaImageBatchResponseSchema = type({
  batchStatus: type(
    "'Queued' | 'Running' | 'Succeeded' | 'PartiallySucceeded' | 'Failed' | 'Cancelled'",
  ).describe('The status of batch request'),
  'images?': type(
    type(
      type({
        'failureReason?': type('string').describe(
          'Can contain additional information about image publishing failure',
        ),
        imageContext: type({ '[string]': 'string' }).describe(
          'Image context in dictionary format. Can contain additional data that will be published alongside the image.',
        ),
        imageStatus: type("'Succeeded' | 'Failed'").describe('The status of individual image'),
        sourceImageUrl: type('string').describe(
          'Source image URL. The remote HTTP or HTTPS URL address of an existing image or a private S3 object URL in a whitelisted bucket.',
        ),
        'urlTemplate?': type('string').describe(
          'Image URL template that can be used to access the image. Mandatory transformations are already baked in the URL template. The {transformations} placeholder can be replaced with additional Cloudinary transformations that suit your need (e.g. height, width etc). For more details see https://cloudinary.com/documentation/image_transformations',
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] <= 500'))
    .describe('The array of images in the batch'),
})

export type RichMediaImageBatchResponse = typeof RichMediaImageBatchResponseSchema.infer

export const RichMediaImagePublishRequestSchema = type({
  imageType: type('string').describe(
    'Image type of published images. Must match an image type defined in the metadata for your client.',
  ),
  images: type(
    type(
      type({
        'imageContext?': type({ '[string]': 'string' }).describe(
          'Image context in dictionary format. Can contain additional data that will be published alongside the image.',
        ),
        'sourceImageUrl?': type('string').describe(
          'Source image URL. The remote HTTP or HTTPS URL address of an existing image or a private S3 object URL in a whitelisted bucket.',
        ),
      }),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 500'))
    .describe('The array of images to publish.'),
})

export type RichMediaImagePublishRequest = typeof RichMediaImagePublishRequestSchema.infer

export const SearchByConsumerResponseSchema = type({
  'cards?': type(
    type({
      'amount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'pan?': 'string',
    }),
  ).array(),
})

export type SearchByConsumerResponse = typeof SearchByConsumerResponseSchema.infer

export const SearchByPanResponseSchema = type({
  'amount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pan?': 'string',
  'redemptionHistory?': type(
    type({
      'consumerId?': 'string',
      'redeemedOn?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'status?': "'Redeemed' | 'Failed'",
      'statusDetails?': 'string',
      'transactionId?': 'string',
    }),
  ).array(),
})

export type SearchByPanResponse = typeof SearchByPanResponseSchema.infer

export const LocalDateTimeSchema = type('string')
  .and(
    /^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[01]|0[1-9]|[12][0-9])T(2[0-3]|[01][0-9]):([0-5][0-9]):([0-5][0-9])(\.[0-9]+)?$/,
  )
  .describe(
    'A local date time object, conforming to `ISO-8601`, but with only a partial time representation and no time offset.',
  )

export type LocalDateTime = typeof LocalDateTimeSchema.infer

export const SearchRestaurantSchema = type({
  'Address?': type({
    'City?': 'string',
    'FirstLine?': 'string',
    'Latitude?': 'number',
    'Longitude?': 'number',
    'Postcode?': 'string',
  }),
  'Badges?': type(type({})).array(),
  'BrandName?': 'string',
  'City?': 'string',
  'CollectionMenuId?': 'number | null',
  'CuisineTypes?': type(type({ 'Id?': 'number', 'IsTopCuisine?': 'boolean' })).array(),
  'Cuisines?': type(type({ 'Name?': 'string', 'SeoName?': 'string' })).array(),
  'Deals?': type(
    type({
      'Description?': 'string',
      'DiscountPercent?': 'number',
      'OfferType?': 'string',
      'QualifyingPrice?': 'number',
    }),
  ).array(),
  'DefaultDisplayRank?': 'number',
  'DeliveryChargeBands?': type(
    type({ 'BasketThresholdPrice?': 'number', 'DeliveryChargeBelowThreshold?': 'number' }),
  ).array(),
  'DeliveryCost?': 'number',
  'DeliveryEtaMinutes?': type({
    'Approximate?': 'number | null',
    'RangeLower?': 'number',
    'RangeUpper?': 'number',
  }),
  'DeliveryMenuId?': 'number',
  'DeliveryOpeningTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'DeliveryOpeningTimeLocal?': LocalDateTimeSchema,
  'DeliveryOpeningTimeUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'DeliveryStartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'DeliveryTime?': 'number | null',
  'DeliveryTimeMinutes?': 'number | null',
  'DeliveryWorkingTimeMinutes?': 'number',
  'DeliveryZipcode?': 'string | null',
  'Description?': 'string',
  'DriveDistance?': 'number',
  'DriveInfoCalculated?': 'boolean',
  'HygieneRating?': 'number | null',
  'Id?': 'number',
  'IsBrand?': 'boolean',
  'IsCloseBy?': 'boolean',
  'IsCollection?': 'boolean',
  'IsDelivery?': 'boolean',
  'IsFreeDelivery?': 'boolean',
  'IsHalal?': 'boolean',
  'IsNew?': 'boolean',
  'IsOpenNow?': 'boolean',
  'IsOpenNowForCollection?': 'boolean',
  'IsOpenNowForDelivery?': 'boolean',
  'IsOpenNowForPreorder?': 'boolean',
  'IsPremier?': 'boolean',
  'IsSponsored?': 'boolean',
  'IsTemporarilyOffline?': 'boolean',
  'IsTemporaryBoost?': 'boolean',
  'IsTestRestaurant?': 'boolean',
  'LastUpdated?': LocalDateTimeSchema,
  'Latitude?': 'number',
  'Logo?': type(type({ 'StandardResolutionURL?': 'string' })).array(),
  'LogoUrl?': 'string',
  'Longitude?': 'number',
  'MinimumDeliveryValue?': 'number',
  'Name?': 'string',
  'NewnessDate?': LocalDateTimeSchema,
  'NumberOfRatings?': 'number',
  'OfferPercent?': 'number',
  'Offers?': 'unknown[]',
  'OpeningTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'OpeningTimeIso?': LocalDateTimeSchema,
  'OpeningTimeLocal?': LocalDateTimeSchema,
  'OpeningTimeUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'OpeningTimes?': type(type({})).array(),
  'Postcode?': 'string',
  'Rating?': type({ 'Average?': 'number', 'Count?': 'number', 'StarRating?': 'number' }),
  'RatingAverage?': 'number',
  'RatingStars?': 'number',
  'ReasonWhyTemporarilyOffline?': 'string',
  'Score?': 'number',
  'ScoreMetaData?': type(type({ 'Key?': 'string', 'Value?': 'string' })).array(),
  'SecondDateRank?': 'number',
  'SecondDateRanking?': 'number',
  'SendsOnItsWayNotifications?': 'boolean',
  'ServiceableAreas?': type(type({})).array(),
  'ShowSmiley?': 'boolean',
  'SmileyDate?': type(type({})).or('null'),
  'SmileyElite?': 'boolean',
  'SmileyResult?': type(type({})).or('null'),
  'SmileyUrl?': type(type({})).or('null'),
  'SponsoredPosition?': 'number',
  'Tags?': 'string[]',
  'UniqueName?': 'string',
  'Url?': 'string',
})

export type SearchRestaurant = typeof SearchRestaurantSchema.infer

export const SearchResponseSchema = type({
  'CuisineSets?': type(
    type({
      'Cuisines?': type(type({ 'Name?': 'string', 'SeoName?': 'string' })).array(),
      'Id?': 'string',
      'Name?': 'string',
      'Type?': 'string',
    }),
  ).array(),
  'Dishes?': type(
    type({
      'Best?': type(
        type({
          'FullName?': type('string').describe('The full name of the product'),
          'Price?': type('number').describe('The price of the product'),
          'ProductId?': type('number').describe(
            'Deprecated field no longer populated, but retained for backwards compatibility with clients',
          ),
          'StrProductId?': type('string').describe('The id of the product'),
        }),
      ).array(),
      'RestaurantId?': 'number',
      'Similar?': type(
        type({ 'FullName?': 'string', 'Price?': 'number', 'ProductId?': 'number' }),
      ).array(),
    }),
  ).array(),
  'MetaData?': type({
    'Area?': 'string',
    'CanonicalName?': 'string',
    'CuisineDetails?': type(
      type({ 'Name?': 'string', 'SeoName?': 'string', 'Total?': 'number' }),
    ).array(),
    'District?': 'string',
    'Latitude?': type('number').describe('The latitude of the search location'),
    'Longitude?': type('number').describe('The longitude of the search location'),
    'Postcode?': 'string',
    'ResultCount?': 'number',
    'SearchedTerms?': type(type({})).or('null'),
    'TagDetails?': type(
      type({
        'BackgroundColour?': 'string',
        'Colour?': 'string',
        'DisplayName?': 'string',
        'Key?': 'string',
        'Priority?': 'number',
      }),
    ).array(),
  }),
  'RestaurantSets?': type(
    type({
      'Id?': 'string',
      'Name?': 'string',
      'Restaurants?': type(
        type({
          'Id?': 'number',
          'Metadata?': type(type({ 'Key?': 'string', 'Value?': 'string' })).array(),
        }),
      ).array(),
      'Type?': 'string',
    }),
  ).array(),
  'Restaurants?': type(SearchRestaurantSchema).array(),
  'ShortResultText?': 'string',
  'Views?': type(
    type({
      'Components?': type({
        'Id?': 'string',
        'TemplateName?': 'string',
        'TrackingId?': 'string',
        'Type?': 'string',
        'ViewData?': type({}),
      }),
      'Target?': 'string',
    }),
  ).array(),
  'area?': 'string',
  'deliveryFees?': type({
    'restaurants?': type({ '[string]': RestaurantDeliveryFeesSchema }).describe(
      'Dictionary of `restaurantIds` to delivery fees.',
    ),
  }).describe('Information related to delivery fees.'),
  'promotedPlacement?': type({
    'filteredSearchPromotedLimit?': type('number').describe(
      'How many restaurants to promote when search is filtered',
    ),
    'rankedIds?': type('number[]').describe('Restaurants that can be promoted, in preferred order'),
    'restaurants?': type({ '[string]': RestaurantPromotedPlacementInfoSchema }).describe(
      'Dictionary of `restaurantIds` to promoted placement info.',
    ),
  }).describe('Information related to promoted placement restaurants.'),
})

export type SearchResponse = typeof SearchResponseSchema.infer

export const SearchWebResponseSchema = type({
  'Closed?': type(SearchRestaurantSchema).array(),
  'Offline?': type(SearchRestaurantSchema).array(),
  'Open?': type(SearchRestaurantSchema).array(),
})

export type SearchWebResponse = typeof SearchWebResponseSchema.infer

export const SecretsResponseSchema = type({
  'secrets?': type(
    type({
      '[string]': type({ '[string]': type('string').describe('Secret value') }).describe(
        'Key of a single secret',
      ),
    }),
  )
    .or('null')
    .describe('Dictionary of secrets providers available'),
  '+': 'reject',
})

export type SecretsResponse = typeof SecretsResponseSchema.infer

export const SendSmsRequestSchema = type({
  'message?': type('string | null').describe('Message to send'),
  '+': 'reject',
})

export type SendSmsRequest = typeof SendSmsRequestSchema.infer

export const SendSmsResponseSchema = type({
  'mobileNumberUsed?': type('string | null').describe('Mobile number to which message were sent'),
  '+': 'reject',
})

export type SendSmsResponse = typeof SendSmsResponseSchema.infer

export const ServiceTimesCollectionSchema = type(
  type({
    'end?': type('string')
      .and(/^([0-1]\d|2[0-3]):[0-5]\d$:[0-5]\d$/)
      .describe(
        "Local end time of the slot in hh:mm:ss format. The end time occurs on the next day if less than or equal to the start time. Times are in the restaurant's time zone which can be obtained by converting `location.geoPosition` value from [the restaurant's details](#operation/GetRestaurantDetails) using a lookup API such as `timezonedb.com`.",
      ),
    'start?': type('string')
      .and(/^([0-1]\d|2[0-3]):[0-5]\d$:[0-5]\d$/)
      .describe(
        "Start time of the slot in hh:mm:ss format. Times are in the restaurant's time zone which can be obtained by converting `location.geoPosition` value from [the restaurant's details](#operation/GetRestaurantDetails) using a lookup API such as `timezonedb.com`.",
      ),
  }),
).array()

export type ServiceTimesCollection = typeof ServiceTimesCollectionSchema.infer

export const ServiceTimesServicesSchema = type({
  'collection?': ServiceTimesCollectionSchema.describe(
    'The times at which customers can collect from the restaurant',
  ),
  'delivery?': ServiceTimesCollectionSchema.describe(
    'The times at which the restaurant can provide delivery',
  ),
})

export type ServiceTimesServices = typeof ServiceTimesServicesSchema.infer

export const ServiceTimesDaysSchema = type({
  'friday?': ServiceTimesServicesSchema.describe('Service times for Fridays'),
  'monday?': ServiceTimesServicesSchema.describe('Service times for Mondays'),
  'saturday?': ServiceTimesServicesSchema.describe('Service times for Saturdays'),
  'sunday?': ServiceTimesServicesSchema.describe('Service times for Sundays'),
  'thursday?': ServiceTimesServicesSchema.describe('Service times for Thursdays'),
  'tuesday?': ServiceTimesServicesSchema.describe('Service times for Tuesdays'),
  'wednesday?': ServiceTimesServicesSchema.describe('Service times for Wednesdays'),
}).describe('The desired times at which a restaurant is in service')

export type ServiceTimesDays = typeof ServiceTimesDaysSchema.infer

export const ServiceTimesSchema = type({
  'serviceTimes?': ServiceTimesDaysSchema.describe(
    'The desired times at which a restaurant is in service',
  ),
})

export type ServiceTimes = typeof ServiceTimesSchema.infer

export const ServiceTypeSchema = type('1 | 2').describe('')

export type ServiceType = typeof ServiceTypeSchema.infer

export const SetPaymentModeRequestSchema = type({
  'paymentMode?': type("'CardOnly' | 'CardAndCash' | null").describe('New payment mode'),
  '+': 'reject',
})

export type SetPaymentModeRequest = typeof SetPaymentModeRequestSchema.infer

export const SetProductsOfflineRequestSchema = type({
  NextAvailableAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time when products should be brought back online. This may be delayed by up to 5 minutes. There is no upper time limit.',
  ),
  ProductIds: type('string[]').describe('Product ids to set offline.'),
  RequestedBy: type('string').describe('Consists of information about who requested changes.'),
})

export type SetProductsOfflineRequest = typeof SetProductsOfflineRequestSchema.infer

export const SetProductsOnlineRequestSchema = type({
  ProductIds: type('string[]').describe('Product IDs to set online.'),
  RequestedBy: type('string').describe('Consists of information about who requested changes.'),
})

export type SetProductsOnlineRequest = typeof SetProductsOnlineRequestSchema.infer

export const SetupOrderpadRequestSchema = type({
  'phoneNumber?': type('string | null').describe('Callback phone number'),
  'postCode?': type('string | null').describe('Set up postcode'),
  'setupType?': OrderpadSetupTypeSchema.describe('Orderpad set up type'),
  '+': 'reject',
})

export type SetupOrderpadRequest = typeof SetupOrderpadRequestSchema.infer

export const SkipMenuEditorGatewayRequestSchema = type({
  'query?': type('string').describe('GraphQL statement'),
  'variables?': type({}).describe('variables used in query'),
}).describe('GraphQL request')

export type SkipMenuEditorGatewayRequest = typeof SkipMenuEditorGatewayRequestSchema.infer

export const SkipMenuEditorGatewayResponseSchema = type({
  'data?': type({}).describe('GraphQL data response'),
  'errors?': type(type({})).array().describe('GraphQL errors response'),
}).describe('GraphQL response')

export type SkipMenuEditorGatewayResponse = typeof SkipMenuEditorGatewayResponseSchema.infer

export const TakeOfflineRequestSchema = type({
  'comment?': type('string | null').describe('Any additional information'),
  'tempOfflineType?': type("'TempOffline' | 'ClosedToday' | null").describe(
    'Identifier of the reason for taking the restaurant offline',
  ),
  '+': 'reject',
})

export type TakeOfflineRequest = typeof TakeOfflineRequestSchema.infer

export const TakeProductOffTheMenuCommandSchema = type({
  'createdBy?': type('string | null').describe(
    'Application which requested operation e.g. Orderpad, RestaurantApp',
  ),
  'productIds?': type('string[] | null').describe('List of product Ids to be taken offline'),
  'requestedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Request date and time in ISO 8601 format'),
  '+': 'reject',
})

export type TakeProductOffTheMenuCommand = typeof TakeProductOffTheMenuCommandSchema.infer

export const Takeaway400ErrorResponseSchema = type({
  'description?': type('string').describe('A description of the error.'),
  'errorCode?': type('string').describe(
    'A value that helps identify this response back to logs, so we can easily find this specific fault.',
  ),
  'validationErrors?': type({
    '[string]': type({ 'errors?': type('string[]').describe('Error explanation.') }).describe(
      'Field name that contains error.',
    ),
  }).describe('Validation error messages for each field.'),
}).describe('A HTTP 400 error response')

export type Takeaway400ErrorResponse = typeof Takeaway400ErrorResponseSchema.infer

export const Takeaway4XXErrorResponseSchema = type({
  'description?': type('string').describe('A description of the error.'),
  'errorCode?': type('string').describe(
    'A value that helps identify this response back to logs, so we can easily find this specific fault.',
  ),
}).describe('A HTTP 4xx error response')

export type Takeaway4XXErrorResponse = typeof Takeaway4XXErrorResponseSchema.infer

export const Takeaway500ErrorResponseSchema = type({
  'description?': type('string').describe('A description of the error.'),
  'errorCode?': type('string').describe(
    'A value that helps identify this response back to logs, so we can easily find this specific fault.',
  ),
}).describe('A HTTP 500 error response')

export type Takeaway500ErrorResponse = typeof Takeaway500ErrorResponseSchema.infer

export const TokenRequestSchema = type({
  'client_id?': type('string | null').describe(
    'Only required if the client is not authenticating with the same authorisation server.',
  ),
  'code?': type('string').describe(
    'The authorisation code received from the authorisation server.',
  ),
  'code_verifier?': type('string | null').describe(
    'High-entropy cryptographic random string with a minimum length of 43 characters and a maximum length of 128 characters.',
  ),
  'grant_type?': type('string').describe(
    'OAuth grant type. Value MUST be set to `authorization_code`.',
  ),
  'redirect_uri?': type('string').describe('URI to form the path for a redirect response.'),
}).describe('The request object for retrieving an access token.')

export type TokenRequest = typeof TokenRequestSchema.infer

export const TokenRequestErrorResponseSchema = type({
  'error?': type('string').describe(
    'Error code. Can be one of: `invalid_request`, `invalid_client`, `invalid_grant`, `unauthorized_client`, `unsupported_grant_type`, `invalid_scope`.',
  ),
}).describe('The error response object for token request endpoint.')

export type TokenRequestErrorResponse = typeof TokenRequestErrorResponseSchema.infer

export const TokenRequestSuccessResponseSchema = type({
  'access_token?': type('string').describe('The JWT access token.'),
}).describe('The success response object for token request endpoint.')

export type TokenRequestSuccessResponse = typeof TokenRequestSuccessResponseSchema.infer

export const TwiMLResultSchema = type({
  'data?': type('string').describe(
    'set of special TwiML instructions defined by Twilio that will be executed',
  ),
})

export type TwiMLResult = typeof TwiMLResultSchema.infer

export const TwilioDebuggingEventRequestSchema = type({
  'accountSid?': type('string').describe(
    'Unique identifier of the account that generated the Debugger event',
  ),
  'level?': type('string').describe(
    'Severity of the Debugger event. Possible values are Error and Warning',
  ),
  'parentAccountSid?': type('string').describe(
    'Unique identifier of the Parent Account. This parameter only exists if the above account is a sub account',
  ),
  'payload?': type('string').describe(
    'JSON data specific to the Debugging Event. More details - https://www.twilio.com/docs/usage/troubleshooting/debugging-event-webhooks#payload',
  ),
  'payloadType?': type('string').describe('Type of the payload'),
  'sid?': type('string').describe('Unique identifier of the Debugger event'),
  'timestamp?': type('string').describe('Time of occurrence of the Debugger event'),
}).describe('Information about errors and warnings which could occur on Twilio account')

export type TwilioDebuggingEventRequest = typeof TwilioDebuggingEventRequestSchema.infer

export const TwilioIncomingMessageCallbackRequestSchema = type({
  'body?': type('string').describe('The body of the text message being sent'),
  'from?': type('string').describe('The number of the sender in E.164 format'),
})

export type TwilioIncomingMessageCallbackRequest =
  typeof TwilioIncomingMessageCallbackRequestSchema.infer

export const TwilioIncomingVoiceCallbackRequestSchema = type({
  'digits?': type('string').describe('Any digits the caller has entered on their phone'),
  'from?': type('string').describe('The number of the caller in E.164 format'),
})

export type TwilioIncomingVoiceCallbackRequest =
  typeof TwilioIncomingVoiceCallbackRequestSchema.infer

export const TwilioInteractionCallbackRequestSchema = type({
  'inboundParticipantSid?': type('string').describe('The SID of the inbound Participant resource'),
  'inboundResourceSid?': type('string').describe('The SID of the inbound resource'),
  'inboundResourceStatus?': type('string').describe(
    'The inbound resource status of the Interaction',
  ),
  'inboundResourceType?': type('string').describe('The inbound resource type'),
  'inboundResourceUrl?': type('string').describe('The URL of the Twilio inbound resource'),
  'interactionAccountSid?': type('string').describe(
    'The SID of the Account that created the Interaction resource',
  ),
  'interactionData?': type('string').describe(
    'A JSON string that includes the message body of message interactions',
  ),
  'interactionDateCreated?': type('string').describe(
    'The date and time when the resource was created',
  ),
  'interactionDateUpdated?': type('string').describe(
    'The date and time when the resource was last updated',
  ),
  'interactionServiceSid?': type('string').describe('The SID of the parent Service resource'),
  'interactionSessionSid?': type('string').describe('The SID of the parent Session resource'),
  'interactionSid?': type('string').describe(
    'The unique string to identify the Interaction resource',
  ),
  'interactionType?': type('string').describe('The Type of the Interaction'),
  'outboundParticipantSid?': type('string').describe('The SID of the outbound Participant'),
  'outboundResourceSid?': type('string').describe('The SID of the outbound resource'),
  'outboundResourceStatus?': type('string').describe(
    'The outbound resource status of the Interaction',
  ),
  'outboundResourceType?': type('string').describe('The outbound resource type'),
  'outboundResourceUrl?': type('string').describe('The URL of the Twilio outbound resource'),
})

export type TwilioInteractionCallbackRequest = typeof TwilioInteractionCallbackRequestSchema.infer

export const TwilioProxyOutOfSessionCallbackRequestSchema = type({
  'callSid?': type('string').describe('A unique identifier for the call, generated by Twilio'),
  'from?': type('string').describe('The number the call or text message is from in E.164 format'),
  'sessionDateEnded?': type('string | null').describe(
    'The date and time in which the proxy session ended',
  ),
  'sessionSid?': type('string').describe(
    'A unique identifier for the proxy session, generated by Twilio',
  ),
  'smsSid?': type('string').describe('A unique identifier for the sms, generated by Twilio'),
})

export type TwilioProxyOutOfSessionCallbackRequest =
  typeof TwilioProxyOutOfSessionCallbackRequestSchema.infer

export const UnauthorisedMarketingResponseSchema = type(MarketingErrorResponseSchema).and(
  type({ '+': 'reject' }).describe('401 Unauthorised Returned'),
)

export type UnauthorisedMarketingResponse = typeof UnauthorisedMarketingResponseSchema.infer

export const UpdateModifierSchema = type({ 'ModifierId?': 'string', 'Quantity?': 'number' })

export type UpdateModifier = typeof UpdateModifierSchema.infer

export const UpdateModifierGroupSchema = type({
  'ModifierGroupId?': 'string',
  'Modifiers?': type(UpdateModifierSchema).array(),
})

export type UpdateModifierGroup = typeof UpdateModifierGroupSchema.infer

export const UpdateRemovedIngredientSchema = type({ 'Details?': 'string' })

export type UpdateRemovedIngredient = typeof UpdateRemovedIngredientSchema.infer

export const UpdateAddedProductSchema = type({
  'Date?': type('string').describe('`YYYY-MM-DDThh:mm:ssZ (UTC)`'),
  'ModifierGroups?': type(type(UpdateModifierGroupSchema).array()).or('null'),
  'ProductId?': 'string',
  'Quantity?': 'number',
  'RemovedIngredients?': type(type(UpdateRemovedIngredientSchema).array()).or('null'),
})

export type UpdateAddedProduct = typeof UpdateAddedProductSchema.infer

export const UpdateDealGroupSchema = type({
  'DealGroupId?': 'string',
  'Products?': type(UpdateAddedProductSchema).array(),
})

export type UpdateDealGroup = typeof UpdateDealGroupSchema.infer

export const UpdateAddedDealSchema = type({
  'Date?': type('string').describe('`YYYY-MM-DDThh:mm:ssZ (UTC)`'),
  'DealGroups?': type(UpdateDealGroupSchema).array(),
  'ProductId?': 'string',
  'Quantity?': 'number',
})

export type UpdateAddedDeal = typeof UpdateAddedDealSchema.infer

export const UpdateRemovedSchema = type({
  'BasketProductId?': type('string').describe(
    'A unique identifier for a product in the basket. This is needed to support complex products to make sure remove/update is applied to the correct product.',
  ),
  'Date?': type('string').describe('`YYYY-MM-DDThh:mm:ssZ (UTC)`'),
})

export type UpdateRemoved = typeof UpdateRemovedSchema.infer

export const UpdateQuantitySchema = type({
  'Change?': type('number').describe('Value to apply to existing quantity.'),
  'Total?': type('number').describe('Value that replaces the current quantity.'),
})

export type UpdateQuantity = typeof UpdateQuantitySchema.infer

export const UpdateUpdatedDealSchema = type({
  'BasketProductId?': 'string',
  'Date?': type('string').describe('`YYYY-MM-DDThh:mm:ssZ (UTC)`'),
  'DealGroups?': type(UpdateDealGroupSchema).array(),
  'Quantity?': type({}),
})

export type UpdateUpdatedDeal = typeof UpdateUpdatedDealSchema.infer

export const UpdateDealSchema = type({
  'Added?': type(type(UpdateAddedDealSchema).array()).or('null'),
  'Removed?': type(type(UpdateRemovedSchema).array()).or('null'),
  'Updated?': type(type(UpdateUpdatedDealSchema).array()).or('null'),
})

export type UpdateDeal = typeof UpdateDealSchema.infer

export const UpdateLocationSchema = type({
  'GeoLocation?': type(
    type({
      'Date?': 'string',
      'Value?': type({ 'Latitude?': 'number', 'Longitude?': 'number' }).describe(
        'Not available across platform yet, but applied for future proofing.',
      ),
    }),
  ).or('null'),
  'ZipCode?': type(type({ 'Date?': 'string', 'Value?': 'string' })).or('null'),
})

export type UpdateLocation = typeof UpdateLocationSchema.infer

export const UpdateMenuItemRequestSchema = type({
  'Category?': CategoryRequestSchema.describe('Category'),
  'Description?': type('string').describe('Description'),
  'HasAllergens?': type('boolean').describe('Whether this item has allergens'),
  'Id?': type('string').describe('Id'),
  'Labels?': type('string[]').describe('Labels'),
  'Name?': type('string').describe('Name'),
  'OptionGroups?': type(UpdateModifierGroupRequestSchema).array().describe('Option Groups'),
  'PreferenceGroups?': type(UpdateModifierGroupRequestSchema).array().describe('Preference Groups'),
  'ReceiptNumber?': type('string').describe('The receipt or kitchen number'),
  'Variations?': type(UpdateMenuItemVariationRequestSchema).array().describe('Variations'),
})

export type UpdateMenuItemRequest = typeof UpdateMenuItemRequestSchema.infer

export const UpdateOrderAddressRequestSchema = type({
  address: type('string[]').describe(
    "An array of strings containing lines of the customer's order address.",
  ),
  city: type('string').describe(
    "String value containing the city name of the customer's order address.",
  ),
  email: type('string').describe("The customer's email address."),
  geoPosition: type(OrderGeoPositionSchema)
    .or('null')
    .describe(
      "Geoposition object containing latitude and longitude values for the customer's order address",
    ),
  'name?': type('string').describe("The customer's name."),
  phoneNumber: type('string').describe("The customer's phone number."),
  polygonName: type('string').describe(
    "String value containing the polygon name of customer's order address (in tenants with no polygon name, will be the same as postcode).",
  ),
  postCode: type('string').describe(
    "String value containing the postcode of the customer's order address.",
  ),
  'serviceType?': type("'delivery' | 'collection'").describe(
    'Service Type associated with the order details.',
  ),
  orderable: 'unknown',
}).describe('The request object for setting the order address of a basket.')

export type UpdateOrderAddressRequest = typeof UpdateOrderAddressRequestSchema.infer

export const UpdateOrderDetailsSchema = type({ 'Location?': type(UpdateLocationSchema).or('null') })

export type UpdateOrderDetails = typeof UpdateOrderDetailsSchema.infer

export const UpdateOrderTimeRequestSchema = type({
  asap: type('boolean').describe(
    'True if the user has selected as soon as possible on the order, else false',
  ),
  dateTime: type('string').describe('The order time to set for the basket.'),
  menuId: type('string').describe(
    'The menu id that orderability of a basket is calculated against',
  ),
}).describe('The request object for setting the order time for a basket.')

export type UpdateOrderTimeRequest = typeof UpdateOrderTimeRequestSchema.infer

export const UpdatePasswordResetFlowResponseSchema = type({
  'accessCode?': type('string').describe('The One Time Access Code (OTAC).'),
  'expiry?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiry of the OTAC.'),
})

export type UpdatePasswordResetFlowResponse = typeof UpdatePasswordResetFlowResponseSchema.infer

export const UpdateUpdatedProductSchema = type({
  'BasketProductId?': 'string',
  'Date?': type('string').describe('`YYYY-MM-DDThh:mm:ssZ (UTC)`'),
  'ModifierGroups?': type(type(UpdateModifierGroupSchema).array()).or('null'),
  'Quantity?': type({}),
  'RemovedIngredients?': type(type(UpdateRemovedIngredientSchema).array()).or('null'),
})

export type UpdateUpdatedProduct = typeof UpdateUpdatedProductSchema.infer

export const UpdateProductSchema = type({
  'Added?': type(type(UpdateAddedProductSchema).array()).or('null'),
  'Removed?': type(type(UpdateRemovedSchema).array()).or('null'),
  'Updated?': type(type(UpdateUpdatedProductSchema).array()).or('null'),
})

export type UpdateProduct = typeof UpdateProductSchema.infer

export const UpdateRequestSchema = type({
  'BasketId?': 'string',
  'Deal?': type(UpdateDealSchema).or('null'),
  'OrderDetails?': type(UpdateOrderDetailsSchema)
    .or('null')
    .describe('Information needed to allow an order to be placed on a basket.'),
  'Product?': type(UpdateProductSchema).or('null'),
  'SelectedServiceType?': type(type({ 'Date?': 'string', 'Value?': 'string' })).or('null'),
}).describe('The request object for updating a basket.')

export type UpdateRequest = typeof UpdateRequestSchema.infer

export const UserRoleSchema = type("'System' | 'Operations' | 'Restaurant'").describe(
  '\n- `System` : Role for an automated process action.\n- `Operations` : Role for an operations user action.\n- `Restaurant` : Role for a restaurant owner/employee user action.',
)

export type UserRole = typeof UserRoleSchema.infer

export const ValidationErrorSchema = type({
  'attemptedValue?': type('string | null').describe('The property value that caused the failure'),
  'customState?': type('string | null').describe('Custom state associated with the failure'),
  'errorCode?': type('string').describe('The error code'),
  'errorMessage?': type('string').describe('The error message'),
  'formattedMessageArguments?': type('string[]').describe(
    'Custom formatted validator messages with placeholders',
  ),
  'formattedMessagePlaceHolderValues?': type('unknown').describe(
    'The values for placeholders in the formatted messages',
  ),
  'propertyName?': type('string').describe('The name of the property causing the failure'),
  'resourceName?': type('string | null').describe(
    'The resource name used for building the message',
  ),
  'severity?': type('number').describe('Severity of a validation rule. Will always be 0 (Error).'),
  '+': 'reject',
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const ValiditySchema = type({
  'CuisineIds?': type('string[] | null').describe('The cuisine ids the voucher is valid for'),
  'EndDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end date of the voucher'),
  'MinimumSpend?': type('number | null').describe('The minimum spend to use the voucher'),
  'OrderNumberValidity?': type(OrderNumberValiditySchema)
    .or('null')
    .describe(
      'The number of orders a customer has placed to satisfy the requirements of the voucher',
    ),
  'PaymentOptionTypes?': type('string[] | null').describe(
    'The payment options the voucher is restricted to',
  ),
  'Platform?': type('string | null').describe('The order platform using the voucher'),
  'PostCode?': type('string | null').describe('The post code applicable to the order'),
  'RestaurantIds?': type('string | null').describe('A comma separate list of restaurant ids'),
  'RestrictedToConsumerStatus?': type(ConsumerStatusSchema)
    .or('null')
    .describe('Whether the voucher is restricted to new customers, returning customers etc'),
  'ServiceType?': type(ServiceTypeSchema)
    .or('null')
    .describe('The service type for the voucher (e.g. Delivery, collection)'),
  'StartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The start date of the voucher'),
  'ValidFromHour?': type('string | null').describe('Whether time the voucher is valid from'),
  'ValidOnDays?': type(type(DayOfWeekSchema).array())
    .or('null')
    .describe('The days of the week the voucher is valid on'),
  'ValidToHour?': type('string | null').describe('Whether time the voucher is valid to'),
  '+': 'reject',
})

export type Validity = typeof ValiditySchema.infer

export const VariationReorderModifierSchema = type({
  'Id?': type('string').describe('A unique identifier for the variation modifier.'),
  'Quantity?': type('number.integer').describe(
    'How many of the modifier were previously added to the variation.',
  ),
  '+': 'reject',
})

export type VariationReorderModifier = typeof VariationReorderModifierSchema.infer

export const VariationReorderModifierGroupSchema = type({
  'Id?': type('string').describe('The unique identifier for a modifier group.'),
  'Modifiers?': type(VariationReorderModifierSchema)
    .array()
    .describe('A list of modifiers applied in this modifier group. 20 items maximum.'),
  '+': 'reject',
})

export type VariationReorderModifierGroup = typeof VariationReorderModifierGroupSchema.infer

export const VariationReorderVariationSchema = type({
  'Id?': type('string').describe('The unique identifier for the variation.'),
  'ModifierGroups?': type(VariationReorderModifierGroupSchema)
    .array()
    .describe('A list of all the modifiers previously applied to the variation. 20 items maximum.'),
  'Quantity?': type('number.integer').describe(
    'How many of the variation were previously ordered.',
  ),
  '+': 'reject',
})

export type VariationReorderVariation = typeof VariationReorderVariationSchema.infer

export const VariationReorderDealGroupSchema = type({
  'Id?': type('string').describe('The unique identifier for a deal group.'),
  'Variations?': type(VariationReorderVariationSchema)
    .array()
    .describe('A list of variations in the deal group. 20 items maximum.'),
  '+': 'reject',
})

export type VariationReorderDealGroup = typeof VariationReorderDealGroupSchema.infer

export const VariationReorderDealSchema = type({
  'Attributes?': type({
    'DealGroups?': type(VariationReorderDealGroupSchema)
      .array()
      .describe('A list of all the deal groups attached to a deal. 20 items maximum.'),
    'Quantity?': type('number.integer').describe(
      'How many of the deal were previously ordered. When re-adding to basket this is the number that should be added.',
    ),
    'Rank?': type('number.integer').describe(
      'The position in the deal in the list. The data list is ordered by this ascending.',
    ),
    '+': 'reject',
  }).describe('An object containing all the attributes of a Deal'),
  'Id?': type('string').describe('The unique identifier for the deal.'),
  'Type?': type('string').describe("The type of the object. This will always be 'deal'."),
  '+': 'reject',
})

export type VariationReorderDeal = typeof VariationReorderDealSchema.infer

export const VariationReorderRankedVariationSchema = type({
  'Attributes?': type({
    'ModifierGroups?': type(VariationReorderModifierGroupSchema)
      .array()
      .describe(
        'A list of all the modifiers previously applied to the variation. 20 items maximum.',
      ),
    'Quantity?': type('number.integer').describe(
      'How many of the variation were previously ordered. When re-adding to basket, this is the number that should be added.',
    ),
    'Rank?': type('number.integer').describe(
      'The position in the variation in the array. The data array is ordered by this ascending.',
    ),
    '+': 'reject',
  }).describe('An object containing all the attributes of a Deal'),
  'Id?': type('string').describe('The unique identifier for the variation.'),
  'Type?': type('string').describe("The type of the object. This will always be 'variation'."),
  '+': 'reject',
})

export type VariationReorderRankedVariation = typeof VariationReorderRankedVariationSchema.infer

export const VoucherStatesSchema = type('0 | 1 | 2').describe('')

export type VoucherStates = typeof VoucherStatesSchema.infer

export const VoucherLockSchema = type({
  'Consumed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The UTC date it was consumed'),
  'ConsumerStatus?': type(ConsumerStatusSchema)
    .or('null')
    .describe('The Customer Status (i.e. new customers, returning customers etc)'),
  'CuisinesIds?': type('string[] | null').describe('The number of orders'),
  'CustomerId?': type('string | null').describe('The Customer Id the voucher is locked to'),
  'DeliveryFee?': type('number').describe('The delivery fee'),
  'DiscountApplied?': type('number').describe('The Discount Applied'),
  'Locked?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The UTC date it was locked'),
  'NumberOfOrders?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('The number of orders'),
  'OrderAmount?': type('number').describe('The order amount'),
  'OrderId?': type('string | null').describe('The Order Id the voucher is locked to'),
  'OrderPlacedDateWithUtcOffset?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The order placed date'),
  'PaymentOptionType?': type('string | null').describe('The payment option'),
  'Platform?': type('string | null').describe('The order platform'),
  'PostCode?': type('string | null').describe('The post code'),
  'RestaurantId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The restaurant id',
  ),
  'ServiceType?': type(ServiceTypeSchema)
    .or('null')
    .describe('The service type (i.e. Delivery, Collection)'),
  'State?': VoucherStatesSchema.describe('The current state'),
  'VoucherId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The voucher id',
  ),
  '+': 'reject',
})

export type VoucherLock = typeof VoucherLockSchema.infer

export const VoucherSchema = type({
  'Code?': type('string | null').describe('The voucher code'),
  'CodeType?': CodeTypeSchema.describe('The type of voucher code'),
  'Created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The created time (UTC) of the voucher'),
  'CreatedBy?': type('string | null').describe('The creator of the voucher'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The voucher id',
  ),
  'Lock?': type(VoucherLockSchema)
    .or('null')
    .describe('If the voucher is locked and what it is locked to'),
  'PaymentOptionTypes?': type('string[] | null').describe(
    'The payment options the voucher is restricted to',
  ),
  '+': 'reject',
})

export type Voucher = typeof VoucherSchema.infer

export const VoucherGroupSchema = type({
  'Archived?': type('boolean').describe('Whether the voucher group is flagged as archived'),
  'Created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The created time (UTC) of the voucher group'),
  'CreatedBy?': type('string | null').describe('The creator of the voucher group'),
  'Discount?': type(DiscountSchema)
    .or('null')
    .describe('The details of the discount (amount / type etc)'),
  'GroupType?': GroupTypeSchema.describe(
    'The type of the voucher group (e.g. Dynamically Created Single Use)',
  ),
  'Hidden?': type('boolean').describe('Whether the voucher group is flagged as hidden'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Id of the voucher group',
  ),
  'Name?': type('string | null').describe('The name of the voucher group'),
  'Source?': type('string | null').describe('The source system creating the voucher group'),
  'StaticCode?': type('string | null').describe(
    'The static code of the voucher group (will be normalised as part of the creation)',
  ),
  'Updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The updated time (UTC) of the voucher group'),
  'Validity?': type(ValiditySchema)
    .or('null')
    .describe('The parameters that determine the validity of the voucher group'),
  '+': 'reject',
})

export type VoucherGroup = typeof VoucherGroupSchema.infer

export const WellKnownConfigurationResponseSchema = type({
  'authorization_endpoint?': type('string').describe('URL of the authorisation endpoint.'),
  'issuer?': type('string').describe('URL used to identify the issuer.'),
  'jwks_uri?': type('string').describe(
    'URL of the JSON Web Key Set. This contains the signing keys used to validate signatures.',
  ),
  'response_types_supported?': type('string[] | null').describe(
    'List containing the OAuth 2.0 `response_type` values which are supported.',
  ),
  'scopes_supported?': type('string[] | null').describe(
    'List containing the scope values that the server supports.',
  ),
  'token_endpoint?': type('string').describe('URL of the token endpoint.'),
  'token_endpoint_auth_methods_supported?': type('string[] | null').describe(
    'List containing the Client Authentication methods supported by this Token Endpoint.',
  ),
  'userinfo_endpoint?': type('string').describe('URL of the user info endpoint.'),
}).describe('The success response object for the well-known endpoint.')

export type WellKnownConfigurationResponse = typeof WellKnownConfigurationResponseSchema.infer

export const ZoneProfileSchema = type({
  'averageAssignableJobLoad?': type('number').describe(
    "The burden over the couriers in a delivery zone. The average assignable job load is calculated by the sum of all jobs assigned to the couriers divided by the delivery zone's total assignable courier count.",
  ),
  'bender?': type({
    'enabled?': type('boolean').describe('Bender Enabled/Disabled status'),
  }).describe('Bender On/Off object'),
  'ema?': type('number').describe(
    'The simple moving average is the usage for a given delivery zone, which is calculated by using the sum of all on-shift utilisation ( percentage of time a courier spends working on orders during their shift ) at the time, divided by the number of time periods gathered from all data points. Differently from simple moving average, exponential moving average also represents the usage however its equation places a greater weight on the most recent data points.',
  ),
  'flexStateType?': BenderFlexStateTypeSchema.describe(
    'The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.',
  ),
  'zoneId?': type('string').describe('Zone profile delivery zone id.'),
}).describe('The zone profile object for a given delivery zone.')

export type ZoneProfile = typeof ZoneProfileSchema.infer

export const OrderAddressSchema = type({
  'City?': 'string',
  'Geolocation?': type({ 'Latitude?': 'number', 'Longitude?': 'number' }),
  'Lines?': 'string[]',
  'PostalCode?': 'string',
})

export type OrderAddress = typeof OrderAddressSchema.infer

export const OrderItem2Schema = scope({
  OrderItem2Schema: [
    {
      'Items?': 'OrderItem2Schema',
      'Name?': 'string',
      'Quantity?': 'number',
      'Reference?': 'string',
      'TotalPrice?': 'number',
      'UnitPrice?': 'number',
    },
    '[]',
  ],
}).export().OrderItem2Schema

export type OrderItem2 = typeof OrderItem2Schema.infer

export const OrderItemRestrictionSchema = type({
  'Type?': type("'Alcohol'").describe(
    "The type of restricted item contained in the order. The only supported value is 'Alcohol'.",
  ),
})

export type OrderItemRestriction = typeof OrderItemRestrictionSchema.infer

export const AcceptanceRequestedSchema = type({
  'Currency?': 'string',
  'Customer?': type({
    'Id?': 'number | null',
    'Name?': 'string',
    'PreviousRestaurantOrderCount?': type('number').describe(
      "The customer's previous total number of orders made to this restaurant",
    ),
    'PreviousTotalOrderCount?': type('number').describe(
      "The customer's previous total number of orders made to all restaurants",
    ),
  }),
  'CustomerNotes?': type({ '[string]': 'string' }),
  'FriendlyOrderReference?': 'string',
  'Fulfilment?': type({
    'Address?': OrderAddressSchema,
    'CustomerDueAsap?': 'boolean',
    'CustomerDueDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'Method?': "'Delivery' | 'Collection'",
    'PhoneMaskingCode?': type('string').describe(
      'Code to use when calling customer phone masking number about this order. null if phone masking not enabled',
    ),
    'PhoneNumber?': type('string').describe(
      'Customer phone number (will be phone masking number if enabled)',
    ),
    'PreparationTime?': 'string',
  }),
  'IsTest?': 'boolean',
  'Items?': OrderItem2Schema,
  'OrderId?': 'string',
  'Payment?': type({
    'Lines?': type(type({ 'Paid?': 'boolean', 'Type?': 'string', 'Value?': 'number' })).array(),
  }),
  'PlacedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'PriceBreakdown?': type({
    'Discount?': 'number | null',
    'Fees?': type({
      'Delivery?': 'number | null',
      'Other?': 'number | null',
      'ServiceCharge?': 'number | null',
    }),
    'Items?': 'number | null',
    'Taxes?': 'number | null',
    'Tips?': 'number | null',
  }),
  'Restaurant?': type({
    'Address?': OrderAddressSchema,
    'Id?': type('string').describe('Restaurant Id'),
    'Name?': 'string',
    'PhoneNumber?': 'string',
    'Reference?': 'string',
    'TimeZone?': 'string',
  }),
  'Restrictions?': type(OrderItemRestrictionSchema)
    .array()
    .describe('This is a list of types of restricted items contained in the order.'),
  'TotalPrice?': 'number',
})

export type AcceptanceRequested = typeof AcceptanceRequestedSchema.infer

export const Address2Schema = type({
  'AddressLines?': 'string[]',
  'City?': 'string',
  'Postcode?': 'string',
})

export type Address2 = typeof Address2Schema.infer

export const LocationV2Schema = type({ Latitude: 'number', Longitude: 'number' })

export type LocationV2 = typeof LocationV2Schema.infer

export const AddressV2Schema = type({
  City: 'string',
  'GeoLocation?': LocationV2Schema,
  Lines: 'string[]',
  PostalCode: 'string',
  Geolocation: 'unknown',
})

export type AddressV2 = typeof AddressV2Schema.infer

export const ApplicationStateSchema = type(
  "'OpenApplication' | 'ManualInterventionRequired' | 'ReadyForInitialReview' | 'InitialReviewRejected' | 'ReadyForFinalReview' | 'FinalReviewRejected' | 'Approved'",
).describe('The application state i.e. Open, Approved etc.')

export type ApplicationState = typeof ApplicationStateSchema.infer

export const ApplicationSubmitResponseSchema = type({
  'applicationState?': ApplicationStateSchema.describe(
    'The current application state i.e. Open, Approved etc.',
  ),
})

export type ApplicationSubmitResponse = typeof ApplicationSubmitResponseSchema.infer

export const AssessmentStatusTypesSchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Denotes the type of segmentation status that restaurant can have',
)

export type AssessmentStatusTypes = typeof AssessmentStatusTypesSchema.infer

export const AttemptedDeliveryCreatedSchema = type({
  'OrderId?': type('string').describe('The id of the order'),
  'Reason?': type('string').describe('The reason for creating the attempted delivery'),
  'RestaurantId?': type('number').describe('The id of the restaurant'),
  'Tenant?': type('string').describe('The tenant associated with the order'),
})

export type AttemptedDeliveryCreated = typeof AttemptedDeliveryCreatedSchema.infer

export const AttemptedDeliveryResolvedSchema = type({
  'OrderId?': type('string').describe(
    'The ID of the order for which an attempted delivery query has been resolved',
  ),
  'Resolution?': type({
    'Cancellation?': type({
      'Reason?': type(
        "'new_address_not_within_area' | 'unable_to_reprepare' | 'driver_not_available' | 'area_unsafe' | 'customer_doesnt_want_anymore'",
      ).describe('The reason for cancelling the order'),
    }).describe(
      'The cancellation properties. Only required if the order has been cancelled, otherwise null',
    ),
    'Redelivery?': type({
      'CustomerTimeZone?': type('string').describe(
        'The IANA TZ database name of the time zone the customer that placed the order is in',
      ),
      'NewDueDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Updated due date for delivery of the order in ISO 8601 format'),
      'Status?': type("'driver_at_address' | 'repreparing'").describe(
        'The current status of the order',
      ),
    }).describe(
      'The redelivery properties. Only required if the order is being redelivered, otherwise null',
    ),
    'Type?': type("'order_cancelled' | 'redeliver_order'").describe(
      'The type of resolution to the query, either cancellation or redelivery',
    ),
  }).describe('Details of the resolution to the query'),
  'Tenant?': type("'uk' | 'dk' | 'es' | 'ie' | 'it' | 'no' | 'au' | 'nz'").describe(
    'The tenant of the restaurant the order was placed at',
  ),
})

export type AttemptedDeliveryResolved = typeof AttemptedDeliveryResolvedSchema.infer

export const AttemptedDeliveryResponseReceivedSchema = type({
  'Notes?': 'string',
  'OrderId?': 'string',
  'Tenant?': 'string',
  'Update?': 'string',
})

export type AttemptedDeliveryResponseReceived = typeof AttemptedDeliveryResponseReceivedSchema.infer

export const AvailabilityResultSchema = type({
  'message?': type('string').describe(
    'Error description when something went wrong or `unprocessedPartnerProductIds` any',
  ),
  'processedPartnerProductIds?': type('string[]').describe(
    'Array of partner product identifiers that have been successfully processed',
  ),
  'unprocessedPartnerProductIds?': type('string[]').describe(
    'Array of partner product identifiers that have not been processed',
  ),
})

export type AvailabilityResult = typeof AvailabilityResultSchema.infer

export const AvailabilityResultErrorSchema = type({
  'message?': type('string').describe('Short error description'),
})

export type AvailabilityResultError = typeof AvailabilityResultErrorSchema.infer

export const BinaryObjectSchema = type('File')

export type BinaryObject = typeof BinaryObjectSchema.infer

export const LocationSchema = type({
  'Accuracy?': type('number').describe("This should represent the accuracy of driver's location."),
  'Heading?': type('number').describe(
    'This should represent the degree of heading direction, for example, 0 is north, 90 is east.',
  ),
  Latitude: type('number').describe("This should represent the latitude of the driver's location."),
  Longitude: type('number').describe(
    "This should represent the longitude of the driver's location.",
  ),
  'Speed?': type('number').describe('This should represent the travel speed of the driver.'),
}).describe('GeoLocation object containing latitude and longitude values.')

export type Location = typeof LocationSchema.infer

export const BulkDeliveryDetailsSchema = type({
  'EtaAtDeliveryAddress?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
  ),
  'EtaAtRestaurant?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
  ),
  'Location?': LocationSchema,
  'OrderId?': type('string').describe('Just Eat order identifier'),
  'TimeStampWithUtcOffset?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This should represent the bulk delivery updated timestamp.'),
})

export type BulkDeliveryDetails = typeof BulkDeliveryDetailsSchema.infer

export const BulkDeliveryDetailsListSchema = type(BulkDeliveryDetailsSchema).array()

export type BulkDeliveryDetailsList = typeof BulkDeliveryDetailsListSchema.infer

export const CampaignIdSchema = type({
  'campaignId?': type('string').describe('Id of the campaign'),
})

export type CampaignId = typeof CampaignIdSchema.infer

export const ConnectorderSchema = type({
  'BasketInfo?': type({
    'BasketId?': type('string').describe('Unique Basket Id for the Order.'),
    'DeliveryCharge?': type('number').describe('Amount of cost that comes from delivery.'),
    'Discount?': type('number').describe(
      'The discount amount, used in conjunction with `DiscountType`.',
    ),
    'Discounts?': type(
      type({
        'Discount?': type('number').describe(
          'The discount amount, used in conjunction with `DiscountType`.',
        ),
        'DiscountType?': type('string').describe(
          'The type of discount, e.g. a percentage or the order or fixed amount.',
        ),
        'Id?': type('number').describe('Basket item id.'),
        'QualifyingValue?': type('number').describe(
          'The minimum order amount in order for this discount to be applicable.',
        ),
      }).describe('Discount data'),
    )
      .array()
      .describe('Any Discounts applied to the Order.'),
    'GroupedBasketItems?': type(
      type({
        'BasketItem?': type({
          'CombinedPrice?': type('number').describe(
            'Unit Price plus individual Meal Part item cost.',
          ),
          'Discounts?': type(
            type({
              'Amount?': type('number').describe('Amount of the discount applied'),
              'DiscountType?': type('string').describe('Type of the discount applied'),
            }).describe('Discount data'),
          )
            .array()
            .describe('Any discounts applied to this specific item.'),
          'MealParts?': type(
            type({
              'GroupId?': type('number').describe('The group Id.'),
              'MealPartId?': type('number').describe('The meal part Id.'),
              'Name?': type('string').describe('The name of the meal part.'),
              'OptionalAccessories?': type(
                type({
                  'Name?': type('string').describe('The name of the accessory.'),
                  'OptionalAccessoryId?': type('number').describe('The accessory Id.'),
                  'Quantity?': type('number').describe('The quantity of the accessory.'),
                  'UnitPrice?': type('number').describe('The unit price of the accessory.'),
                }).describe('Optional accessory'),
              )
                .array()
                .describe('Optional accessories'),
              'RequiredAccessories?': type(
                type({
                  'GroupId?': type('number').describe('The group Id of the accessory.'),
                  'Name?': type('string').describe('The name of the accessory.'),
                  'RequiredAccessoryId?': type('number').describe('The accessory Id.'),
                  'UnitPrice?': type('number').describe('The unit price of the accessory.'),
                }).describe('Required accessory'),
              )
                .array()
                .describe('Required accessories'),
              'Synonym?': type('string').describe('The synonym of the meal part.'),
            }).describe('Meal part data'),
          )
            .array()
            .describe('Represents sub-parts of a meal.'),
          'MenuCardNumber?': type('string').describe('Menu card number.'),
          'MultiBuyDiscounts?': type(
            type({
              'Amount?': type('number').describe('Amount of the discount applied'),
              'DiscountType?': type('string').describe('Type of the discount applied'),
              'OrderItemId?': type('string').describe('Id of the Order item.'),
              'ProductTypeId?': type('number').describe(
                'The Id of the product type the discount applies to.',
              ),
            }).describe('Multi-purchase discount data'),
          )
            .array()
            .describe('Any multi-purchase discounts applied to this item.'),
          'Name?': type('string').describe(
            'The Item name, e.g. Chicken Tikka Masala or Family Meal Deal 3.',
          ),
          'OptionalAccessories?': type(
            type({
              'Name?': type('string').describe('The name of the accessory.'),
              'OptionalAccessoryId?': type('number').describe('The accessory Id.'),
              'Quantity?': type('number').describe('The quantity of the accessory.'),
              'UnitPrice?': type('number').describe('The unit price of the accessory.'),
            }).describe('Optional accessory'),
          )
            .array()
            .describe(
              'An option item added to the Basket Item, this may be options such as Garlic Bread or a bottle of Coke.',
            ),
          'ProductId?': type('number').describe('Id of the Product.'),
          'ProductTypeId?': type('number').describe('Id of the Product.'),
          'RequiredAccessories?': type(
            type({
              'GroupId?': type('number').describe('The group Id of the accessory.'),
              'Name?': type('string').describe('The name of the accessory.'),
              'RequiredAccessoryId?': type('number').describe('The accessory Id.'),
              'UnitPrice?': type('number').describe('The unit price of the accessory.'),
            }).describe('Required accessory'),
          )
            .array()
            .describe('Items required as part of the Item, for example, Pizza base sauce.'),
          'Synonym?': type('string').describe('Legacy - ignore.'),
          'UnitPrice?': type('number').describe('The price of the item.'),
        }).describe('An item in the Basket.'),
        'CombinedPrice?': type('number').describe(
          'The total price of the Basket Item (including discounts).',
        ),
        'MenuCardNumber?': type('string').describe('Menu card number.'),
        'OrderSubId?': type('number').describe('Order `SubId`'),
        'Quantity?': type('number').describe('The quantity of Basket Items requested.'),
      }).describe('An item in the Basket.'),
    )
      .array()
      .describe('Grouped basket items'),
    'MenuId?': type('number').describe("Id of the Restaurant's menu."),
    'MultiBuyDiscount?': type('number').describe('MultiBuy discount.'),
    'SubTotal?': type('number').describe('The Basket total cost, excluding any discounts.'),
    'ToSpend?': type('number').describe('Amount to spend.'),
    'Total?': type('number').describe('Total price of the Order.'),
  }).describe('Basket data'),
  'CustomerInfo?': type({
    'Address?': type('string').describe('Customer Address. Note that Address is comma delimited.'),
    'City?': type('string').describe('The name of the city where the Customer is located.'),
    'DisplayPhoneNumber?': type('string').describe("The customer's masked phone number."),
    'Email?': type('string').describe('Email address for the Customer.'),
    'Id?': type('string').describe('The JUST EAT Customer Id.'),
    'Latitude?': type('number').describe('Customer address latitude. Will be 0 if not provided.'),
    'LocationAccuracyDescription?': type('string').describe('Location accuracy description'),
    'LocationAccuracyInMeters?': type('number').describe(
      'Accuracy of the location data in meters.',
    ),
    'LocationSource?': type('string').describe('Provider of the location data.'),
    'Longitude?': type('number').describe('Customer address longitude. Will be 0 if not provided.'),
    'Name?': type('string').describe('The name of the Customer.'),
    'PhoneMaskingCode?': type('string').describe(
      'Code to use when calling customer phone masked number (`DisplayPhoneNumber`) about this order. Null if phone masking not enabled',
    ),
    'PhoneNumber?': type('string').describe(
      "The customer's unmasked phone number. Please don't expose this to drivers, instead use this number to provide your own phone masking number or use the JustEat masked number `DisplayPhoneNumber` below",
    ),
    'Postcode?': type('string').describe('The post code where Customer is located.'),
    'PreviousRestuarantOrderCount?': type('number').describe(
      'The number of Orders the Customer has placed at this Restaurant via JUST EAT',
    ),
    'TimeZone?': type('string').describe(
      "Customer timezone, e.g. 'Central European Standard Time'.",
    ),
  }).describe('Customer data'),
  'CustomerOrderId?': type('number').describe(
    'This is a deprecated customer-facing ID that we maintain to support existing implementations.',
  ),
  'FriendlyOrderReference?': type('string').describe(
    'The customer facing identifier for the order, which should be used in any UI or receipts to identify the order to the customer, driver or restaurant. This identifier is not guaranteed to be globally unique.',
  ),
  'Id?': type('string').describe(
    'The unique identifier for an order within the country. You can provide this ID whenever sending requests related to the order. Note that further messages from Just Eat relating to this order may not use this same identifier, use `OrderId` for a more consistent identifier.',
  ),
  'IsAMiniFistPumpOrder?': type('boolean').describe('Legacy Promotion - Ignore.'),
  'Order?': type({
    'DueDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Ignore - use `DueDateWithUtcOffset`.'),
    'DueDateWithUtcOffset?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The DateTime when the Customer has been told they will receive the Order.'),
    'InitialDueDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Ignore - use `IntialDueDateWithUtcOffset`.'),
    'InitialDueDateWithUtcOffset?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'When the Customer was originally told the order would be delivered (prior to Restaurant adjustment)',
    ),
    'NoteToRestaurant?': type('string').describe(
      'Notes from the customer about their order. In addition to notes for the restaurant, this field can also delivery instructions - and should be displayed to the delivery driver.',
    ),
    'PickupNoticePeriod?': type('string').describe(
      'Desired minimum amount of notice needed before the driver arrives to pickup the order at the restaurant. This is to allow restaurant enough time to prepare the order. If less notice is given the driver may have to wait for the order to be prepared. Field is in the format "hh:mm:ss"',
    ),
    'PlacedDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date Customer placed the order. Note that JUST EAT accepts pre-orders therefore there may be a significant difference between Placed Date and Due Date This Date/Time is set as UTC without an offset, regardless of Country.',
    ),
    'PromptAsap?': type('boolean').describe('Did the Customer request the Order to ready ASAP'),
    'RdsPickupTimeWithUtcOffset?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the Delivery Partner needs to be at the Restaurant to pickup the Order.'),
    'ServiceType?': type("'Collection' | 'Delivery'").describe('Type of the Order.'),
  }).describe('Order data'),
  'OrderId?': type('string').describe(
    'Globally unique Identifier for the order. Please use this whenever sending requests related to this order. Just Eat will provide this same identifier on any further messages relating to this order.',
  ),
  'OrderReference?': type('string').describe(
    'This field is used to store external references to the order. This is defined by either Just Eat or the partner that created the order.',
  ),
  'PaymentInfo?': type({
    'CashOnDelivery?': type('boolean').describe('Is the Customer paying on Delivery.'),
    'DriverTipValue?': type('number').describe('The value of the tip given to the Driver.'),
    'PaidDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('DateTime when the Order was Paid (excludes UTC offset).'),
    'PaymentLines?': type(
      type({
        'CardFee?': type('number').describe('Was there a fee for the payment mechanism.'),
        'Type?': type("'Card'").describe('How was the order Paid.'),
        'Value?': type('number').describe('The value of the payment.'),
      }).describe('Payment line data'),
    )
      .array()
      .describe('How the Customer has paid for the Order.'),
    'Total?': type('number').describe('The total order value.'),
    'TotalComplementary?': type('number').describe('Order amount covered by JUST EAT.'),
  }).describe('Payment data'),
  'RestaurantInfo?': type({
    'AddressLines?': type(type('string').describe('Address line'))
      .array()
      .describe('Restaurant address.'),
    'City?': type('string').describe('The name of the city where the Restaurant is located'),
    'DispatchMethod?': type('string').describe('`DispatchMethod` to use.'),
    'EmailAddress?': type('string').describe('Email address for the Restaurant.'),
    'Id?': type('string').describe('Unique ID of the Restaurant.'),
    'Latitude?': type('number').describe('Restaurant address latitude. Will be 0 if not provided.'),
    'Longitude?': type('number').describe(
      'Restaurant address longitude. Will be 0 if not provided.',
    ),
    'Name?': type('string').describe('The name of the Restaurant.'),
    'PhoneNumber?': type('string').describe('The Restaurant phone number.'),
    'PickupNotes?': type('string').describe('Order pickup instructions for the Delivery Partner.'),
    'Postcode?': type('string').describe('The post code where Restaurant is located'),
  }).describe('Restaurant data'),
  'Restrictions?': type(OrderItemRestrictionSchema)
    .array()
    .describe('This is a list of types of restricted items contained in the order.'),
})

export type Connectorder = typeof ConnectorderSchema.infer

export const ConnectorderListSchema = type(ConnectorderSchema).array()

export type ConnectorderList = typeof ConnectorderListSchema.infer

export const ConsumerMarketingPreferencev2Schema = type({
  'emailAddress?': type('string').describe('The email address of the consumer'),
  'updates?': ConsumerMarketingPreferenceSchema.describe(
    'Collection of marketing channel subscription updates',
  ),
})

export type ConsumerMarketingPreferencev2 = typeof ConsumerMarketingPreferencev2Schema.infer

export const CreateAttemptedDeliverySchema = type({
  'ReasonCode?': type("'problem_with_address' | 'no_answer'").describe(
    'The reason the attempted delivery event was created',
  ),
})

export type CreateAttemptedDelivery = typeof CreateAttemptedDeliverySchema.infer

export const CreateDeliveryPoolSchema = type({
  name: type('string').describe('The name of the pool, used by operations teams, in reports, etc.'),
  'restaurants?': type('number[]').describe(
    'A list of Just Eat restaurant ids served by the delivery pool.',
  ),
})

export type CreateDeliveryPool = typeof CreateDeliveryPoolSchema.infer

export const CustomerSchema = type({
  'Address?': Address2Schema,
  'CustomerReference?': 'string',
  'Email?': 'string',
  'Location?': LocationSchema,
  'Name?': 'string',
  'PhoneNumber?': 'string',
})

export type Customer = typeof CustomerSchema.infer

export const CustomerV2Schema = type({
  Address: AddressV2Schema,
  'DisplayPhoneNumber?': type('string').describe(
    'If you implement phone masking provide a masked number here',
  ),
  'Email?': 'string',
  Name: 'string',
  PhoneNumber: type('string').describe("The customer's real phone number"),
})

export type CustomerV2 = typeof CustomerV2Schema.infer

export const ScoreTypesSchema = type('0 | 1 | 2').describe(
  'Represent the type of score data. Value of this field will depend on the category.',
)

export type ScoreTypes = typeof ScoreTypesSchema.infer

export const CustomerExperienceScoreDetailSchema = type({
  'hasPassed?': type('boolean').describe(
    'Represent if the restaurant has passed the customer experience score criteria',
  ),
  'maximumScore?': type('number').describe(
    'Represent the maximum customer experience score that can be achieved by the restaurant',
  ),
  'requiredScore?': type('number').describe(
    'Represent the customer experience score required to pass the customer experience score criteria',
  ),
  'score?': type('number').describe(
    'Represent the customer experience score achieved by the restaurant',
  ),
  'scoreType?': ScoreTypesSchema.describe(
    'Represent the type of score data. It would always be number (0) customer experience score.',
  ),
}).describe(
  'Details of how customer experience score has contributed to get the segmentation status',
)

export type CustomerExperienceScoreDetail = typeof CustomerExperienceScoreDetailSchema.infer

export const DeliveryAbortWithReasonSchema = type({
  'deliveryPartnerReasonCode?': type('string').describe(
    'The original reason code from the delivery partner',
  ),
  'reason?': type(
    "'cancelled_by_requester' | 'package_not_available' | 'restaurant_closed' | 'package_damaged' | 'address_error' | 'driver_problem' | 'could_not_reach_customer' | 'technical_problem' | 'incorrect_package' | 'other'",
  ).describe('The detailed Just Eat delivery partner cancellation reason code'),
})

export type DeliveryAbortWithReason = typeof DeliveryAbortWithReasonSchema.infer

export const DeliveryDetailsSchema = type({
  'Location?': LocationSchema,
  'TimeStampWithUtcOffset?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This should represent the delivery detailed updated timestamp.'),
})

export type DeliveryDetails = typeof DeliveryDetailsSchema.infer

export const VehicleDetailsSchema = type({ 'Vehicle?': 'string', 'VehicleRegistration?': 'string' })

export type VehicleDetails = typeof VehicleDetailsSchema.infer

export const DeliveryDriverAssignedDetailsSchema = type({
  'DriverContactNumber?': type('string').describe(
    "This should represent the driver's contact number.",
  ),
  'DriverName?': type('string').describe("This should represent the driver's name."),
  'EtaAtDeliveryAddress?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
  ),
  'EtaAtRestaurant?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
  ),
  'Location?': LocationSchema,
  'TimeStampWithUtcOffset?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This should represent the driver assigned timestamp.'),
  'VehicleDetails?': VehicleDetailsSchema,
})

export type DeliveryDriverAssignedDetails = typeof DeliveryDriverAssignedDetailsSchema.infer

export const DeliveryDriverDetailsWithEtaSchema = type({
  'EtaAtDeliveryAddress?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
  ),
  'Location?': LocationSchema,
  'TimeStampWithUtcOffset?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This should represent the Eta calculated timestamp.'),
})

export type DeliveryDriverDetailsWithEta = typeof DeliveryDriverDetailsWithEtaSchema.infer

export const DeliveryDriverLocationSchema = type({
  'EtaAtDeliveryAddress?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
  ),
  'EtaAtRestaurant?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
  ),
  'Location?': LocationSchema,
  'TimeStampWithUtcOffset?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This should represent the location updated timestamp.'),
})

export type DeliveryDriverLocation = typeof DeliveryDriverLocationSchema.infer

export const DeliveryDriverUnassignedDetailsSchema = type({
  'Comment?': type('string').describe('This should represent the comment on the unassignment.'),
  'DriverContactNumber?': type('string').describe(
    "This should represent the driver's contact number.",
  ),
  'DriverName?': type('string').describe("This should represent the driver's name."),
  'EtaAtDeliveryAddress?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
  ),
  'EtaAtRestaurant?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
  ),
  'Location:?': LocationSchema.describe(
    "This should represent the driver's geographic location (longitude and latitude)",
  ),
  'Reason?': type('string').describe(
    "This should represent the delivery partner's reason for unassigning themselves from the order.",
  ),
  'TimeStampWithUtcOffset?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This should represent the driver unassigned timestamp.'),
  'UnassignedBy?': type('string').describe(
    'This should represent the actor who triggered unassignment.',
  ),
})

export type DeliveryDriverUnassignedDetails = typeof DeliveryDriverUnassignedDetailsSchema.infer

export const DeliveryEtaMinutesSchema = type(
  type({
    'Approximate?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    ).describe('Approximate delivery eta in minutes'),
    'RangeLower?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    ).describe('Lower bound of delivery eta in minutes'),
    'RangeUpper?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    ).describe('Upper bound of delivery eta in minutes'),
  }),
).or('null')

export type DeliveryEtaMinutes = typeof DeliveryEtaMinutesSchema.infer

export const DeliveryPoolSchema = type({
  'name?': type('string').describe(
    'The name of the pool, used by operations teams, in reports, etc.',
  ),
  'restaurants?': type('number[]').describe(
    'A list of Just Eat restaurant ids served by the delivery pool.',
  ),
})

export type DeliveryPool = typeof DeliveryPoolSchema.infer

export const DeliveryPoolHoursSchema = type({
  friday: type({
    'closed?': type('boolean').describe('true if the pool is closed for the day'),
    poolTimes: type(
      type({
        endTime: type('string').describe('pool end time for Friday (HH:mm)'),
        startTime: type('string').describe('pool start time for Friday (HH:mm)'),
      }),
    )
      .array()
      .describe('pool start and end times for the day'),
  }),
  monday: type({
    'closed?': type('boolean').describe('true if the pool is closed for the day'),
    poolTimes: type(
      type({
        endTime: type('string').describe('pool end time for Monday (HH:mm)'),
        startTime: type('string').describe('pool start time for Monday (HH:mm)'),
      }),
    )
      .array()
      .describe('pool start and end times for the day'),
  }),
  saturday: type({
    'closed?': type('boolean').describe('true if the pool is closed for the day'),
    poolTimes: type(
      type({
        endTime: type('string').describe('pool end time for Saturday (HH:mm)'),
        startTime: type('string').describe('pool start time for Saturday (HH:mm)'),
      }),
    )
      .array()
      .describe('pool start and end times for the day'),
  }),
  sunday: type({
    'closed?': type('boolean').describe('true if the pool is closed for the day'),
    poolTimes: type(
      type({
        endTime: type('string').describe('pool end time for Sunday (HH:mm)'),
        startTime: type('string').describe('pool start time for Sunday (HH:mm)'),
      }),
    )
      .array()
      .describe('pool start and end times for the day'),
  }),
  thursday: type({
    'closed?': type('boolean').describe('true if the pool is closed for the day'),
    poolTimes: type(
      type({
        endTime: type('string').describe('pool end time for Thursday (HH:mm)'),
        startTime: type('string').describe('pool start time for Thursday (HH:mm)'),
      }),
    )
      .array()
      .describe('pool start and end times for the day'),
  }),
  tuesday: type({
    'closed?': type('boolean').describe('true if the pool is closed for the day'),
    poolTimes: type(
      type({
        endTime: type('string').describe('pool end time for Tuesday (HH:mm)'),
        startTime: type('string').describe('pool start time for Tuesday (HH:mm)'),
      }),
    )
      .array()
      .describe('pool start and end times for the day'),
  }),
  wednesday: type({
    'closed?': type('boolean').describe('true if the pool is closed for the day'),
    poolTimes: type(
      type({
        endTime: type('string').describe('pool end time for Wednesday (HH:mm)'),
        startTime: type('string').describe('pool start time for Wednesday (HH:mm)'),
      }),
    )
      .array()
      .describe('pool start and end times for the day'),
  }),
})

export type DeliveryPoolHours = typeof DeliveryPoolHoursSchema.infer

export const DeliveryRestaurantslistSchema = type({
  'restaurants?': type('number[]').describe(
    'A list of Just Eat restaurant ids served by the pool.',
  ),
})

export type DeliveryRestaurantslist = typeof DeliveryRestaurantslistSchema.infer

export const DocumentContentTypeSchema = type(
  "'image/jpeg' | 'image/png' | 'application/pdf' | 'application/msword'",
).describe(
  'The content type of this document. Can be used by the client to display the file correctly',
)

export type DocumentContentType = typeof DocumentContentTypeSchema.infer

export const DocumentMetadataSchema = type({
  'contentType?': DocumentContentTypeSchema.describe('Content type of the document'),
  'dateAdded?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the document is added [YYYY-MM-DDThh:mm:ssZ (UTC)]'),
  'documentKey?': type('string').describe(
    'Key of document being added. This is the s3 object key that you have already added',
  ),
})

export type DocumentMetadata = typeof DocumentMetadataSchema.infer

export const DocumentTypeSchema = type(
  "'Menu' | 'PhotoId' | 'AddressProof' | 'FsaCertificate' | 'Logo' | 'OwnershipInfo' | 'Shopfront'",
).describe('The type of the document')

export type DocumentType = typeof DocumentTypeSchema.infer

export const DocumentSchema = type({
  'documentMetadata?': DocumentMetadataSchema.describe('Metadata of document being added'),
  'documentType?': DocumentTypeSchema.describe('Type of document being added'),
})

export type Document = typeof DocumentSchema.infer

export const DocumentLinkResponseSchema = type({
  'documentKey?': type('string').describe('The name of the document'),
  'headers?': type({ '[string]': 'string' }).describe(
    'Headers that will be passed when calling S3',
  ),
  'href?': type('string').describe(
    'The signed URL for S3. It includes the random generated file name which is usually a GUID.',
  ),
  'method?': type("'GET' | 'PUT' | 'DELETE'").describe(
    'The method the client should use when calling S3',
  ),
})

export type DocumentLinkResponse = typeof DocumentLinkResponseSchema.infer

export const DocumentRejectionTypeSchema = type(
  "'Other' | 'IncorrectDocument' | 'NotClearEnough' | 'Outdated' | 'NoOwnersName' | 'NoOwnersPhoto' | 'NoBusinessAddress' | 'NoBusinessName' | 'MissingPages' | 'Handwritten' | 'MissingInformation' | 'NoAllergenKey' | 'LogoNameDoesNotMatch' | 'CopyrightInfringement' | 'PhotoFromInternet'",
).describe('The rejection reason of a document')

export type DocumentRejectionType = typeof DocumentRejectionTypeSchema.infer

export const DocumentReviewsSchema = type({
  'rejectionReasons?': type(
    type(
      type({
        'comment?': type('string').describe('Any other review comments'),
        'type?': DocumentRejectionTypeSchema,
      }),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 10'))
    .describe('An array of rejection reasons'),
})

export type DocumentReviews = typeof DocumentReviewsSchema.infer

export const DocumentStateSchema = type(
  "'NotAvailable' | 'Received' | 'ReadyForInitialReview' | 'InitialToBeRejected' | 'InitialNoIssuesFound' | 'InitialReviewRejected' | 'ReadyForFinalReview' | 'FinalReviewNoIssuesFound' | 'FinalReviewToBeRejected' | 'FinalReviewRejected' | 'Approved'",
).describe('The state of a document')

export type DocumentState = typeof DocumentStateSchema.infer

export const DocumentStateUpdateSchema = type({
  'documentState?': DocumentStateSchema.describe('The new state of the document'),
})

export type DocumentStateUpdate = typeof DocumentStateUpdateSchema.infer

export const DriverLocationSchema = type({
  'Location?': LocationV2Schema,
  'OrderId?': 'string',
  'TimeStamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DriverLocation = typeof DriverLocationSchema.infer

export const DriverStatusSchema = type({
  'DriverContactNumber?': 'string',
  'DriverName?': 'string',
  'EstimatedDeliveryTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'EstimatedPickupTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Event?':
    "'DriverAssigned' | 'DriverAtRestaurant' | 'OnItsWay' | 'AtDeliveryAddress' | 'Delivered'",
  'OrderId?': 'string',
  'TimeStamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DriverStatus = typeof DriverStatusSchema.infer

export const EmailaddressSchema = type({
  'EmailAddress?': type('string').describe('An email address for an account.'),
})

export type Emailaddress = typeof EmailaddressSchema.infer

export const EstimatedDeliveryTimeSchema = type({
  'DurationInMinutes?': 'string',
  'RestaurantReference?': 'string',
})

export type EstimatedDeliveryTime = typeof EstimatedDeliveryTimeSchema.infer

export const EstimatedTimeSchema = type({
  'bestGuess?': type('string').describe('Your best estimation (hh:mm:ss)'),
})

export type EstimatedTime = typeof EstimatedTimeSchema.infer

export const EtaEstimateSchema = type({
  'bestGuess?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
  ),
  'estimatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This is the time at which you are doing the estimation'),
})

export type EtaEstimate = typeof EtaEstimateSchema.infer

export const ExtensibleObjectSchema = type('unknown')

export type ExtensibleObject = typeof ExtensibleObjectSchema.infer

export const Fee2Schema = type({ 'Type?': 'string', 'Value?': 'number' })

export type Fee2 = typeof Fee2Schema.infer

export const FulfillmentSchema = type({
  'Method?': 'string',
  'PickupTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Table?': 'string',
})

export type Fulfillment = typeof FulfillmentSchema.infer

export const FulfilmentV2Schema = type({
  'DueAsap?': type('boolean').describe('If food should be delivered ASAP'),
  DueDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the customer expects the food. Time must be in the future'),
  Method: "'Delivery' | 'Collection'",
})

export type FulfilmentV2 = typeof FulfilmentV2Schema.infer

export const HygieneSchemeSchema = type('0 | 1 | 2').describe(
  'Denotes the type of hygiene scheme supported',
)

export type HygieneScheme = typeof HygieneSchemeSchema.infer

export const HygieneScoreDetailSchema = type({
  'hasPassed?': type('boolean').describe(
    'Represent if the restaurant has passed the hygiene score criteria',
  ),
  'maximumScore?': type(type(type('number').or('string')).or(type({})))
    .or('null')
    .describe(
      'Represent the maximum hygiene score that can be achieved. Based in the score type value, type of this field can be string or number of in future anything else',
    ),
  'requiredScore?': type(type('number').or('string'))
    .or(type({}))
    .describe(
      'Represent the hygiene score required to pass hygiene criteria. Based in the score type value, type of this field can be string or number of in future anything else',
    ),
  'scheme?': HygieneSchemeSchema.describe('Represent the hygiene scheme used by the restaurant'),
  'score?': type(type('number').or('string'))
    .or(type({}))
    .describe(
      'Represent the hygiene score achieved by restaurant. Based in the score type value, type of this field can be string or number of in future anything else',
    ),
  'scoreType?': ScoreTypesSchema.describe(
    'Represent the type of score data. Value of this field will depend which hygiene method is supported by restaurant.',
  ),
}).describe(
  'Details of hygiene rating experience score has contributed to get the segmentation status',
)

export type HygieneScoreDetail = typeof HygieneScoreDetailSchema.infer

export const InitialRestaurantRequestSchema = type({
  address: type({
    'city?': type('string').describe('The name of the city the restaurant is located'),
    'lines?': type('string[]')
      .and(type('1 <= unknown[] <= 3'))
      .describe('The address lines the restaurant is located'),
    'postalCode?': type('string').describe('The post code the restaurant is located'),
  }).describe('The address of the restaurant'),
  name: type('string').describe('The name of the restaurant'),
  owner: type({
    'emailAddress?': type('string').describe('The email address of the restaurant owner'),
    'familyName?': type('string').describe('The last name of the restaurant owner'),
    'givenName?': type('string').describe('The first name of the restaurant owner'),
    'phoneNumber?': type('string').describe('The phone number of the restaurant owner'),
  }).describe('The owner of the restaurant'),
})

export type InitialRestaurantRequest = typeof InitialRestaurantRequestSchema.infer

export const Item2Schema = scope({
  Item2Schema: {
    'Description?': 'string',
    'Items?': 'Item2Schema[]',
    'OptionReference?': 'string',
    'Quantity?': 'number',
    'Reference?': 'string',
  },
}).export().Item2Schema

export type Item2 = typeof Item2Schema.infer

export const ItemV2Schema = scope({
  ItemV2Schema: {
    'Items?': 'ItemV2Schema[]',
    'Name?': 'string',
    'Quantity?': 'number.integer',
    'Reference?': 'string',
    'UnitPrice?': 'number.integer',
  },
}).export().ItemV2Schema

export type ItemV2 = typeof ItemV2Schema.infer

export const ItemsV2Schema = type({
  'Items?': type(ItemV2Schema).array(),
  Name: 'string',
  Quantity: 'number.integer >= 1',
  Reference: type('string').describe("The item's ID that you hold"),
  TotalPrice: type('number').describe('Price of this item x quantity and all sub items'),
  'UnitPrice?': 'number.integer',
})

export type ItemsV2 = typeof ItemsV2Schema.infer

export const LateOrderCompensationOptionsSchema = type(LateOrderCompensationOptionSchema).array()

export type LateOrderCompensationOptions = typeof LateOrderCompensationOptionsSchema.infer

export const LateOrderCompensationQuery2Schema = type({
  'compensationOptions?': LateOrderCompensationOptionsSchema.describe(
    'List of possible options for compensation',
  ),
  'orderId?': type('string').describe('Just Eat order identifier'),
  'restaurantId?': type('string').describe('Just Eat restaurant identifier'),
  'tenant?': type('string').describe('Tenant (Country) of order restaurant.'),
})

export type LateOrderCompensationQuery2 = typeof LateOrderCompensationQuery2Schema.infer

export const LateOrderQuerySchema = type({
  'orderId?': type('string').describe('Just Eat order identifier'),
  'restaurantId?': type('string').describe('Just Eat restaurant identifier'),
  'tenant?': type('string').describe('Tenant (Country) of order restaurant.'),
})

export type LateOrderQuery = typeof LateOrderQuerySchema.infer

export const LinesV2Schema = type({
  'LastCardDigits?': 'string',
  'Paid?': 'boolean',
  'ServiceFee?': 'number',
  Type: "'Cash' | 'Card' | 'AccountCredit' | 'Voucher'",
  'Value?': 'number',
})

export type LinesV2 = typeof LinesV2Schema.infer

export const MenuIngestionCompleteSchema = type({
  'correlationId?': type('string').describe('The ID of the execution which has been completed'),
  'fault?': type({
    'errors?': type(
      type({
        'code?': type('string').describe('An alphanumeric code for the error'),
        'description?': type('string').describe(
          'A description of the error to help you resolve the issue',
        ),
      }),
    )
      .array()
      .describe('Details of errors which caused the fault'),
    'id?': type('string').describe('A unique ID for the fault'),
  }).describe(
    'Details of the fault which caused the menu ingestion to fail. This is only present if menu ingestion did not complete successfully',
  ),
  'restaurantId?': type('string').describe('The Just Eat restaurant ID'),
  'result?': type("'success' | 'fail'").describe('The result of the menu ingestion process'),
  'tenant?': type("'au' | 'dk' | 'es' | 'ie' | 'it' | 'no' | 'uk' | 'nz'").describe(
    'Country code for the market the restaurant is in',
  ),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO-8601 datetime at which the menu ingestion completed'),
})

export type MenuIngestionComplete = typeof MenuIngestionCompleteSchema.infer

export const ObjectSchema = type({})

export type Object = typeof ObjectSchema.infer

export const OnItsWayDetailsSchema = type({
  'EstimatedArrivalTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "This should represent the delivery partner's best guess at when the driver will arrive at the customer's address. In other words, it should not just contain the delivery time initially requested by Just Eat.",
  ),
  'Location?': LocationSchema,
  'TimeStampWithUtcOffset?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This should represent the driver on its ways timestamp.'),
})

export type OnItsWayDetails = typeof OnItsWayDetailsSchema.infer

export const OnItsWayPercentageSchema = type({
  'hasPassed?': type('boolean').describe(
    'Represent if the restaurant has passed the on-its-way threshold',
  ),
  'requiredScore?': type('number').describe(
    'Represent the on its way percentage required to pass the on-its-way threshold',
  ),
  'score?': type('number').describe('Represent the on-its-way percentage of restaurant'),
  'scoreType?': ScoreTypesSchema.describe(
    'Represent the type of score data. It would always be percentage (1) for on-its-way.',
  ),
}).describe(
  'Details of how on its way experience score has contributed to get the segmentation status',
)

export type OnItsWayPercentage = typeof OnItsWayPercentageSchema.infer

export const OrderAcceptRequestSchema = type({
  'TimeAcceptedFor?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type OrderAcceptRequest = typeof OrderAcceptRequestSchema.infer

export const OrderAcceptedSchema = type({
  'AcceptedFor?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Event?': 'string',
  'OrderId?': 'string',
})

export type OrderAccepted = typeof OrderAcceptedSchema.infer

export const OrderCancelRequestSchema = type({
  'Message?': type('string').describe('Reason why this order is being cancelled.'),
})

export type OrderCancelRequest = typeof OrderCancelRequestSchema.infer

export const OrderCancelled2Schema = type({
  'Event?': 'string',
  'OrderId?': 'string',
  'Reason?': type(
    "'cust_cancelled_changed_mind' | 'cust_cancelled_delivery_too_long' | 'cust_cancelled_made_mistake' | 'cust_cancelled_other' | 'delivery_partner_cancelled' | 'rest_cancelled_customer_absent' | 'rest_cancelled_customer_requested' | 'rest_cancelled_declined' | 'rest_cancelled_drivers_unavailable' | 'rest_cancelled_fake_order' | 'rest_cancelled_other' | 'rest_cancelled_out_of_stock' | 'rest_cancelled_too_busy' | 'system_cancelled_other' | 'system_cancelled_test_order'",
  ).describe('The reason the order was cancelled.'),
})

export type OrderCancelled2 = typeof OrderCancelled2Schema.infer

export const OrderDueDateRequestSchema = type({
  'DueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The updated ETA for the order'),
})

export type OrderDueDateRequest = typeof OrderDueDateRequestSchema.infer

export const OrderReadyForPreparationSchema = type({
  'Currency?': 'string',
  'Customer?': type({ 'Id?': 'string', 'Name?': 'string' }),
  'CustomerNotes?': type({ '[string]': 'string' }),
  'Fulfilment?': type({
    'Address?': type({
      'City?': 'string',
      'Geolocation?': LocationSchema,
      'Lines?': 'string[]',
      'PostalCode?': 'string',
    }),
    'CustomerDueAsap?': 'boolean',
    'CustomerDueDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'Method?': "'Delivery' | 'Collection'",
    'PhoneNumber?': 'string',
    'PreparationTime?': 'string',
    'PrepareFor?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'IsTest?': 'boolean',
  'Items?': type(ItemV2Schema).array(),
  'OrderId?': 'string',
  'Payment?': type({
    'Lines?': type(
      type({
        'Paid?': 'boolean',
        'Type?': "'card' | 'cash' | 'credit' | 'other'",
        'Value?': 'number',
      }),
    ).array(),
  }),
  'PlacedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'PriceBreakdown?': type({
    'Discount?': 'number',
    'Fees?': type({ 'Delivery?': 'number', 'Other?': 'number', 'ServiceCharge?': 'number' }),
    'Items?': 'number',
    'Taxes?': 'number',
    'Tips?': 'number',
  }),
  'Restaurant?': type({
    'Address?': type({
      'City?': 'string',
      'Geolocation?': LocationSchema,
      'Lines?': 'string[]',
      'PostalCode?': 'string',
    }),
    'Id?': 'string',
    'Name?': 'string',
    'PhoneNumber?': 'string',
    'Reference?': 'string',
  }),
  'TotalPrice?': 'number',
})

export type OrderReadyForPreparation = typeof OrderReadyForPreparationSchema.infer

export const OrderRejectRequestSchema = type({
  'Message?': type('string').describe('Reason why this order is being rejected.'),
})

export type OrderRejectRequest = typeof OrderRejectRequestSchema.infer

export const OrderRejectedSchema = type({
  'Event?': 'string',
  'RejectedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'RejectedBy?': 'string',
  'RejectedReason?': 'string',
})

export type OrderRejected = typeof OrderRejectedSchema.infer

export const PaymentSchema = type({
  'CardCharges?': 'number',
  'CashOnDelivery?': 'boolean',
  'DeliveryCharge?': 'number',
  'DriverTipValue?': 'number',
  'Fees?': type(Fee2Schema).array(),
  'RestaurantTipValue?': 'number',
  'Total?': 'number',
})

export type Payment = typeof PaymentSchema.infer

export const RestaurantDetailsSchema = type({
  Address: 'string',
  'City?': 'string',
  Email: 'string',
  Id: 'number.integer',
  Location: LocationSchema,
  Name: 'string',
  'PhoneNumber?': 'string',
  'Postcode?': 'string',
})

export type RestaurantDetails = typeof RestaurantDetailsSchema.infer

export const OrderRequestSchema = type({
  Basket: 'string',
  Customer: CustomerSchema,
  'CustomerNote?': 'string',
  DueDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'EventUpdateUri?': 'string',
  'FriendlyOrderReference?': 'string',
  'Fulfillment?': FulfillmentSchema,
  'IsRds?': 'boolean',
  OrderReference: 'string',
  'PartnerName?': 'string',
  PartnerSubscriptionId: 'number.integer',
  Payment: PaymentSchema,
  PlacedDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  RestaurantDetails: RestaurantDetailsSchema,
  'RestaurantReference?': 'string',
  'TimeStampAccepted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type OrderRequest = typeof OrderRequestSchema.infer

export const TaxV2Schema = type({ Percentage: 'number', Type: 'string', Value: 'number' })

export type TaxV2 = typeof TaxV2Schema.infer

export const PaymentV2Schema = type({
  'Fees?': type(Fee2Schema).array(),
  Lines: type(LinesV2Schema).array(),
  'PaidDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Taxes?': type(TaxV2Schema).array(),
  'Tips?': type(Fee2Schema).array(),
})

export type PaymentV2 = typeof PaymentV2Schema.infer

export const RestaurantV2Schema = type(
  type({ 'Id?': type('number.integer').describe('Our restaurant ID') }),
).or(
  type({
    'Reference?': type('string').describe(
      'If we hold a mapping for your restaurant IDs to ours - use your ID here',
    ),
  }),
)

export type RestaurantV2 = typeof RestaurantV2Schema.infer

export const OrderRequestV2Schema = type({
  Customer: CustomerV2Schema,
  'CustomerNotes?': type({ 'NoteForDelivery?': 'string', 'NoteForRestaurant?': 'string' }),
  'FriendlyOrderReference?': 'string',
  Fulfilment: FulfilmentV2Schema,
  'IsTest?': 'boolean',
  Items: type(ItemsV2Schema).array(),
  OrderReference: 'string',
  Payment: PaymentV2Schema,
  Restaurant: RestaurantV2Schema,
  TotalPrice: 'number',
})

export type OrderRequestV2 = typeof OrderRequestV2Schema.infer

export const OrderStatusRequestSchema = type({
  'Data?': type({ '[string]': 'string' }),
  'Message?': 'string',
  Status: type("'InKitchen' | 'FailedToSendToKitchen' | 'Accepted' | 'Rejected'").describe(
    'The requested new state of the order',
  ),
  'TimeAcceptedFor?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  TimeStamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type OrderStatusRequest = typeof OrderStatusRequestSchema.infer

export const OrderTimeUpdatedSchema = type({
  'dayOfWeek?': type(
    "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
  ).describe('The day of the week that has been updated.'),
  'lowerBoundMinutes?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Order time lower bound value, in minutes.'),
  'restaurantId?': type('string').describe('The Just Eat restaurant ID'),
  'serviceType?': type("'Delivery' | 'Collection'").describe('Service type of the order time.'),
  'upperBoundMinutes?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Order time upper bound value, in minutes.'),
})

export type OrderTimeUpdated = typeof OrderTimeUpdatedSchema.infer

export const OrderScoreDetailSchema = type({
  'hasPassed?': type('boolean').describe(
    'Represent if the restaurant has passed the order score criteria',
  ),
  'maximumScore?': type('number').describe(
    'Represent the maximum order score that can be achieved by the restaurant',
  ),
  'requiredScore?': type('number').describe(
    'Represent the order score required to pass the order score criteria',
  ),
  'score?': type('number').describe('Represent the order score achieved by the restaurant'),
  'scoreType?': ScoreTypesSchema.describe(
    'Represent the type of score data. It would always be number (0) customer experience score.',
  ),
}).describe('Details of how order score has contributed to get the segmentation status')

export type OrderScoreDetail = typeof OrderScoreDetailSchema.infer

export const OrderTimeSchema = type({
  'dayOfWeek?': type(
    "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
  ).describe('Day of week for order time'),
  'lowerBoundMinutes?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Order time lower bound value, in minutes.'),
  'serviceType?': type("'Delivery' | 'Collection'").describe('Service type of the order time'),
  'upperBoundMinutes?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Order time upper bound value, in minutes.'),
}).describe('The object representing order time entry')

export type OrderTime = typeof OrderTimeSchema.infer

export const PartnerRestaurantTemporaryOfflineStatusSchema = type({
  'Message?': 'string',
  'Status?': "'TempOffline' | 'ClosedToday' | 'None'",
})

export type PartnerRestaurantTemporaryOfflineStatus =
  typeof PartnerRestaurantTemporaryOfflineStatusSchema.infer

export const PasswordSchema = type({
  'Password?': type('string').describe('A password for a consumers account.'),
})

export type Password = typeof PasswordSchema.infer

export const PatchDeliveryPoolSchema = type({
  'name?': type('string').describe(
    'The name of the pool, used by operations teams, in reports, etc.',
  ),
  'restaurants?': type('number[]').describe(
    'A list of Just Eat restaurant ids served by the delivery pool.',
  ),
})

export type PatchDeliveryPool = typeof PatchDeliveryPoolSchema.infer

export const ProductIdListSchema = type(
  type('string').describe('Array of partner product identifiers'),
).array()

export type ProductIdList = typeof ProductIdListSchema.infer

export const ReadyForPickupSchema = type({
  'Event?': "'Ready for pickup'",
  'Timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ReadyForPickup = typeof ReadyForPickupSchema.infer

export const ResolveAttemptedDeliveryCancelSchema = type({
  'ReasonCode?': type(
    "'new_address_not_within_area' | 'unable_to_reprepare' | 'driver_not_available' | 'area_unsafe' | 'customer_doesnt_want_anymore'",
  ).describe('The reason the order has been cancelled'),
})

export type ResolveAttemptedDeliveryCancel = typeof ResolveAttemptedDeliveryCancelSchema.infer

export const ResolveAttemptedDeliveryRedeliverSchema = type({
  'NewDueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Updated due date for delivery of the order'),
  'Status?': type("'driver_at_address' | 'repreparing'").describe(
    'The current status of the order',
  ),
})

export type ResolveAttemptedDeliveryRedeliver = typeof ResolveAttemptedDeliveryRedeliverSchema.infer

export const RestaurantSchema = type({
  'address?': type({
    'city?': type('string').describe('The name of the city the restaurant is located'),
    'lines?': type('string[]')
      .and(type('1 <= unknown[] <= 3'))
      .describe('The address lines the restaurant is located'),
    'postalCode?': type('string').describe('The post code the restaurant is located'),
  }).describe('The address of the restaurant'),
  'applicationMetadata?': type(
    type({
      'applicationType?': type("'Unknown' | 'Standard' | 'NonStandard' | null").describe(
        'The type of sign up application i.e. Standard, Non-Standard.',
      ),
      'occupancyType?': type(
        "'Unknown' | 'Single' | 'MultipleBusinessSingleOwnership' | 'MultipleBusinessMultipleOwnership' | 'Other' | null",
      ).describe(
        'The nature of occupancy that restaurant is using e.g Single, Multiple businesses under one ownership, Multiple businesses under multiple ownership etc...',
      ),
      'premiseType?': type(
        "'Unknown' | 'HighStreet' | 'GhostKitchen' | 'Residential' | 'PubOrHotelSameName' | 'PubOrHotelDifferentName' | 'PubOrHotelLeased' | 'PubOrHotelUnknown' | 'Unit' | 'Stall' | 'ShoppingCentre' | 'Van' | 'Other'",
      )
        .or('null')
        .describe('The type of premises that restaurant is using e.g Pub, Hotel, Stall etc...'),
    }),
  )
    .or('null')
    .describe('Extra information about the restaurant, like the premises and ownership status'),
  'applicationState?': ApplicationStateSchema.describe(
    'The current application state of the restaurant',
  ),
  'bankDetails?': type({
    'accountHolderName?': type('string').describe('The name on the bank account'),
    'bankAccountNumber?': type('string').describe('The bank account number'),
    'bankName?': type('string').describe('The name of the bank'),
    'bankSortCode?': type('string').describe('The sort code'),
  }).describe('Account holder information for the restaurant'),
  'createdDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the restaurant was created [YYYY-MM-DDThh:mm:ssZ (UTC)]'),
  'fulfilment?': type({
    'type?': type("'DeliveryAndCollection' | 'CollectionOnly' | 'JustEatDelivery'").describe(
      'The delivery type of the restaurant',
    ),
  }).describe('The delivery type of the restaurant'),
  'hygiene?': type({ 'rating?': type('string').describe('The rating score') }).describe(
    'The food hygiene rating for the restaurant',
  ),
  'lastUpdatedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the restaurant was last updated [YYYY-MM-DDThh:mm:ssZ (UTC)]'),
  'menu?': type({
    'requestedCuisines?': type('string[]')
      .and(type('1 <= unknown[] <= 2'))
      .describe('The restaurant cuisines'),
  }).describe('The restaurant menu'),
  'name?': type('string').describe('The name of the restaurant'),
  'owner?': type({
    'emailAddress?': type('string').describe('The email address of the restaurant owner'),
    'familyName?': type('string').describe('The last name of the restaurant owner'),
    'givenName?': type('string').describe('The first name of the restaurant owner'),
    'phoneNumber?': type('string').describe('The phone number of the restaurant owner'),
  }).describe('The restaurant owner'),
})

export type Restaurant = typeof RestaurantSchema.infer

export const RestaurantDetailsUpdatedSchema = type({
  'event?': "'RestaurantUpdated'",
  'restaurants?': type(
    type({
      'city?': 'string',
      'firstLine?': 'string',
      'id?': type('number').describe('The JUST EAT restaurant id'),
      'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'name?': 'string',
      'postcode?': 'string',
    }),
  ).array(),
  'tenant?': type('string').describe('The country the restaurant(s) exists in'),
})

export type RestaurantDetailsUpdated = typeof RestaurantDetailsUpdatedSchema.infer

export const RestaurantHoursChangedSchema = type({
  'Event?': "'OpenHoursForRestaurantChanged'",
  'OpenHours?': type(
    type({
      'CloseTime?': type('string').describe(
        'The close time (HH:mm) (Wide clock, i.e. if before start it is following day)',
      ),
      'Closed?': type('boolean').describe('The restaurant is closed for the day'),
      'DayOfWeek?': type(
        "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
      ).describe('The day of the week the times are for.'),
      'OpenTime?': type('string').describe('The open time (HH:mm)'),
    }),
  ).array(),
  'RestaurantReference?': type('string').describe('The JUST EAT Restaurant Id'),
  'Tenant?': type('string').describe('The country the restaurant exists in'),
})

export type RestaurantHoursChanged = typeof RestaurantHoursChangedSchema.infer

export const RestaurantInformationUpdatedSchema = type({
  'RestaurantInformationUpdated?': type({
    'RestaurantId?': type('string').describe('The JUST EAT Restaurant Id'),
    'RestaurantInfo?': type({
      'address?': type({
        'city?': 'string',
        'firstLine?': 'string',
        'location?': type({ 'lat?': 'number', 'lng?': 'number' }),
        'postcode?': 'string',
      }),
      'allergenPhoneNumber?': 'string',
      'allergenUrl?': 'string',
      'alternativeOwnerName?': 'string',
      'alternativeOwnerNumber?': 'string',
      'brandName?': 'string',
      'companyNo?': 'string',
      'email?': 'string',
      'id?': 'number.integer',
      'legalName?': 'string',
      'logoUrl?': 'string',
      'mobileNumber?': 'string',
      'name?': 'string',
      'openingClosingTimes?': type({
        'fridayClosed?': 'boolean',
        'fridayClosingTimeOfDay?': 'string',
        'fridayOpeningTimeOfDay?': 'string',
        'mondayClosed?': 'boolean',
        'mondayClosingTimeOfDay?': 'string',
        'mondayOpeningTimeOfDay?': 'string',
        'saturdayClosed?': 'boolean',
        'saturdayClosingTimeOfDay?': 'string',
        'saturdayOpeningTimeOfDay?': 'string',
        'sundayClosed?': 'boolean',
        'sundayClosingTimeOfDay?': 'string',
        'sundayOpeningTimeOfDay?': 'string',
        'thursdayClosed?': 'boolean',
        'thursdayClosingTimeOfDay?': 'string',
        'thursdayOpeningTimeOfDay?': 'string',
        'tuesdayClosed?': 'boolean',
        'tuesdayClosingTimeOfDay?': 'string',
        'tuesdayOpeningTimeOfDay?': 'string',
        'wednesdayClosed?': 'boolean',
        'wednesdayClosingTimeOfDay?': 'string',
        'wednesdayOpeningTimeOfDay?': 'string',
      }),
      'ownerName?': 'string',
      'phoneNumber?': 'string',
      'seoName?': 'string',
      'signupReference?': 'string',
    }),
    'Tenant?': type('string').describe('The country the restaurant exists in'),
  }),
  'event?': "'RestaurantInformationUpdated'",
})

export type RestaurantInformationUpdated = typeof RestaurantInformationUpdatedSchema.infer

export const RestaurantOfflineStatus2Schema = type({
  'Event?': "'RestaurantOfflineStatus'",
  'RestaurantOfflineStatus?': RestaurantOfflineStatusSchema,
  'RestaurantReference?': type('string').describe('The JUST EAT Restaurant Id'),
})

export type RestaurantOfflineStatus2 = typeof RestaurantOfflineStatus2Schema.infer

export const RestaurantStatusSchema = type({
  'Event?': "'RestaurantStatusChange'",
  'Message?': type('string').describe(
    'This field should not be used but has been left in the callback for backwards compatibility purposes',
  ),
  'RestaurantReference?': type('string').describe('The JUST EAT Restaurant Id'),
  'Status?': "'online' | 'offline'",
})

export type RestaurantStatus = typeof RestaurantStatusSchema.infer

export const RestaurantEmailAddressSchema = type({
  'emailAddress?': type('string').describe(
    'The email address of the restaurant that the login link will be sent to',
  ),
})

export type RestaurantEmailAddress = typeof RestaurantEmailAddressSchema.infer

export const SearchAddressSchema = type({
  'City?': type('string').describe('City the restaurant is in'),
  'FirstLine?': type('string').describe("First line of the restaurant's address"),
  'Latitude?': type('number').describe('Latitude of the restaurant'),
  'Longitude?': type('number').describe('Longitude of the restaurant'),
  'Postcode?': type('string').describe('Postcode of the restaurant'),
}).describe('The address of the restaurant')

export type SearchAddress = typeof SearchAddressSchema.infer

export const SearchRestaurant2Schema = type({
  'Address?': SearchAddressSchema.describe("The restaurant's address"),
  'DeliveryEtaMinutes?': DeliveryEtaMinutesSchema.describe(
    'Information about the approximate delivery time',
  ),
  'DriveDistance?': type('number').describe(
    'The distance to drive from restaurant to delivery location in miles',
  ),
  'DriveInfoCalculated?': type('boolean').describe(
    'Flag indicating that the driving information has been calculated',
  ),
  'Id?': type('number').describe('The id of the restaurant'),
  'IsOpenNowForDelivery?': type('boolean').describe(
    'Indicates the restaurant is now open for delivery',
  ),
  'Name?': type('string').describe('The name of the restaurant'),
  'UniqueName?': type('string').describe('The unique name of the restaurant on Just Eat'),
  'Url?': type('string').describe("The URL of the restaurant's menu page"),
})

export type SearchRestaurant2 = typeof SearchRestaurant2Schema.infer

export const SearchRestaurantsSchema = type({
  'Restaurants?': type(SearchRestaurant2Schema)
    .array()
    .describe('A list of restaurants matching the search criteria'),
})

export type SearchRestaurants = typeof SearchRestaurantsSchema.infer

export const SegmentationHistorySchema = type({
  'dateAssessed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when the segmentation assessment was made'),
  'hasLocalLegendCriteriaBeenMet?': type('boolean').describe(
    'Represents if the restaurant achieved local legend status at that point or not',
  ),
  'status?': AssessmentStatusTypesSchema.describe('The segmentation status for restaurant'),
}).describe(
  'Represents list of last four segmentation statuses, sorted reverse chronologically by assessment date.',
)

export type SegmentationHistory = typeof SegmentationHistorySchema.infer

export const SegmentationHistoryListSchema = type(SegmentationHistorySchema)
  .array()
  .describe(
    'Represents list of last four segmentation statuses, sorted reverse chronologically by assessment date.',
  )

export type SegmentationHistoryList = typeof SegmentationHistoryListSchema.infer

export const SegmentationStatusDetailSchema = type({
  'customerExperienceScore?': CustomerExperienceScoreDetailSchema.describe(
    'Details of how customer experience score has contributed to get the segmentation status',
  ),
  'hygiene?': HygieneScoreDetailSchema.describe(
    'Details of hygiene rating experience score has contributed to get the segmentation status',
  ),
  'onItsWayPercentage?': OnItsWayPercentageSchema.describe(
    'Details of how on its way experience score has contributed to get the segmentation status',
  ),
  'orderScore?': OrderScoreDetailSchema.describe(
    'Details of how order score has contributed to get the segmentation status',
  ),
}).describe('Represent the details of segmentation status sub-scores')

export type SegmentationStatusDetail = typeof SegmentationStatusDetailSchema.infer

export const SegmentationStatusSchema = type({
  'details?': SegmentationStatusDetailSchema.describe(
    'Represent the details of segmentation status',
  ),
  'id?': type('number').describe('The JUST EAT restaurant id'),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of last status change'),
  'status?': AssessmentStatusTypesSchema.describe('The segmentation status for restaurant'),
})

export type SegmentationStatus = typeof SegmentationStatusSchema.infer

export const SendToPosFailedSchema = type({ 'OrderId?': 'string' })

export type SendToPosFailed = typeof SendToPosFailedSchema.infer

export const SupportRequest2Schema = type({
  'body?': type('string').describe('Detail of the request'),
  'orderid?': type('string').describe('The id of the order this request relates to'),
  'subject?': type('string').describe('What is this request about?'),
})

export type SupportRequest2 = typeof SupportRequest2Schema.infer

export const TenantsSchema = type("'au' | 'ca' | 'dk' | 'es' | 'ie' | 'it' | 'nz' | 'uk'")

export type Tenants = typeof TenantsSchema.infer

export const UpdateOrderTimeRequest2Schema = type({
  'lowerBoundMinutes?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Order time lower bound value, in minutes.'),
  'upperBoundMinutes?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Order time upper bound value, in minutes.'),
}).describe('Request object for order time update')

export type UpdateOrderTimeRequest2 = typeof UpdateOrderTimeRequest2Schema.infer

export const ExpiresAfterHeaderSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const RetryAfterHeaderSchema = type('string')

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
      schema: _4XXErrorSchemaSchema,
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
      schema: _4XXErrorSchemaSchema,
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
      schema: _500ErrorSchemaSchema,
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
      schema: _5XXErrorSchemaSchema,
    },
  },
  description: 'Service Unavailable',
  headers: { 'Retry-After': { $ref: '#/components/headers/Retry-After' } },
}

export const postAcceptanceRequestedHandler = defineHandler({
  json: { '~standard': AcceptanceRequestedSchema['~standard'] },
})

export const putAttemptedDeliveryQueryResolvedHandler = defineHandler({
  json: { '~standard': AttemptedDeliveryResolvedSchema['~standard'] },
})

export const getCheckoutTenantCheckoutIdHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', checkoutId: 'string' })['~standard'] },
  header: { '~standard': type({ 'user-agent': 'string' })['~standard'] },
  response: { '~standard': CheckoutGetResponseSchema['~standard'] },
})

export const patchCheckoutTenantCheckoutIdHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', checkoutId: 'string' })['~standard'] },
  header: { '~standard': type({ 'user-agent': 'string' })['~standard'] },
  json: { '~standard': CheckoutUpdateRequestSchema['~standard'] },
  response: { '~standard': CheckoutUpdateResponseSchema['~standard'] },
})

export const getCheckoutTenantCheckoutIdFulfilmentAvailabletimesHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', checkoutId: 'string' })['~standard'] },
  header: { '~standard': type({ 'user-agent': 'string' })['~standard'] },
  response: { '~standard': GetAvailableFulfilmentTimesResponseSchema['~standard'] },
})

export const getConsumersTenantHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string' })['~standard'] },
  query: {
    '~standard': type({ emailAddress: 'string', accountType: "'registered'", count: 'string' })[
      '~standard'
    ],
  },
})

export const postConsumersTenantHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string' })['~standard'] },
  json: { '~standard': ConsumerCreateSchema['~standard'] },
  response: { '~standard': ConsumerCreateResponseSchema['~standard'] },
})

export const getConsumersTenantMeCommunicationPreferencesHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string' })['~standard'] },
  response: { '~standard': CommunicationPreferencesSchema['~standard'] },
})

export const getConsumersTenantMeCommunicationPreferencesTypeHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', type: CommunicationTypesSchema })['~standard'] },
  response: { '~standard': ChannelSubscriptionsWithDerivedFieldSchema['~standard'] },
})

export const putConsumersTenantMeCommunicationPreferencesTypeHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', type: CommunicationTypesSchema })['~standard'] },
  json: { '~standard': ChannelSubscriptionsSchema['~standard'] },
})

export const postConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelHandler =
  defineHandler({
    param: {
      '~standard': type({
        tenant: 'string',
        type: CommunicationTypesSchema,
        channel: CommunicationChannelsSchema,
      })['~standard'],
    },
  })

export const deleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelHandler =
  defineHandler({
    param: {
      '~standard': type({ tenant: 'string', type: CommunicationTypesSchema, channel: 'string' })[
        '~standard'
      ],
    },
  })

export const putDeliveryFailedHandler = defineHandler({
  json: { '~standard': AttemptedDeliveryCreatedSchema['~standard'] },
})

export const getDeliveryFeesTenantHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string' })['~standard'] },
  query: {
    '~standard': type({
      restaurantIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 200')),
      ),
      deliveryTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'zone?': 'string',
      'latlong?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).array(),
        ).and(type('unknown[] == 2')),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'restaurants?': type(RestaurantDeliveryFeesSchema)
          .array()
          .describe('Collection of restaurants for which delivery fees were found.'),
      }),
    ).or('null')['~standard'],
  },
})

export const getDeliveryEstimateHandler = defineHandler({
  query: {
    '~standard': type({
      restaurantReference: 'string',
      'toLat?': 'string',
      'toLon?': 'string',
      'toPostcode?': 'string',
    })['~standard'],
  },
  response: { '~standard': EstimatedDeliveryTimeSchema['~standard'] },
})

export const getDeliveryPoolsHandler = defineHandler({
  response: {
    '~standard': type({
      'delivery-pool-id?': type({
        'name?': type('string').describe(
          'The name of the pool, used by operations teams, in reports, etc.',
        ),
        'restaurants?': type('number[]').describe(
          'A list of Just Eat restaurant ids served by the delivery pool.',
        ),
      }),
    })['~standard'],
  },
})

export const postDeliveryPoolsHandler = defineHandler({
  json: { '~standard': CreateDeliveryPoolSchema['~standard'] },
})

export const getDeliveryPoolsDeliveryPoolIdHandler = defineHandler({
  param: { '~standard': type({ deliveryPoolId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'name?': type('string').describe(
        'The name of the pool, used by operations teams, in reports, etc.',
      ),
      'restaurants?': type('number[]').describe(
        'A list of Just Eat restaurant ids served by the delivery pool.',
      ),
    })['~standard'],
  },
})

export const putDeliveryPoolsDeliveryPoolIdHandler = defineHandler({
  param: { '~standard': type({ deliveryPoolId: 'string' })['~standard'] },
  json: { '~standard': CreateDeliveryPoolSchema['~standard'] },
  response: {
    '~standard': type({
      'name?': type('string').describe(
        'The name of the pool, used by operations teams, in reports, etc.',
      ),
      'restaurants?': type('number[]').describe(
        'A list of Just Eat restaurant ids served by the delivery pool.',
      ),
    })['~standard'],
  },
})

export const deleteDeliveryPoolsDeliveryPoolIdHandler = defineHandler({
  param: { '~standard': type({ deliveryPoolId: 'string' })['~standard'] },
})

export const patchDeliveryPoolsDeliveryPoolIdHandler = defineHandler({
  param: { '~standard': type({ deliveryPoolId: 'string' })['~standard'] },
  json: { '~standard': PatchDeliveryPoolSchema['~standard'] },
  response: {
    '~standard': type({
      'name?': type('string').describe(
        'The name of the pool, used by operations teams, in reports, etc.',
      ),
      'restaurants?': type('number[]').describe(
        'A list of Just Eat restaurant ids served by the delivery pool.',
      ),
    })['~standard'],
  },
})

export const getDeliveryPoolsDeliveryPoolIdAvailabilityRelativeHandler = defineHandler({
  param: { '~standard': type({ deliveryPoolId: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'bestGuess?': type('string').describe('Your best estimation (hh:mm:ss)') })[
      '~standard'
    ],
  },
})

export const putDeliveryPoolsDeliveryPoolIdAvailabilityRelativeHandler = defineHandler({
  param: { '~standard': type({ deliveryPoolId: 'string' })['~standard'] },
  json: { '~standard': EstimatedTimeSchema['~standard'] },
})

export const putDeliveryPoolsDeliveryPoolIdHoursHandler = defineHandler({
  param: { '~standard': type({ deliveryPoolId: 'string' })['~standard'] },
  json: { '~standard': DeliveryPoolHoursSchema['~standard'] },
})

export const putDeliveryPoolsDeliveryPoolIdRestaurantsHandler = defineHandler({
  param: { '~standard': type({ deliveryPoolId: 'string' })['~standard'] },
  response: { '~standard': DeliveryRestaurantslistSchema['~standard'] },
})

export const deleteDeliveryPoolsDeliveryPoolIdRestaurantsHandler = defineHandler({
  param: { '~standard': type({ deliveryPoolId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'restaurants?': type('number[]').describe(
        'A list of Just Eat restaurant ids served by the delivery pool.',
      ),
    })['~standard'],
  },
})

export const putDriverAssignedToDeliveryHandler = defineHandler({
  json: { '~standard': DriverStatusSchema['~standard'] },
})

export const putDriverAtDeliveryAddressHandler = defineHandler({
  json: { '~standard': DriverStatusSchema['~standard'] },
})

export const putDriverAtRestaurantHandler = defineHandler({
  json: { '~standard': DriverStatusSchema['~standard'] },
})

export const putDriverHasDeliveredOrderHandler = defineHandler({
  json: { '~standard': DriverStatusSchema['~standard'] },
})

export const putDriverLocationHandler = defineHandler({
  json: { '~standard': DriverLocationSchema['~standard'] },
})

export const putDriverOnTheirWayToDeliveryAddressHandler = defineHandler({
  json: { '~standard': DriverStatusSchema['~standard'] },
})

export const postLateOrderCompensationQueryHandler = defineHandler({
  json: { '~standard': LateOrderCompensationQuerySchema['~standard'] },
})

export const postLateOrderQueryHandler = defineHandler({
  json: { '~standard': LateOrderQuerySchema['~standard'] },
})

export const postMenuIngestionCompleteHandler = defineHandler({
  json: { '~standard': MenuIngestionCompleteSchema['~standard'] },
})

export const postOrderAcceptedHandler = defineHandler({
  json: { '~standard': OrderAcceptedSchema['~standard'] },
})

export const postOrderCancelledHandler = defineHandler({
  json: { '~standard': OrderCancelledSchema['~standard'] },
})

export const postOrderEligibleForRestaurantCompensationHandler = defineHandler({
  json: { '~standard': OrderEligibleForRestaurantCompensationSchema['~standard'] },
})

export const putOrderIsReadyForPickupHandler = defineHandler({
  json: { '~standard': ReadyForPickupSchema['~standard'] },
})

export const postOrderReadyForPreparationAsyncHandler = defineHandler({
  json: { '~standard': OrderReadyForPreparationSchema['~standard'] },
})

export const postOrderReadyForPreparationSyncHandler = defineHandler({
  json: { '~standard': OrderReadyForPreparationSchema['~standard'] },
})

export const postOrderRejectedHandler = defineHandler({
  json: { '~standard': OrderRejectedSchema['~standard'] },
})

export const putOrderRequiresDeliveryAcceptanceHandler = defineHandler({
  json: { '~standard': ConnectorderListSchema['~standard'] },
})

export const postOrderTimeUpdatedHandler = defineHandler({
  json: { '~standard': OrderTimeUpdatedSchema['~standard'] },
})

export const postOrdersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-je-api-version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': OrderRequestV2Schema['~standard'] },
  response: { '~standard': type({ 'OrderId?': 'string' })['~standard'] },
})

export const putOrdersDeliverystateDriverlocationHandler = defineHandler({
  json: { '~standard': BulkDeliveryDetailsListSchema['~standard'] },
})

export const putOrdersOrderIdAcceptHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  json: { '~standard': OrderAcceptRequestSchema['~standard'] },
})

export const putOrdersOrderIdCancelHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  json: { '~standard': OrderCancelRequestSchema['~standard'] },
})

export const postOrdersOrderIdCompleteHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
})

export const putOrdersOrderIdDeliverystateAtdeliveryaddressHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  json: { '~standard': DeliveryDetailsSchema['~standard'] },
})

export const putOrdersOrderIdDeliverystateAtrestaurantHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  json: { '~standard': DeliveryDriverDetailsWithEtaSchema['~standard'] },
})

export const putOrdersOrderIdDeliverystateAtrestaurantetaHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  json: { '~standard': EtaEstimateSchema['~standard'] },
})

export const putOrdersOrderIdDeliverystateDeliveredHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  json: { '~standard': DeliveryDetailsSchema['~standard'] },
})

export const putOrdersOrderIdDeliverystateDriverassignedHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  json: { '~standard': DeliveryDriverAssignedDetailsSchema['~standard'] },
})

export const putOrdersOrderIdDeliverystateDriverlocationHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  json: { '~standard': DeliveryDriverLocationSchema['~standard'] },
})

export const putOrdersOrderIdDeliverystateDriverunassignedHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  json: { '~standard': DeliveryDriverUnassignedDetailsSchema['~standard'] },
})

export const putOrdersOrderIdDeliverystateOnitswayHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  json: { '~standard': OnItsWayDetailsSchema['~standard'] },
})

export const putOrdersOrderIdDuedateHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  json: { '~standard': OrderDueDateRequestSchema['~standard'] },
})

export const putOrdersOrderIdIgnoreHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
})

export const postOrdersOrderIdReadyforcollectionHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
})

export const putOrdersOrderIdRejectHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  json: { '~standard': OrderRejectRequestSchema['~standard'] },
})

export const postOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponseHandler =
  defineHandler({
    param: { '~standard': type({ tenant: 'string', orderId: 'string' })['~standard'] },
    header: { '~standard': type({ authorization: 'string' })['~standard'] },
    json: { '~standard': LateOrderRestaurantResponseSchema['~standard'] },
  })

export const postOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponseHandler =
  defineHandler({
    param: { '~standard': type({ tenant: 'string', orderId: 'string' })['~standard'] },
    header: { '~standard': type({ authorization: 'string' })['~standard'] },
    json: { '~standard': LateOrderCompensationRestaurantResolutionSchema['~standard'] },
  })

export const postOrdersTenantOrderIdRestaurantqueriesCompensationHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', orderId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': CreateRestaurantCompensationQuerySchema['~standard'] },
})

export const putRedeliveryRequestedHandler = defineHandler({
  json: { '~standard': AttemptedDeliveryResponseReceivedSchema['~standard'] },
})

export const putRestaurantOfflineStatusHandler = defineHandler({
  json: { '~standard': RestaurantOfflineStatusSchema['~standard'] },
})

export const putRestaurantOnlineStatusHandler = defineHandler({
  json: { '~standard': RestaurantOfflineStatusSchema['~standard'] },
})

export const getRestaurantsBylatlongHandler = defineHandler({
  query: {
    '~standard': type({
      latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cuisine?': 'string',
      'restaurantName?': 'string',
      'brandName?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: 'string', 'accept-tenant?': 'string' })['~standard'],
  },
  response: {
    '~standard': type(type(SearchResponseSchema).or(ExternalSearchResponseSchema)).or(
      SearchWebResponseSchema,
    )['~standard'],
  },
})

export const getRestaurantsBypostcodePostcodeHandler = defineHandler({
  param: { '~standard': type({ postcode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cuisine?': 'string',
      'restaurantName?': 'string',
      'brandName?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'authorization?': 'string', 'accept-tenant?': 'string' })['~standard'],
  },
  response: {
    '~standard': type(type(SearchResponseSchema).or(ExternalSearchResponseSchema)).or(
      SearchWebResponseSchema,
    )['~standard'],
  },
})

export const putRestaurantsDriverEtaHandler = defineHandler({
  json: { '~standard': RestaurantETAsSchema['~standard'] },
  response: { '~standard': IgnoredRestaurantIdsSchema['~standard'] },
})

export const getRestaurantsTenantRestaurantIdCatalogueHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', restaurantId: 'string' })['~standard'] },
  response: { '~standard': MenuBaseSchema['~standard'] },
})

export const getRestaurantsTenantRestaurantIdCatalogueAvailabilitiesHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', restaurantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': PagedAvailabilitiesResponseSchema['~standard'] },
})

export const getRestaurantsTenantRestaurantIdCatalogueCategoriesHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', restaurantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': PagedCategoriesResponseSchema['~standard'] },
})

export const getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItemsHandler =
  defineHandler({
    param: {
      '~standard': type({ tenant: 'string', restaurantId: 'string', categoryId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        limit: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': 'string',
      })['~standard'],
    },
    response: { '~standard': PagedCategoryItemsResponseSchema['~standard'] },
  })

export const getRestaurantsTenantRestaurantIdCatalogueItemsHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', restaurantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': PagedMenuItemsResponseSchema['~standard'] },
})

export const getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsHandler = defineHandler({
  param: {
    '~standard': type({ tenant: 'string', restaurantId: 'string', itemId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': PagedMenuDealGroupsResponseSchema['~standard'] },
})

export const getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariationsHandler =
  defineHandler({
    param: {
      '~standard': type({
        tenant: 'string',
        restaurantId: 'string',
        itemId: 'string',
        dealGroupId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        limit: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': 'string',
      })['~standard'],
    },
    response: { '~standard': PagedDealItemVariationResponseSchema['~standard'] },
  })

export const getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroupsHandler =
  defineHandler({
    param: {
      '~standard': type({ tenant: 'string', restaurantId: 'string', itemId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        limit: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': 'string',
      })['~standard'],
    },
    response: { '~standard': PagedMenuModifierGroupsResponseSchema['~standard'] },
  })

export const getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariationsHandler = defineHandler({
  param: {
    '~standard': type({ tenant: 'string', restaurantId: 'string', itemId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': PagedVariationsResponseSchema['~standard'] },
})

export const getRestaurantsTenantRestaurantIdCustomerclaimsHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', restaurantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'toDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to(
              'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
            ),
        ).or('null'),
      ),
      'offset?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to(
              'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
            ),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
  response: { '~standard': ClaimsResponseSchema['~standard'] },
})

export const getRestaurantsTenantRestaurantIdCustomerclaimsIdHandler = defineHandler({
  param: {
    '~standard': type({ tenant: 'string', restaurantId: 'string', id: 'string' })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
  response: { '~standard': OrderClaimSchema['~standard'] },
})

export const postRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseHandler =
  defineHandler({
    param: {
      '~standard': type({ tenant: 'string', restaurantId: 'string', id: 'string' })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
    json: { '~standard': OrderClaimRestaurantResponseSchema['~standard'] },
  })

export const putRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustificationHandler =
  defineHandler({
    param: {
      '~standard': type({ tenant: 'string', restaurantId: 'string', id: 'string' })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
    json: { '~standard': JustificationSchema['~standard'] },
  })

export const getRestaurantsTenantRestaurantIdFeesHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', restaurantId: 'string' })['~standard'] },
  header: { '~standard': type({ 'user-agent?': 'string' })['~standard'] },
  response: { '~standard': RestaurantFeesSchema['~standard'] },
})

export const putRestaurantsTenantRestaurantIdFeesHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', restaurantId: 'string' })['~standard'] },
  header: { '~standard': type({ 'user-agent?': 'string' })['~standard'] },
  json: { '~standard': RestaurantFeesSchema['~standard'] },
  response: { '~standard': RestaurantFeesSchema['~standard'] },
})

export const getRestaurantsTenantRestaurantIdMenuHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', restaurantId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
})

export const putRestaurantsTenantRestaurantIdMenuHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', restaurantId: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: 'string', 'content-type?': 'string' })['~standard'],
  },
  json: { '~standard': MenuSchema['~standard'] },
  response: { '~standard': MenuIngestionResponseSchema['~standard'] },
})

export const getRestaurantsTenantRestaurantIdOrdertimesHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', restaurantId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: {
    '~standard': type(type(OrderTimeSchema).array())
      .and(type('unknown[] <= 14'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)['~standard'],
  },
})

export const putRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceTypeHandler = defineHandler({
  param: {
    '~standard': type({
      tenant: 'string',
      restaurantId: 'string',
      dayOfWeek:
        "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
      serviceType: "'Delivery' | 'Collection'",
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': UpdateOrderTimeRequestSchema['~standard'] },
})

export const getRestaurantsTenantRestaurantIdServicetimesHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', restaurantId: 'string' })['~standard'] },
  response: { '~standard': ServiceTimesSchema['~standard'] },
})

export const putRestaurantsTenantRestaurantIdServicetimesHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', restaurantId: 'string' })['~standard'] },
  json: { '~standard': ServiceTimesSchema['~standard'] },
  response: { '~standard': ServiceTimesSchema['~standard'] },
})

export const getSearchAutocompleteTenantHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string' })['~standard'] },
  query: {
    '~standard': type({
      searchTerm: 'string',
      latlong: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).array(),
        ).and(type('unknown[] == 2')),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': AutoCompleteSearchResponseSchema['~standard'] },
})

export const getSearchRestaurantsTenantHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string' })['~standard'] },
  query: {
    '~standard': type({
      searchTerm: 'string',
      latlong: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).array(),
        ).and(type('unknown[] == 2')),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': RestaurantSearchResponseSchema['~standard'] },
})

export const postSendToPosFailedHandler = defineHandler({
  json: { '~standard': SendToPosFailedSchema['~standard'] },
})

export const postV1TenantRestaurantsEventOfflineHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-je-requester': 'string', 'x-je-user-role': UserRoleSchema })[
      '~standard'
    ],
  },
  json: { '~standard': OfflineRestaurantsRequestModelSchema['~standard'] },
  response: {
    '~standard': type({
      'restaurantEventId?': type('string').describe('The ID of the offline event created'),
      'restaurantIds?': type('string').describe(
        'A CSV of the restaurant IDs added to the offline event',
      ),
    })['~standard'],
  },
})

export const deleteV1TenantRestaurantsIdEventOfflineHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-je-requester': 'string', 'x-je-user-role': UserRoleSchema })[
      '~standard'
    ],
  },
})

export const postTenantOrdersOrderIdQueriesAttempteddeliveryHandler = defineHandler({
  param: { '~standard': type({ tenant: 'string', orderId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': CreateAttemptedDeliverySchema['~standard'] },
})

export const postTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorderHandler =
  defineHandler({
    param: { '~standard': type({ tenant: 'string', orderId: 'string' })['~standard'] },
    header: { '~standard': type({ authorization: 'string' })['~standard'] },
    json: { '~standard': ResolveAttemptedDeliveryRedeliverSchema['~standard'] },
  })
