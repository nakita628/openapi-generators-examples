import { Elysia } from 'elysia'
import {
  AgeBandIdSchema,
  BandIdSchema,
  BasicErrorModelSchema,
  BookingEngineIdResponseSchema,
  BookingStatusItemSchema,
  BookingStatusItinerarySchema,
  SavingAmountSchema,
  SavingAmountFormatedSchema,
} from '../../components/schemas'
import { BookingModel } from './model'

export const booking = new Elysia()
  .model({
    AgeBandId: AgeBandIdSchema,
    BandId: BandIdSchema,
    BasicErrorModel: BasicErrorModelSchema,
    BookingEngineIdResponse: BookingEngineIdResponseSchema,
    BookingStatusItem: BookingStatusItemSchema,
    BookingStatusItinerary: BookingStatusItinerarySchema,
    SavingAmount: SavingAmountSchema,
    SavingAmountFormated: SavingAmountFormatedSchema,
  })
  .post('/booking/availability', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BookingModel.bookingAvailabilityHeaders,
    body: BookingModel.bookingAvailabilityBody,
    response: { 200: BookingModel.bookingAvailabilityResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/availability',
      description:
        'Get the tour-grade with the lowest price that is available for a product on each day of the specified month\n\nThis service:\n- returns \n- useful when displaying a calendar of available tours\n- For more information, see: [Availability services](#section/Key-concepts/Availability-services)\n- **Notes:** \n  - [/booking/availability/dates](#operation/bookingAvailabilityDates) provides all availability in one call and is more suitable for calendars, etc.\n\n  - Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n',
      operationId: 'bookingAvailability',
    },
  })
  .get('/booking/availability/dates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BookingModel.bookingAvailabilityDatesQuery,
    headers: BookingModel.bookingAvailabilityDatesHeaders,
    response: { 200: BookingModel.bookingAvailabilityDatesResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/availability/dates',
      description:
        "Get dates on which a product is available\n\nThis service:\n- retrieves all available dates for a product, excluding days it does not operate and blocked-out dates\n- returns a multi-dimensional array of year-month -&gt; days that have any availabile tour grade or traveler mix\n- useful to present the user with a list of dates for selection on which *this* product is available for booking\n- **Notes**: \n\n  - The user's desired traveler mix may not be eligible for booking; these details can be displayed when you retrieve its list of tour grades\n  - Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n",
      operationId: 'bookingAvailabilityDates',
    },
  })
  .post('/booking/availability/tourgrades', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BookingModel.bookingAvailabilityTourgradesHeaders,
    body: BookingModel.bookingAvailabilityTourgradesBody,
    response: { 200: BookingModel.bookingAvailabilityTourgradesResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/availability/tourgrades',
      description:
        'Get the tour grades of a product that are currently available\n\nThis service reports:\n- all tour grades for the specified product, on the specified day, that are available for the specified age bands\n- the pricing breakdown and the total depending on the travel date and traveler mix\n\n**Note**: Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n',
      operationId: 'bookingAvailabilityTourgrades',
    },
  })
  .post('/booking/availability/tourgrades/pricingmatrix', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BookingModel.bookingAvailabilityTourgradesPricingmatrixHeaders,
    body: BookingModel.bookingAvailabilityTourgradesPricingmatrixBody,
    response: { 200: BookingModel.bookingAvailabilityTourgradesPricingmatrixResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/availability/tourgrades/pricingmatrix',
      description:
        'Get a pricing matrix that includes availability and tour-grades for a product\n\nGiven a month, this service returns days with available tour grades only (i.e., days which have at least one tourgrade available), and the pricing matrix for that tour grade for that day.\n\n- **Note**: Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n',
      operationId: 'bookingAvailabilityTourgradesPricingmatrix',
    },
  })
  .post('/booking/book', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BookingModel.bookingBookHeaders,
    body: BookingModel.bookingBookBody,
    response: { 200: BookingModel.bookingBookResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/book',
      description:
        'Make a booking\n\nFor more information, see: \n\n  - [Cancellation policy](#section/Key-concepts/Cancellation-policy)\n  - [Booking concepts](#section/Key-concepts/Booking-concepts)\n  - [Booking process flow](#section/Common-workflows-and-data-validation/Booking-process-flow)\n  - [Making a booking](#section/Common-workflows-and-data-validation/Making-a-booking)\n  - [Supplier communications](#section/Key-concepts/Supplier-communications)\n',
      operationId: 'bookingBook',
    },
  })
  .post('/booking/calculateprice', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BookingModel.bookingCalculatepriceHeaders,
    body: BookingModel.bookingCalculatepriceBody,
    response: { 200: BookingModel.bookingCalculatepriceResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/calculateprice',
      description:
        'Confirm the price of a tour / activity prior to booking\n\nFor more information, see: [Calculating prices](#section/Common-workflows-and-data-validation/Calculating-prices)  \n\n- **Note**: Availability and pricing data is limited to a period of **six months** into the future from the present time\n',
      operationId: 'bookingCalculateprice',
    },
  })
  .get('/booking/hotels', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BookingModel.bookingHotelsQuery,
    headers: BookingModel.bookingHotelsHeaders,
    response: { 200: BookingModel.bookingHotelsResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/hotels',
      description:
        'Get hotel pick-ups\nLists the hotel pickups available for either a product or a destination\n',
      operationId: 'bookingHotels',
    },
  })
  .get('/booking/mybookings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BookingModel.bookingMybookingsQuery,
    headers: BookingModel.bookingMybookingsHeaders,
    response: { 200: BookingModel.bookingMybookingsResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/mybookings',
      description:
        "Get a user's bookings with travel dates in the future. \n\nThis service can also be used to check the status of a booking. \n\n**Provide either:** \n- A `voucherKey`, **or...** \n- An email address (`email`) and a booking reference (`itineraryOrItemId`) ([Booking Reference](#section/Key-concepts/Booking-references))\n",
      operationId: 'bookingMybookings',
    },
  })
  .get('/booking/pastbooking', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BookingModel.bookingPastbookingQuery,
    headers: BookingModel.bookingPastbookingHeaders,
    response: { 200: BookingModel.bookingPastbookingResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/pastbooking',
      description:
        'Get the details of a single specific past booking based on the `voucherKey` or `itemId` and email address sent in the request.\n\n**Note**: this service will only return past bookings that were made with the same API key that was used to make the booking\n\n**Sample query parameters**:\n- email=apitest@viator.com&amp;itemId=580669678\n\n**or**\n- voucherKey=1005851866:4af44c13ecf3f1a7d3f9ef2fc00c2257e08fa42ae20f877f3039ff9b52aba24e:580669678\n\n**email**\n- The email address passed must match the email address associated with the booking\n\n**Departure details**\n\n- Departure details such as the `departurePoint`, `departurePointAddress` and `departurePointDirections` is included in the response. \n- These fields may contain HTML escape characters such as &amp;amp; and special characters that are escaped by a backslash. Ensure that these fields are parsed after receiving the response as it will cause your JSON to be invalid.\n\nFor more information, see: [Reviewing bookings](#section/Common-workflows-and-data-validation/Reviewing-bookings)\n',
      operationId: 'bookingPastbooking',
    },
  })
  .post('/booking/pricingmatrix', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BookingModel.bookingPricingmatrixHeaders,
    body: BookingModel.bookingPricingmatrixBody,
    response: { 200: BookingModel.bookingPricingmatrixResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/pricingmatrix',
      description:
        'Get the pricing matrix for tour-grades, product age bands and pax mixes\n\nFor more information, see: [Get the tour-grade pricing matrix](#section/Common-workflows-and-data-validation/Get-the-tour-grade-pricing-matrix)\n',
      operationId: 'bookingPricingmatrix',
    },
  })
  .post('/booking/status', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BookingModel.bookingStatusHeaders,
    body: BookingModel.bookingStatusBody,
    response: { 200: BookingModel.bookingStatusResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/status',
      description:
        'Get the booking status for multiple items based on different criteria\n\nThis service: \n- is ideally be used in software for bulk updates of pending bookings\n- returns a maximum of 1000 bookings (narrow your search if you expect a greater number of results)\n- will return &lt;u&gt;both&lt;/u&gt; live &lt;u&gt;and&lt;/u&gt; test bookings\n- rate limited to &lt;u&gt;one request every 30 minutes&lt;/u&gt;\n- For more information, see: [Get the bookiing status for multiple items](#section/Common-workflows-and-data-validation/Get-the-booking-status-for-multiple-items)\n\n**Exceeding the rate limit**\n- You will receive the following error message if you exceed the rate limit allowed for this service. Set `test` to `true` to bypass this limit:\n```javascript\n{\n    "data": null\n    "vmid": 221002\n    "errorMessage": ["Access allowed every 30 minutes"]\n    "errorType": "EXCEPTION"\n    "dateStamp": "2013-03-26T10:28:51+0000"\n    "errorReference": 55315512721712161381352771\n    "errorMessageText": ["Access allowed every 30 minutes"]\n    "success": false\n    "totalCount": 1\n    "errorName": "PollingDeniedException"  \n}\n```\n',
      operationId: 'bookingStatus',
    },
  })
  .post('/booking/status/items', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BookingModel.bookingStatusItemsHeaders,
    body: BookingModel.bookingStatusItemsBody,
    response: { 200: BookingModel.bookingStatusItemsResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/status/items',
      description:
        'Get brief booking statuses\n\nThis service is similar to [/booking/status](#operation/bookingStatus) in that it:\n- retrieves the booking status for multiple items based on different criteria\n- has the same request parameters as [/booking/status](#operation/bookingStatus)\n\nHowever, it differs in that it returns a multi-item array of booking items with less detail than what would be received from [/booking/status](#operation/bookingStatus).\n',
      operationId: 'bookingStatusItems',
    },
  })
  .get('/booking/voucher', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BookingModel.bookingVoucherQuery,
    headers: BookingModel.bookingVoucherHeaders,
    response: { 200: BookingModel.bookingVoucherResponse200 },
    detail: {
      tags: ['Booking services'],
      summary: '/booking/voucher',
      description:
        'Get voucher details\n- Use this service to retrieve the voucher details of a booked item.\n- The data returned is HTML-formatted and can be wrapped in a header and/or footer.\n\n**Sample query parameters**\n- leadLastName=Simpson test&amp;itemId=580669678\n\n**or** \n- voucherKey=1005851866:4af44c13ecf3f1a7d3f9ef2fc00c2257e08fa42ae20f877f3039ff9b52aba24e:580669678&amp;fullHTML=true&amp;mobileVoucher=true\n',
      operationId: 'bookingVoucher',
    },
  })
