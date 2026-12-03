import { Elysia } from 'elysia'
import {
  AddressSchema,
  AdjustmentConditionLengthOfStayRuleSchema,
  AmenitySchema,
  CancellationFeeSchema,
  CancellationPolicySchema,
  ConditionsSchema,
  ExternalUrlSchema,
  GenericErrorSchema,
  HotelAgreementStubSchema,
  HotelFullDetailSchema,
  ImageSchema,
  LocationSchema,
  MoneySchema,
  PaginationSchema,
  RateSchema,
  RateAdjustmentSchema,
  RateComponentSchema,
  RatePlanSchema,
  RatePlanRateSchema,
  RatePlanRestrictionsSchema,
  RatePlanRoomTypeSchema,
  RatesPerDateSchema,
  RoomTypeSchema,
  TaxOrFeeSchema,
  TimeRangeSchema,
  ValidationErrorSchema,
  ValidationResultSchema,
} from '../../components/schemas'
import { HotelsModel } from './model'

export const hotels = new Elysia()
  .model({
    Address: AddressSchema,
    AdjustmentConditionLengthOfStayRule: AdjustmentConditionLengthOfStayRuleSchema,
    Amenity: AmenitySchema,
    CancellationFee: CancellationFeeSchema,
    CancellationPolicy: CancellationPolicySchema,
    Conditions: ConditionsSchema,
    ExternalUrl: ExternalUrlSchema,
    GenericError: GenericErrorSchema,
    HotelAgreementStub: HotelAgreementStubSchema,
    HotelFullDetail: HotelFullDetailSchema,
    Image: ImageSchema,
    Location: LocationSchema,
    Money: MoneySchema,
    Pagination: PaginationSchema,
    Rate: RateSchema,
    RateAdjustment: RateAdjustmentSchema,
    RateComponent: RateComponentSchema,
    RatePlan: RatePlanSchema,
    RatePlanRate: RatePlanRateSchema,
    RatePlanRestrictions: RatePlanRestrictionsSchema,
    RatePlanRoomType: RatePlanRoomTypeSchema,
    RatesPerDate: RatesPerDateSchema,
    RoomType: RoomTypeSchema,
    TaxOrFee: TaxOrFeeSchema,
    TimeRange: TimeRangeSchema,
    ValidationError: ValidationErrorSchema,
    ValidationResult: ValidationResultSchema,
  })
  .get('/hotels', ({ query }) => { throw new Error('Not implemented') }, {
    query: HotelsModel.listHotelsQuery,
    response: {
      200: HotelsModel.listHotelsResponse200,
      400: 'ValidationError',
      401: 'GenericError',
      500: 'GenericError',
    },
    detail: {
      tags: ['Hotels'],
      summary: 'List all hotels',
      description:
        'Returns a list of all hotels worldwide that can be booked through Impala.\n\nYou can **filter** the results:\n\n* Adding `longitude`, `latitude` and a `radius` (in meters) query parameters will filter the results to hotels around this location.\n* Adding `start` and `end` dates (in ISO 8601 notation, e.g. `2021-12-31`) for the expected arrival and departure dates of your guests will limit the results to hotels that have at least one room bookable for this timeframe.\n* Adding `starRating`, `name` or `country` allows you to filter to hotels based on these values (e.g. `?starRating[gte]=4&name[like]=palace` for hotels with a rating of 4 or up with a name containing "palace")\n* Adding `hotelIds` allows you to limit the results to include only hotels with the ids listed. Its value should be a comma-separated list of hotel ids (e.g. `?hotelIds[]=hotelIdA,hotelIdB`)\n\n* Adding `contractable` allows you to filter to hotels that you can directly negotiate with through our [deals feature](https://docs.impala.travel/docs/booking-api/ZG9jOjcyNjgzMTA-contracting-with-hotels). (e.g `?contractable=true` or `?contractable=false`)\n\nYou can specify the **sorting order** in which hotels are returned:\n* This is done by using the `sortBy` query parameter.\n* Results can be sorted by `name` alphabetically, star `rating` and `distance_m` (in meters from the specified latitude/longitude location).\n* The parameter allows for a comma-separated list of arguments with optional `:asc` (ascending, the default if the modifier is omitted) and `:desc` (descending) modifiers.\n\nIf no hotels match your filter criteria, an empty array will be returned.',
      operationId: 'listHotels',
    },
  })
  .get('/hotels/:hotelId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HotelsModel.retrieveHotelParams,
    query: HotelsModel.retrieveHotelQuery,
    response: {
      200: 'HotelFullDetail',
      400: 'ValidationError',
      401: 'GenericError',
      403: 'GenericError',
      500: 'GenericError',
    },
    detail: {
      tags: ['Hotels'],
      summary: 'Retrieve a hotel',
      description:
        'Returns the full content, room types and rates for the specified hotel.\n\nWhen querying the hotels API you can query with or without dates. Where querying with dates requires providing valid values for the `start` and `end` parameters. Requests without these values will be considered a query without dates.\n\n**Querying without dates:**\n\nWhen you query without dates, the search result will include all properties that match your request. Including all content that is associated with those properties. However you will find that the `rates` attribute for each room will always be empty.\n\n**Querying with dates:**\n\nWhen you query with dates, the search result will include all properties that match your request, including all content that is associated with those properties. Rooms which do not have available prices for the provided dates will appear with an empty `rates` array.\n\nFor rooms where there are available prices the `rates` array will include both the public rates of the hotel, along with prices that come from deals in which you are participating. This would include private deals which you have negotiated with a hotel, along with Impala deals which you have been verified for.\n\nUsing the `rateId` of any of those rates, you can use the [Create a booking](https://docs.impala.travel/docs/booking-api/spec/openapi.seller.yaml/paths/~1bookings/post) endpoint to make a booking.',
      operationId: 'retrieveHotel',
    },
  })
  .get('/hotels/:hotelId/rate-plans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HotelsModel.listRatePlansForHotelParams,
    query: HotelsModel.listRatePlansForHotelQuery,
    response: {
      200: HotelsModel.listRatePlansForHotelResponse200,
      400: 'ValidationError',
      404: 'GenericError',
    },
    detail: {
      tags: ['Rate Calendar'],
      summary: 'List all rate plans (rate calendar) for a hotel (Beta endpoint)',
      description:
        "Returns a list of all rate plans available for you for a hotel.\n\nRate plans are products the hotel is offering. They typically consist of a combination of restrictiveness in case of cancellations or changes, the time they're bookable, minimum or maximum length of stay restrictions (e.g. week-long bookings), included components like breakfast or dinner and/or the conditions under which the room can be sold (e.g. private rates that can only be offered and sold to a closed user group behind login).\n\nExamples of rate plans:\n\n* Non-refundable room rate that includes breakfast\n* Room-only rate with free cancellation up to 14 days before arrival\n\nFor each such rate plan this endpoint returns the room types it's available for, alongside prices for each date and occupancy that can be sold – or the information that the room isn't available (closed) for a certain date.\n\nFor the vast majority of our customers, availability searches using the [List all hotels](https://docs.impala.travel/docs/booking-api/spec/openapi.seller.yaml/paths/~1hotels/get) endpoint are the best choice. It accepts the dates your guest is looking for and provides the rates to display.\n\nThis endpoint can help augment this for two additional use cases:\n\nThis endpoint allows you to query rate prices for all future dates in one go, making it a great choice to feed availability information and prices into your own system or displaying a rate calender to guide your guests to gain an overview of future availability and prices.",
      operationId: 'listRatePlansForHotel',
    },
  })
  .get('/hotels/:hotelId/rate-plans/:ratePlanId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HotelsModel.listRatePlanForHotelForRatePlanIdParams,
    query: HotelsModel.listRatePlanForHotelForRatePlanIdQuery,
    response: { 200: 'RatePlan', 400: 'ValidationError', 404: 'GenericError' },
    detail: {
      tags: ['Rate Calendar'],
      summary: 'List a rate plan (rate calendar) for a hotel (Beta endpoint).',
      description:
        "Returns a single rate plan available for you for a hotel.\n\nRate plans are products the hotel is offering. They typically consist of a combination of restrictiveness in case of cancellations or changes, the time they're bookable, minimum or maximum length of stay restrictions (e.g. week-long bookings), included components like breakfast or dinner and/or the conditions under which the room can be sold (e.g. private rates that can only be offered and sold to a closed user group behind login).\n\nExamples of rate plans:\n\n* Non-refundable room rate that includes breakfast\n* Room-only rate with free cancellation up to 14 days before arrival\n\nThis endpoint returns a singular available rate plan.",
      operationId: 'listRatePlanForHotelForRatePlanId',
    },
  })
