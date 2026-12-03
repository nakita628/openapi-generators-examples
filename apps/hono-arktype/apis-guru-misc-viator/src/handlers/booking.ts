import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AgeBandIdSchema, BandIdSchema } from '../components'

export const bookingHandler = new Hono()
  .post(
    '/booking/availability',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      type({
        'ageBands?': type(
          type({
            'bandId?': AgeBandIdSchema,
            'count?': type('number.integer').describe('**number of people** in *this* age band'),
          }),
        )
          .array()
          .describe(
            '**array of objects** specifying the age bands by which to to filter search results',
          ),
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display tour grade pricing information',
        ),
        'month?': type('string').describe(
          '**month component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
        ),
        'productCode?': type('string').describe(
          '**unique alphanumeric identifier** of the product for which you wish to retrieve tour grade availability information',
        ),
        'year?': type('string').describe(
          '**year component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/availability/dates',
    sValidator('query', type({ 'productCode?': 'string' })),
    sValidator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/availability/tourgrades',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      type({
        'ageBands?': type(
          type({
            'bandId?': BandIdSchema,
            'count?': type('number.integer').describe(
              '**numeric count** of number of travelers in *this* age band',
            ),
          }),
        )
          .array()
          .describe('**array** of ageBand objects'),
        'bookingDate?': type('string').describe(
          '**date** to enquire about available tour grades for *this* product (must be in the future)',
        ),
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display pricing information',
        ),
        'productCode?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/availability/tourgrades/pricingmatrix',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      type({
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display pricing details',
        ),
        'month?': type('string').describe(
          '**month of year** (as text) by which to filter results (must be in the future)',
        ),
        'productCode?': type('string').describe(
          '**alphanumeric identifier** of product about which to retrieve tour grade and pricing information',
        ),
        'year?': type('string').describe(
          '**year** (as text) by which to filter results (must be in the future)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/book',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      type({
        'booker?': type({
          'cellPhone?': type('string').describe(
            '**telephone number** of the lead traveler\n\n**Note**:\n\n  * Must be included to enable CLC communications\n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
          ),
          'cellPhoneCountryCode?': type('string').describe(
            '**country code** for the telephone number of the lead traveler\n\n**Note**: \n\n  * Must be included to enable CLC communications. \n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
          ),
          'email?': type('string').describe('**email address** of the primary contact'),
          firstname: type('string').describe('**first name** of the primary contact\n'),
          'homePhone?': type('string').describe('**phone number** (home) of the primary contact'),
          surname: type('string').describe('**surname** of the primary contact'),
          'title?': type('string').describe('**title** of the primary contact'),
        }).describe(
          "**object** containing details about the primary contact (**note**: this contact needn't be a traveller)",
        ),
        'currencyCode?': type('string').describe(
          '**currency code** for the currency the booking will be submitted in (you will be billed in this currency)',
        ),
        'demo?': type('boolean').describe(
          '**specifier**: `true` if this is a *demo* booking only (demos do not send any notifications, are automatically confirmed and OnRequest products become freesale products. Default value is true. Production must have `demo` set to `false`.',
        ),
        'items?': type(
          type({
            'bookingQuestionAnswers?': type(
              type({
                'answer?': type('string').describe(
                  '**answer** to the question for the `questionId` listed (recommended length for the answer is 500 characters)\n\n**Note**: To specify answers for each traveler, separate the values with a comma as in the per_person_booking_questions request example\n',
                ),
                'questionId?': type('number.integer').describe(
                  '**numeric identifier** for the question (**note**: `questionId` can be retrieved from the [/product](#operation/product) service)',
                ),
              }),
            )
              .array()
              .describe(
                '**array** of objects containing booking questions and the answers provided for them for *this* product\n- If a booking question is available in the `bookingQuestions` array in the response from [/product](#operation/product) for *this* product, the matching `bookingQuestionAnswers` must be passed to *this* service. \n- If a product does not have any booking questions, you can omit the `bookingQuestionAnswers` array in your request. \n- Any invalid or unrequired booking-question answers that are passed to *this* service will be ignored (and, no exceptions will be raised) \n- You will need to include this array if [/product](#operation/product) returns any questions in the `bookingQuestions` array.\n',
              ),
            'hotelId?': type('string').describe(
              '**specifer** of the hotel\nIf [/product](#operation/product) returns `hotelPickup`: `true` and a list of hotels is available for *this* product in [/booking/hotels](#operation/bookingHotels), a `hotelId` must be captured (as per the hotel service id field); or, use an alternative `hotelId`, such as:\n \n - `"notBooked"`: the customer has not yet booked their hotel\n - `"notListed"`: the customer\'s hotel is not listed\n\n If the customer chooses one of these options, the product supplier may need to correspond with the user to find out their pick-up location. The best way to do this is by enabling [Closed-Loop-Communication (CLC)](#section/Merchant-APIs/Supplier-communications).\n',
            ),
            'languageOptionCode?': type('string').describe(
              '**specifier** of language service provided for this product that has been chosen for this booking (usually in the format langcode/Service eg en/SERVICE_GUIDE. If the product details service [/product](#operation/product) for the product returns a langService, this must be provided.)',
            ),
            'partnerItemDetail?': type({
              'distributorItemRef?': type('string').describe(
                "**unique alphanumeric code** for the order ('itinerary') (merchant API partners must pass a `distributorItemRef` into the `partnerItemDetails` object for each item in *this* object\n- this code can be any alphanumeric string and is defined by the distributor\n",
              ),
            }).describe('**object** containing partner details at a per-item level'),
            'pickupPoint?': type('string').describe(
              "**details** about the hotel pick-up point (must be provided if the `hotelId` selected by the user is `'notListed'` or if no hotels are returned for *this* product in [/booking/hotels](#operation/bookingHotels) where `hotelPickup` is `true`.",
            ),
            'productCode?': type('string').describe(
              '**unique alphanumeric identifier** of the product to be booked',
            ),
            'specialRequirements?': type('string').describe(
              '**text field** to capture any additional requirements for the booking, such as dietary requirements or if a wheelchair is required',
            ),
            'tourGradeCode?': type('string').describe(
              "**specifier** of the tour grade to be booked (if tour grades are supplied in [/product](#operation/product), you must allow the customer to select a tour grade code. If no tour grades are available for *this* product, set this to `'DEFAULT'`.)",
            ),
            'travelDate?': type('string').describe(
              '**date** of travel for the item in format yyyy-mm-dd',
            ),
            'travellers?': type(
              type({
                'bandId?': BandIdSchema,
                'firstname?': type('string').describe('**first name** of *this* traveller'),
                'leadTraveller?': type('boolean').describe(
                  '**indicator**: `true` if this traveler is the lead traveler',
                ),
                'surname?': type('string').describe('**surname** of *this* traveler'),
                'title?': type('string').describe(
                  "**title** of the traveler (e.g `'Mr'`, `'Mrs'`, `'Ms'`, `'Miss'`, `'Mstr'`, `'Dr'`)",
                ),
              }),
            )
              .array()
              .describe(
                '**array** of traveler names, details and whether they are the lead traveller',
              ),
          }),
        )
          .array()
          .describe('**array** of items to be booked'),
        'partnerDetail?': type({
          'distributorRef?': type('string').describe(
            "**unique alphanumeric reference code** for the distributor\n- Merchant API partners must pass a `distributorRef` at the order (A.K.A. 'itinerary') level in the `partnerDetail` object. The `distributorRef` passed must be alphanumeric and unique to bookings made by the merchant.\n- Passing an existing `distributorRef`: If an existing `distributorRef` is passed, the booking with the matching `distributorRef` will be returned in the response and a new booking will not be made. The fields in the response are identical to the response for a new booking.\n",
          ),
        }).describe(
          'Applicable only for extra partner detail for either partner or merchant partner for sending partner specific information\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/calculateprice',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      type({
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display pricing details',
        ),
        'items?': type(
          type({
            'productCode?': type('string').describe(
              '**unique alphanumeric identifier** of the product the total price for which you which to calculate',
            ),
            'tourGradeCode?': type('string').describe(
              '**alphanumeric identifier** for the tour grade for which to calculate the total price',
            ),
            'travelDate?': type('string').describe(
              '**date** for which to calculate the total price (must be in the future)',
            ),
            'travellers?': type(type({ 'bandId?': BandIdSchema }))
              .array()
              .describe(
                '**array of objects** detailing the age bands for which to calculate the total price',
              ),
          }),
        )
          .array()
          .describe('**array** of travel detail objects'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/hotels',
    sValidator(
      'query',
      type({
        'productCode?': 'string',
        'destId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/mybookings',
    sValidator(
      'query',
      type({ 'voucherKey?': 'string', 'email?': 'string', 'itineraryOrItemId?': 'string' }),
    ),
    sValidator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/pastbooking',
    sValidator('query', type({ 'voucherKey?': 'string', 'email?': 'string', 'itemId?': 'string' })),
    sValidator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/pricingmatrix',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      type({
        'bookingDate?': type('string').describe(
          '**date** for which to retrieve pricing data  (must be in the future) (**note**: this is an optional parameter for normal products; if the date is *not* provided then the nearest available date is determined)',
        ),
        'currencyCode?': type('string').describe(
          '**currency code** of the currency in which to display pricing information',
        ),
        'productCode?': type('string').describe(
          '**unique alphanumeric identifier** of the product for which to retrieve the pricing matrix',
        ),
        'tourGradeCode?': type('string').describe(
          '**alphanumeric identifier** of the product tour grade for which to retrieve the pricing matrix',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/status',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      type({
        'bookingDateFrom?': type('string').describe(
          '**earliest date** for *this* booking (must be in the future)',
        ),
        'bookingDateTo?': type('string').describe(
          '**latest date** for *this* booking (must be in the future)',
        ),
        'distributorItemRefs?': type('string[]').describe(
          "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
        ),
        'distributorRefs?': type('string[]').describe(
          '**array** of partner-defined distributor reference identifiers',
        ),
        'itemIds?': type(type('number.integer').describe('**numeric item identifier**'))
          .array()
          .describe('**array** of item identifiers to check'),
        'leadFirstName?': type('string').describe('**first name** of the lead traveler'),
        'leadSurname?': type('string').describe('**surname** of the lead traveler'),
        'test?': type('boolean').describe(
          '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only (recommended for testing)\n- `false`: (default)\n',
        ),
      }).describe('**note**: all items are optional, but at least one needs to be included'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/status/items',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      type({
        'bookingDateFrom?': type('string').describe(
          '**earliest date** for when the booking(s) in question were made (must be in the future)',
        ),
        'bookingDateTo?': type('string').describe(
          '**latest date** for when the booking(s) in question were made (must be in the future)',
        ),
        'distributorItemRefs?': type('string[]').describe(
          "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
        ),
        'distributorRefs?': type('string[]').describe(
          '**array** of partner-defined distributor reference identifiers',
        ),
        'itemIds?': type(type('number.integer').describe('**numeric item identifier**'))
          .array()
          .describe(
            '**array** of booking-reference numbers to check\n\n `itemId` (booking-reference provided by Viator). For more information, see [Booking references](#section/Key-concepts/Booking-references)\n',
          ),
        'leadFirstName?': type('string').describe('**first name** of the lead traveler'),
        'leadSurname?': type('string').describe('**surname** of the lead traveler'),
        'test?': type('boolean').describe(
          '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only\n- `false`: (default) make a *real* booking, not a test\n',
        ),
      }).describe('**note**: all items are optional, but at least one needs to be included'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/voucher',
    sValidator(
      'query',
      type({
        'leadLastName?': 'string',
        'itemId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'embeddedResources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'voucherKey?': 'string',
        'fullHTML?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mobileVoucher?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
