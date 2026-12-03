import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AgeBandIdSchema,
  BandIdSchema,
  BasicErrorModelSchema,
  BookingEngineIdResponseSchema,
  BookingStatusItemSchema,
  BookingStatusItinerarySchema,
  SavingAmountSchema,
  SavingAmountFormatedSchema,
} from '../components'

export const bookingHandler = new Hono()
  .post(
    '/booking/availability',
    describeRoute({
      description:
        'Get the tour-grade with the lowest price that is available for a product on each day of the specified month\n\nThis service:\n- returns \n- useful when displaying a calendar of available tours\n- For more information, see: [Availability services](#section/Key-concepts/Availability-services)\n- **Notes:** \n  - [/booking/availability/dates](#operation/bookingAvailabilityDates) provides all availability in one call and is more suitable for calendars, etc.\n\n  - Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n',
      operationId: 'bookingAvailability',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/booking-availability-example' } },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type({
                      'availability?': type(
                        type({
                          'available?': type('boolean').describe(
                            '**indicator** - `true` if *this* tour grade is available to book',
                          ),
                          'bookingDate?': type('string').describe(
                            '**date** on which *this* tour grade is available to be booked',
                          ),
                          'currencyCode?': type('string').describe(
                            '**currency code** of the currency in which product pricing is displayed',
                          ),
                          'gradeCode?': type('string').describe(
                            '**alphanumeric identifier** for *this* tour grade',
                          ),
                          'merchantNetPrice?': type('number').describe(
                            '**numeric merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'merchantNetPriceFormatted?': type('string').describe(
                            '**currency-formatted merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'retailPrice?': type('number').describe(
                            '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'retailPriceFormatted?': type('string').describe(
                            '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'sortOrder?': type('number.integer').describe(
                            '**sort order** of this tour grade availability object',
                          ),
                          'unavailableReason?': type('string').describe(
                            '**natural-language explanation** as to why *this* tour grade is not available to be booked',
                          ),
                        }),
                      )
                        .array()
                        .describe('**array** of tour grade availability objects'),
                      'firstAvailableDate?': type('string').describe(
                        '**first available date** (in plain text format) for the tour grade',
                      ),
                      'lastAvailableDate?': type('string').describe(
                        '**last available date** for the tour grade',
                      ),
                      'productCode?': type('string').describe(
                        '**unique alphanumeric identifer** of the product that was specified in the request',
                      ),
                    }).describe(
                      '**object** detailing available tourgrades for the specified age bands and date range for this product',
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/availability',
      tags: ['Booking services'],
    }),
    validator('header', type({ 'accept-language': 'string' })),
    validator(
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
    describeRoute({
      description:
        "Get dates on which a product is available\n\nThis service:\n- retrieves all available dates for a product, excluding days it does not operate and blocked-out dates\n- returns a multi-dimensional array of year-month -&gt; days that have any availabile tour grade or traveler mix\n- useful to present the user with a list of dates for selection on which *this* product is available for booking\n- **Notes**: \n\n  - The user's desired traveler mix may not be eligible for booking; these details can be displayed when you retrieve its list of tour grades\n  - Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n",
      operationId: 'bookingAvailabilityDates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '1': { $ref: '#/components/examples/booking-availability-dates-example' },
              },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type({ '[string]': 'string[]' }).describe(
                      "**dictionary** of month identifiers (e.g., `'2018-12'`) to an array of days-of-the-month (text) specifying which days of the specified month *this* product is available to be booked\"\n- **Note**: see response sample for object structure\n",
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/availability/dates',
      tags: ['Booking services'],
    }),
    validator('query', type({ 'productCode?': 'string' })),
    validator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/availability/tourgrades',
    describeRoute({
      description:
        'Get the tour grades of a product that are currently available\n\nThis service reports:\n- all tour grades for the specified product, on the specified day, that are available for the specified age bands\n- the pricing breakdown and the total depending on the travel date and traveler mix\n\n**Note**: Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n',
      operationId: 'bookingAvailabilityTourgrades',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '1': { $ref: '#/components/examples/booking-availability-tourgrades-example' },
              },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type(
                      type({
                        'ageBands?': type('unknown[]').describe(
                          '**array** of age band objects describing the age bands and respective passenger counts allowed to book *this* tour grade; `null` if `ageBandsRequired` is filled and `available` is `false`',
                        ),
                        'ageBandsRequired?': type(
                          type(
                            type({
                              'bandId?': BandIdSchema,
                              'maximumCountRequired?': type('number.integer').describe(
                                '**maximum number** of passengers from *this* age band allowable for *this* tour grade',
                              ),
                              'minimumCountRequired?': type('number.integer').describe(
                                '**minimum number** of passengers from *this* age band required for *this* tour grade',
                              ),
                            }),
                          ).array(),
                        )
                          .array()
                          .describe(
                            '**array of arrays** of age band objects describing the traveler mixes eligible to book *this* tour grade; `null` if `ageBands` is filled and `available` is `true`\n- **note**: multiple objects; structure will depend on available tour grades – see response sample for an example, but the exact result you receive will differ\n',
                          ),
                        'available?': type('boolean').describe(
                          '**indicator** - `true` if this tour grade is available to be booked according to the traveler mix specified',
                        ),
                        'bookingDate?': type('string').describe(
                          '**date** on which *this* tour grade operates',
                        ),
                        'currencyCode?': type('string').describe(
                          "**currency code for the specified currency** (will be `'ERROR'` if `available` is `false`)",
                        ),
                        'defaultLanguageCode?': type('string').describe(
                          '**language code for standard langauge** for *this* product',
                        ),
                        'gradeCode?': type('string').describe(
                          '**alphanumeric identifier** of *this* tour grade',
                        ),
                        'gradeDepartureTime?': type('string').describe(
                          '**time** of *this* product',
                        ),
                        'gradeDescription?': type('string').describe(
                          '**natural-language description** of the tour grade',
                        ),
                        'gradeTitle?': type('string').describe(
                          '**natural-language title** of the tour grade',
                        ),
                        'langServices?': type({}).describe(
                          '**object** detailing language services available for *this* product** (will be `null` if `available` is `false`)',
                        ),
                        'merchantNetPrice?': type('number').describe(
                          '**numeric merchant net rate** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                        ),
                        'merchantNetPriceFormatted?': type('string').describe(
                          '**currency-formatted merchant net rate** for *this* tour grade\n**Note**: will be empty if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                        ),
                        'retailPrice?': type('number').describe(
                          '**numeric suggested retail price** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                        ),
                        'retailPriceFormatted?': type('string').describe(
                          "**currency-formatted suggested retail price** for *this* tour grade\n**Note**: (will be '' if `available` is `false`)\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
                        ),
                        'sortOrder?': type('number.integer').describe(
                          '**sort order** for *this* tour grade availability object',
                        ),
                        'unavailableReason?': type('string').describe(
                          '**enum specifier of reason for product unavailability** (will be `null` if `available` is `true`)',
                        ),
                      }),
                    ).array(),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/availability/tourgrades',
      tags: ['Booking services'],
    }),
    validator('header', type({ 'accept-language': 'string' })),
    validator(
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
    describeRoute({
      description:
        'Get a pricing matrix that includes availability and tour-grades for a product\n\nGiven a month, this service returns days with available tour grades only (i.e., days which have at least one tourgrade available), and the pricing matrix for that tour grade for that day.\n\n- **Note**: Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n',
      operationId: 'bookingAvailabilityTourgradesPricingmatrix',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '1': {
                  $ref: '#/components/examples/booking-availablility-tourgrades-pricingmatrix-example',
                },
              },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type({
                      'bookingMonth?': type('string').describe(
                        '**month of year** (as text) by which to filter results',
                      ),
                      'dates?': type(
                        type({
                          'bookingDate?': type('string').describe(
                            '**date** on which *this* product operates',
                          ),
                          'callForLastMinAvailability?':
                            type('boolean').describe('ignore (Viator only)'),
                          'sortOrder?': type('number.integer').describe(
                            '**sort order** for *this* tour grade pricing object',
                          ),
                          'tourGrades?': type(
                            type({
                              'gradeCode?': type('string').describe(
                                '**alphanumeric identifier** of the tour grade',
                              ),
                              'gradeTitle?': type('string').describe('**title of tour grade**'),
                              'pricingMatrix?': type(
                                type({
                                  'ageBandPrices?': type(
                                    type({
                                      'bandId?': BandIdSchema,
                                      'maximumCountRequired?': type('number.integer').describe(
                                        '**maximum number** of participants allowed for *this* tour grade',
                                      ),
                                      'minimumCountRequired?': type('number.integer').describe(
                                        '**minimum number** of participants required for *this* tour grade',
                                      ),
                                      'prices?': type(
                                        type({
                                          'currencyCode?': type('string').describe(
                                            '**currency code** of the currency in which pricing details are displayed',
                                          ),
                                          'merchantNetPrice?': type('number').describe(
                                            '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                          ),
                                          'merchantNetPriceFormatted?': type('string').describe(
                                            '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                          ),
                                          'minNoOfTravellersRequiredForPrice?': 'number.integer',
                                          'price?': type('number').describe(
                                            '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                          ),
                                          'priceFormatted?': type('string').describe(
                                            '**currency-formatted suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                          ),
                                          'sortOrder?': type('number.integer').describe(
                                            '**sort order** *this* pricing detail object',
                                          ),
                                        }),
                                      )
                                        .array()
                                        .describe('**array** of pricing detail objects'),
                                      'sortOrder?': type('number.integer').describe(
                                        '**sort order** for *this* tour grade',
                                      ),
                                    }),
                                  )
                                    .array()
                                    .describe('**array** of pricing objects by age band'),
                                  'bookingDate?': type('string').describe(
                                    '**date** on which *this* product operates',
                                  ),
                                  'pricingUnit?': type('string').describe(
                                    '**natural-language description** of the pricing mode\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
                                  ),
                                  'sortOrder?': type('number.integer').describe(
                                    '**sort order** for *this* pricing object',
                                  ),
                                }),
                              )
                                .array()
                                .describe('**array of pricing objects** for *this* tour grade'),
                              'sortOrder?': type('number.integer').describe(
                                '**sort order** for *this* tour grade pricing object',
                              ),
                            }),
                          )
                            .array()
                            .describe('**array** of tour grade pricing information objects'),
                        }),
                      )
                        .array()
                        .describe(
                          '**array of tour grade pricing objects** each detailing availability on a single day',
                        ),
                      'pricingUnit?': type('string').describe(
                        '**natural-language label** for the pricing terms of this tour grade\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
                      ),
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/availability/tourgrades/pricingmatrix',
      tags: ['Booking services'],
    }),
    validator('header', type({ 'accept-language': 'string' })),
    validator(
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
    describeRoute({
      description:
        'Make a booking\n\nFor more information, see: \n\n  - [Cancellation policy](#section/Key-concepts/Cancellation-policy)\n  - [Booking concepts](#section/Key-concepts/Booking-concepts)\n  - [Booking process flow](#section/Common-workflows-and-data-validation/Booking-process-flow)\n  - [Making a booking](#section/Common-workflows-and-data-validation/Making-a-booking)\n  - [Supplier communications](#section/Key-concepts/Supplier-communications)\n',
      operationId: 'bookingBook',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/booking-book-example' } },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type({
                      'bookerEmail?': type('string').describe(
                        '**email address** of the entity that made *this* booking',
                      ),
                      'bookingDate?': type('string').describe('**date** of *this* booking'),
                      'bookingStatus?': BookingStatusItinerarySchema,
                      'currencyCode?': type('string').describe(
                        '**currency code** of the currency in which *this* booking was made',
                      ),
                      'distributorRef?': type('string').describe('ignore (Viator only)'),
                      'exchangeRate?': type('number.integer').describe('ignore (Viator only)'),
                      'hasVoucher?': type('boolean').describe('ignore (Viator only)'),
                      'itemSummaries?': type(
                        type({
                          'applePassSupported?': type('boolean').describe(''),
                          'barcodeOption?': type('string').describe(
                            'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                          ),
                          'barcodeType?': type('string').describe(
                            '**alphanumeric code** specifying the type of barcode',
                          ),
                          'bookingEngineId?': BookingEngineIdResponseSchema,
                          'bookingStatus?': BookingStatusItemSchema,
                          'currencyCode?': type('string').describe(
                            '**currency code** for the currency in which pricing is displayed for *this* item',
                          ),
                          'departsFrom?': type('string').describe(
                            "**natural-language description** of *this* item's departure location",
                          ),
                          'departurePoint?': type('string').describe(
                            "**natural-language description** of *this* item's departure point",
                          ),
                          'departurePointAddress?': type('string').describe(
                            "**HTML-formatted address** of *this* item's departure point",
                          ),
                          'departurePointDirections?': type('string').describe(
                            "**natural-language description** of directions regarding *this* item's departure point",
                          ),
                          'destId?': type('number.integer').describe(
                            '**unique numeric identifer** of the destination of *this* item',
                          ),
                          'distributorItemRef?': type('string').describe('ignore (Viator only)'),
                          'hoursConfirmed?': type('string').describe(
                            'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                          ),
                          'itemId?': type('number.integer').describe(
                            '**numeric identifer** of *this* item',
                          ),
                          'itineraryId?': type('number.integer').describe('Ignore (Viator only)'),
                          'languageServicesCode?': type('string').describe(
                            '**code** for the language that this product operates in',
                          ),
                          'lastRetailPrice?': type('number').describe(
                            '**numeric merchant net rate** of *this* item',
                          ),
                          'lastRetailPriceFormatted?': type('string').describe(
                            '**currency-formatted merchant net rate** of *this* item',
                          ),
                          'leadTravellerFirstname?': type('string').describe(
                            '**first name** of the lead traveler',
                          ),
                          'leadTravellerSurname?': type('string').describe(
                            '**surname** of the lead traveler',
                          ),
                          'leadTravellerTitle?': type('string').describe(
                            "**title** of the lead traveler's name",
                          ),
                          'merchantCancellable?': type('boolean').describe(
                            'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                          ),
                          'merchantNetPrice?': type('number').describe(
                            '**numeric merchant net rate** for *this* item"\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'merchantNetPriceFormatted?': type('string').describe(
                            '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'merchantTermsAndConditions?': type({
                            'amountRefundable?': type('string').describe(
                              '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                            ),
                            'cancellationFromTourDate?': type(
                              type({
                                'dayRangeMax?': type('number.integer').describe(
                                  '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                ),
                                'dayRangeMin?': type('number.integer').describe(
                                  '**number** of days prior to the tour start date that *this* policy window ends',
                                ),
                                'percentageRefundable?': type('number.integer').describe(
                                  '**percentage** of total price refundable if cancelled within *this* time window',
                                ),
                                'policyEndTimestamp?': type('number.integer').describe(
                                  '**Unix timestamp** giving the exact time the policy ends',
                                ),
                                'policyStartTimestamp?': type('number.integer').describe(
                                  '**Unix timestamp** giving the exact time the policy commences',
                                ),
                              }),
                            )
                              .array()
                              .describe('**array** of cancellation policy objects'),
                            'termsAndConditions?': type('string').describe(
                              '**natural-language description** of the terms and conditions for *this* product',
                            ),
                          }),
                          'obfsId?': type('number.integer').describe('ignore (Viator only)'),
                          'passbooks?': type('string').describe('ignore (Viator only)'),
                          'pickupHotelId?': type('string').describe(
                            '**identifer** for the pick-up hotel',
                          ),
                          'pickupHotelName?': type('string').describe(
                            '**natural-language name** of the pick-up hotel',
                          ),
                          'price?': type('number').describe(
                            '**numeric merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'priceFormatted?': type('string').describe(
                            '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'priceUSD?': type('number').describe(
                            '**numeric merchant total price** in USD',
                          ),
                          'productCode?': type('string').describe(
                            '**unique alphanumeric identifier** of *this* product',
                          ),
                          'productPulledDown?': type('boolean').describe('ignore (Viator only)'),
                          'productTitle?': type('string').describe(
                            '**natural-language title** of *this* product',
                          ),
                          'productWidgetList?': type('string').describe('ignore (Viator only)'),
                          'rulesApplied?': type('string').describe('ignore (Viator only)'),
                          'savingAmount?': SavingAmountSchema,
                          'savingAmountFormated?': SavingAmountFormatedSchema,
                          'sortOrder?': type('number.integer').describe(
                            '**sort order** of *this* item summary',
                          ),
                          'startingTime?': type('string').describe(
                            '**starting time** of this product',
                          ),
                          'supplierName?': type('string').describe(
                            "**natural-language name** of *this* product's supplier",
                          ),
                          'supplierPhoneNumber?': type('string').describe(
                            "**telephone number** of *this* product's supplier",
                          ),
                          'termsAndConditions?': type({}).describe('ignore (Viator only)'),
                          'tourGradeCode?': type('string').describe(
                            '**identifer** of *this* tour grade',
                          ),
                          'tourGradeDescription?': type('string').describe(
                            '**natural-language description** of *this* tour grade',
                          ),
                          'travelDate?': type('string').describe('**date** of travel'),
                          'travellerAgeBands?': type(
                            type({
                              'ageBandId?': AgeBandIdSchema,
                              'count?': type('number.integer').describe(
                                '**numeric** number of travelers in *this* age band',
                              ),
                              'description?': type('string').describe(
                                '**natural-language description** (singular) of *this* age band',
                              ),
                              'pluralDescription?': type('string').describe(
                                '**natural-language description** (plural) of *this* age band',
                              ),
                              'sortOrder?': type('number.integer').describe(
                                '**sort order** for *this* age band',
                              ),
                            }),
                          )
                            .array()
                            .describe('**array** of objects detailing the traveler age bands'),
                          'voucherKey?': type('string').describe(
                            'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                          ),
                          'voucherOption?': type('string').describe('ignore (Viator only)'),
                          'voucherRequirements?': type('string').describe(
                            '**natural-language description** of the requirements pertaining to this voucher',
                          ),
                          'voucherURL?': type('string').describe(
                            '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                          ),
                          'vouchers?': type('string').describe('ignore (Viator only)'),
                        }),
                      )
                        .array()
                        .describe('**array** of item summaries'),
                      'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
                      'omniPreRuleList?': type('string').describe('ignore (Viator only)'),
                      'paypalRedirectURL?': type('string').describe('ignore (Viator only)'),
                      'rulesApplied?': type('string').describe('ignore (Viator only)'),
                      'securityToken?': type('string').describe('ignore (Viator only)'),
                      'sortOrder?': type('number.integer').describe(
                        '**sort order** for *this* object',
                      ),
                      'totalPrice?': type('number').describe(
                        '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      ),
                      'totalPriceFormatted?': type('string').describe(
                        '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      ),
                      'totalPriceUSD?': type('number').describe(
                        '**numeric merchant total price** of *this* booking in USD',
                      ),
                      'userId?': type('string').describe('ignore (Viator only)'),
                      'voucherKey?': type('string').describe(
                        'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                      ),
                      'voucherURL?': type('string').describe(
                        '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                      ),
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/book',
      tags: ['Booking services'],
    }),
    validator('header', type({ 'accept-language': 'string' })),
    validator(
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
    describeRoute({
      description:
        'Confirm the price of a tour / activity prior to booking\n\nFor more information, see: [Calculating prices](#section/Common-workflows-and-data-validation/Calculating-prices)  \n\n- **Note**: Availability and pricing data is limited to a period of **six months** into the future from the present time\n',
      operationId: 'bookingCalculateprice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/booking-calculateprice-example' } },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type({
                      'currencyCode?': type('string').describe(
                        '**specifier of the currency** in which pricing details are displayed',
                      ),
                      'hasPromoCode?': type('boolean').describe('ignore (Viator only)'),
                      'itinerary?': type({
                        'bookerEmail?': type('string').describe('ignore (Viator only)'),
                        'bookingDate?': type('string').describe('**date** of *this* booking'),
                        'bookingStatus?': BookingStatusItinerarySchema,
                        'currencyCode?': type('string').describe(
                          '**specifier** of the currency in which pricing details are displayed',
                        ),
                        'distributorRef?': type('string').describe('ignore (Viator only)'),
                        'exchangeRate?': type('number.integer').describe('ignore (Viator only)'),
                        'hasVoucher?': type('boolean').describe('ignore (Viator only)'),
                        'itemSummaries?': type(
                          type({
                            'applePassSupported?': type('boolean').describe('ignore (Viator only)'),
                            'barcodeOption?': type('string').describe(
                              'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                            ),
                            'barcodeType?': type('string').describe(
                              '**alphanumeric specifier** of the barcode type',
                            ),
                            'bookingEngineId?': BookingEngineIdResponseSchema,
                            'bookingStatus?': BookingStatusItemSchema,
                            'currencyCode?': type('string').describe(
                              '**currency code** for the currency in which pricing details are displayed',
                            ),
                            'departsFrom?': type('string').describe(
                              "**natural-language description** of *this* item's general departure location",
                            ),
                            'departurePoint?': type('string').describe(
                              "**HTML-formatted description** of *this* product's departure location(s)",
                            ),
                            'departurePointAddress?': type('string').describe(
                              "**HTML-formatted description** of *this* product's departure address",
                            ),
                            'departurePointDirections?': type('string').describe(
                              "**HTML-formatted descriptive notes** about *this* product's departure location",
                            ),
                            'destId?': type('number.integer').describe(
                              '**unique numeric id** of the destination associated with *this* product',
                            ),
                            'distributorItemRef?': type('string').describe('ignore (Viator only)'),
                            'hoursConfirmed?': type('number.integer').describe(
                              'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                            ),
                            'itemId?': type('number.integer').describe('ignore (Viator only)'),
                            'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
                            'languageServicesLanguageCode?':
                              type('string').describe('ignore (Viator only)'),
                            'lastRetailPrice?': type('number').describe('ignore (Viator only)'),
                            'lastRetailPriceFormatted?': type('string').describe(
                              '**currency-formatted most recent retail price** for *this* item',
                            ),
                            'leadTravellerFirstname?':
                              type('string').describe('ignore (Viator only)'),
                            'leadTravellerSurname?':
                              type('string').describe('ignore (Viator only)'),
                            'leadTravellerTitle?': type('string').describe(
                              "**title** of the lead traveler's name",
                            ),
                            'merchantCancellable?': type('boolean').describe(
                              'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                            ),
                            'merchantNetPrice?': type('number').describe(
                              '**numeric merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                            'merchantNetPriceFormatted?': type('string').describe(
                              '**currency-formatted merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                            'obfsId?': type('number.integer').describe('ignore (Viator only)'),
                            'passbooks?': type('string').describe('ignore (Viator only)'),
                            'pickupHotelId?':
                              type('number.integer').describe('ignore (Viator only)'),
                            'pickupHotelName?': type('string').describe('ignore (Viator only)'),
                            'price?': type('number').describe(
                              '**numeric suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                            ),
                            'priceFormatted?': type('string').describe(
                              '**currency-formatted suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                            'priceUSD?': type('number').describe(
                              '**numeric price of *this* product** in USD',
                            ),
                            'productCode?': type('string').describe(
                              '**unique alphanumeric identifier** of *this* product',
                            ),
                            'productPulledDown?': type('boolean').describe('ignore (Viator only)'),
                            'productTitle?': type('string').describe(
                              '**natural-language title** of *this* product',
                            ),
                            'productWidgetList?': type('string').describe('ignore (Viator only)'),
                            'rulesApplied?': type('string[]').describe(
                              '**array** of rules applied to *this* item',
                            ),
                            'savingAmount?': SavingAmountSchema,
                            'savingAmountFormated?': SavingAmountFormatedSchema,
                            'sortOrder?': type('number.integer').describe(
                              '**sort-order** of *this* item summary',
                            ),
                            'startingTime?': type('string').describe(
                              "**starting time** of the tour in the supplier's local time zone",
                            ),
                            'supplierName?': type('string').describe(
                              "**natural-language name** of *this* product's supplier",
                            ),
                            'supplierPhoneNumber?': type('string').describe(
                              '**telephone number** of the supplier',
                            ),
                            'termsAndConditions?': type('string').describe('ignore (Viator only)'),
                            'tourGradeCode?': type('string').describe(
                              '**alphanumeric specifier** of the tour grade',
                            ),
                            'tourGradeDescription?': type('string').describe(
                              "**natural-language description** of *this* item's tour grade",
                            ),
                            'travelDate?': type('string').describe(
                              "**date** on which *this* product will operate (in the supplier's local time zone)",
                            ),
                            'travellerAgeBands?': type(
                              type({
                                'ageBandId?': AgeBandIdSchema,
                                'count?': type('number.integer').describe(
                                  '**number of travelers in *this* age band',
                                ),
                                'description?': type('string').describe(
                                  '**natural-language** description (singular) of *this* age band',
                                ),
                                'pluralDescription?': type('string').describe(
                                  '**natural-language** description (plural) of *this* age band',
                                ),
                                'sortOrder?': type('number.integer').describe(
                                  '**sort order** for *this* age band',
                                ),
                              }),
                            )
                              .array()
                              .describe('**array** of age-band objects'),
                            'voucherKey?': type('string').describe(
                              'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                            ),
                            'voucherOption?': type('string').describe(
                              '**alphanumeric specifier** of the relevant voucher option',
                            ),
                            'voucherRequirements?': type('string').describe(
                              '**natural-language description** of the voucher requirements for this tour (**note:** Should agree with value in `voucherOption` field)',
                            ),
                            'voucherURL?': type('string').describe(
                              '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                            ),
                            'vouchers?': type('string').describe('ignore (Viator only)'),
                          }),
                        )
                          .array()
                          .describe('**array** of item summaries'),
                        'itineraryId?': type('number.integer').describe(
                          '**numeric identifier** for *this* order',
                        ),
                        'omniPreRuleList?': type('number.integer').describe('ignore (Viator only)'),
                        'paypalRedirectURL?': type('string').describe('ignore (Viator only)'),
                        'rulesApplied?': type('string[]').describe('ignore (Viator only)'),
                        'securityToken?': type('string').describe('ignore (Viator only)'),
                        'sortOrder?': type('number.integer').describe(
                          '**sort order** for *this* itinerary',
                        ),
                        'totalPrice?': type('number').describe(
                          '**numeric total price (total)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                        ),
                        'totalPriceFormatted?': type('string').describe(
                          '**currency-formatted total price (including transaction fee)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                        ),
                        'totalPriceUSD?': type('number').describe(
                          '**numeric total price** of *this* order in USD',
                        ),
                        'userId?': type('number.integer').describe('ignore (Viator only)'),
                        'voucherKey?': type('string').describe(
                          'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                        ),
                        'voucherURL?': type('string').describe(
                          '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                        ),
                      }).describe('**summary results** for all itinerary items'),
                      'itineraryFromPrice?': type('number').describe('ignore (Viator only)'),
                      'itineraryFromPriceFormatted?':
                        type('string').describe('ignore (Viator only)'),
                      'itineraryNewPrice?': type('number').describe('ignore (Viator only)'),
                      'itineraryNewPriceFormatted?':
                        type('string').describe('ignore (Viator only)'),
                      'itinerarySaving?': type('number.integer').describe('ignore (Viator only)'),
                      'itinerarySavingFormatted?': type('string').describe('ignore (Viator only)'),
                      'paymentGatewayInfo?': type('string').describe('ignore (Viator only)'),
                      'promoCode?': type('string').describe('ignore (Viator only)'),
                      'promoCodeExpired?': type('boolean').describe('ignore (Viator only)'),
                      'promoCodeValid?': type('boolean').describe('ignore (Viator only)'),
                      'rulesApplied?': type('string[]').describe('ignore (Viator only)'),
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/calculateprice',
      tags: ['Booking services'],
    }),
    validator('header', type({ 'accept-language': 'string' })),
    validator(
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
    describeRoute({
      description:
        'Get hotel pick-ups\nLists the hotel pickups available for either a product or a destination\n',
      operationId: 'bookingHotels',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '1': { $ref: '#/components/examples/booking-hotels-example-1' },
                '2': { $ref: '#/components/examples/booking-hotels-example-2' },
              },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type(
                      type({
                        'address?': type('string').describe(
                          '**natural-language address** of hotel pick-up point',
                        ),
                        'brand?': type('string').describe('ignore (Viator only)'),
                        'city?': type('string').describe(
                          '**natural-language name** of the destination that *this* hotel pick-up point pertains to',
                        ),
                        'destinationId?': type('number.integer').describe(
                          '**unique numeric identifer** of the destination that *this* hotel pick-up point pertains to',
                        ),
                        'hotelString?': type('string').describe('ignore (Viator only)'),
                        'id?': type('string').describe(
                          '**identifier** of *this* hotel pick-up point`',
                        ),
                        'latitude?': type('number').describe(
                          "**numeric latitude component** of *this* hotel pick-up point's geolocation",
                        ),
                        'longitude?': type('number').describe(
                          "**numeric longitude component** of *this* hotel pick-up point's geolocation",
                        ),
                        'name?': type('string').describe(
                          '**natural-language name** of hotel pick-up point',
                        ),
                        'notes?': type('string').describe(
                          '**natural-language notes** about *this* hotel pick-up point',
                        ),
                        'phone?': type('string').describe(
                          '**phone number** of *this* hotel pick-up point',
                        ),
                        'postcode?': type('string').describe(
                          '**post code** of *this* hotel pick-up point',
                        ),
                        'productCodes?': type('string[]').describe(
                          '**array** of product codes pertaining to *this* hotel pick-up point',
                        ),
                        'sortOrder?': type('number.integer').describe(
                          '**sort-order** of *this* hotel pick-up point',
                        ),
                      }),
                    )
                      .array()
                      .describe('**array** of hotel pick-up objects'),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/hotels',
      tags: ['Booking services'],
    }),
    validator(
      'query',
      type({
        'productCode?': 'string',
        'destId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/mybookings',
    describeRoute({
      description:
        "Get a user's bookings with travel dates in the future. \n\nThis service can also be used to check the status of a booking. \n\n**Provide either:** \n- A `voucherKey`, **or...** \n- An email address (`email`) and a booking reference (`itineraryOrItemId`) ([Booking Reference](#section/Key-concepts/Booking-references))\n",
      operationId: 'bookingMybookings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/booking-mybookings-example' } },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type({
                      'bookerEmail?': type('string').describe(
                        '**email address** of the entity that booked the tour',
                      ),
                      'bookingDate?': type('string').describe(
                        '**date** on which the booking was made',
                      ),
                      'bookingStatus?': BookingStatusItinerarySchema,
                      'currencyCode?': type('string').describe(
                        '**currency code** for the currency in which pricing is displayed',
                      ),
                      'distributorRef?': type('string').describe(
                        '**reference code** for the distributor',
                      ),
                      'exchangeRate?': type('number.integer').describe(
                        '**exchange rate** applied to the pricing',
                      ),
                      'hasVoucher?': type('boolean').describe(
                        '**indicator**: `true` if a voucher exists',
                      ),
                      'itemSummaries?': type(
                        type({
                          'barcodeOption?': type('string').describe(
                            'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                          ),
                          'barcodeType?': type('string').describe(
                            '**alphanumeric code** specifying the type of barcode',
                          ),
                          'bookingEngineId?': BookingEngineIdResponseSchema,
                          'bookingStatus?': BookingStatusItemSchema,
                          'currencyCode?': type('string').describe(
                            '**currency code** for the currency in which pricing is displayed',
                          ),
                          'departsFrom?': type('string').describe(
                            "**natural-language description** of *this* item's departure location",
                          ),
                          'departurePoint?': type('string').describe(
                            "**natural-language description** of the product's departure point",
                          ),
                          'departurePointAddress?': type('string').describe(
                            '**natural-language address** of the departure point for the product',
                          ),
                          'departurePointDirections?': type('string').describe(
                            '**natural-language description** of how to access the departure point for the product',
                          ),
                          'destId?': type('number.integer').describe(
                            '**unique numeric identifier** of the destination in which the product operates',
                          ),
                          'distributorItemRef?': type('string').describe(
                            '**alphanumeric reference code** of the distributor item',
                          ),
                          'hoursConfirmed?': type('number.integer').describe(
                            'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                          ),
                          'itemId?': type('string').describe(
                            'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                          ),
                          'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
                          'languageServicesLanguageCode?': type('string').describe(
                            '**language code** for the language that the product operates in',
                          ),
                          'lastRetailPrice?': type('number').describe(
                            '**currency-formatted merchant net rate** of *this* item',
                          ),
                          'lastRetailPriceFormatted?': type('string').describe(
                            '**currency-formatted retail price** of *this* item',
                          ),
                          'leadTravellerFirstname?': type('string').describe(
                            '**first name** of the lead traveler',
                          ),
                          'leadTravellerSurname?': type('string').describe(
                            '**surname** of the lead traveler',
                          ),
                          'leadTravellerTitle?': type('string').describe(
                            "**title** of the lead traveler's name",
                          ),
                          'merchantCancellable?': type('boolean').describe(
                            'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                          ),
                          'merchantNetPrice?': type('number').describe(
                            '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'merchantNetPriceFormatted?': type('string').describe(
                            '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'merchantTermsAndConditions?': type({
                            'amountRefundable?': type('string').describe(
                              '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                            ),
                            'cancellationFromTourDate?': type(
                              type({
                                'dayRangeMax?': type('number.integer').describe(
                                  '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                ),
                                'dayRangeMin?': type('number.integer').describe(
                                  '**number** of days prior to the tour start date that *this* policy window ends',
                                ),
                                'percentageRefundable?': type('number.integer').describe(
                                  '**percentage** of total price refundable if cancelled within *this* time window',
                                ),
                                'policyEndTimestamp?': type('number.integer').describe(
                                  '**Unix timestamp** giving the exact time the policy ends',
                                ),
                                'policyStartTimestamp?': type('number.integer').describe(
                                  '**Unix timestamp** giving the exact time the policy commences',
                                ),
                              }),
                            )
                              .array()
                              .describe('**array** of cancellation policy objects'),
                            'termsAndConditions?': type('string').describe(
                              '**natural-language description** of the terms and conditions for *this* product',
                            ),
                          }),
                          'obfsId?': type('string').describe('ignore (Viator only)'),
                          'passbooks?': type('string').describe('ignore (Viator only)'),
                          'price?': type('number').describe(
                            '**numeric merchant total price** of the product that was booked\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'priceFormatted?': type('string').describe(
                            '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'priceUSD?': 'number',
                          'productCode?': type('string').describe(
                            '**unique alphanumeric identifier** of the product that was booked',
                          ),
                          'productPulledDown?': 'boolean',
                          'productTitle?': type('string').describe(
                            '**natural-language description** of the product that was booked',
                          ),
                          'productWidgetList?': type('string').describe('ignore (Viator only)'),
                          'rulesApplied?': type('string').describe('ignore (Viator only)'),
                          'savingAmount?': SavingAmountSchema,
                          'savingAmountFormated?': SavingAmountFormatedSchema,
                          'sortOrder?': type('number.integer').describe(
                            '**sort order** of *this* item summary',
                          ),
                          'termsAndConditions?': type('string').describe('ignore (Viator only)'),
                          'tourGradeCode?': type('string').describe(
                            '**alphanumeric identifier** of the tour grade of the product that was booked',
                          ),
                          'tourGradeDescription?': type('string').describe(
                            '**natural-language description** of *this* tour grade',
                          ),
                          'travelDate?': type('string').describe(
                            '**date** of travel for the product that was booked',
                          ),
                          'travellerAgeBands?': type(
                            type({
                              'ageBandId?': AgeBandIdSchema,
                              'count?': type('number.integer').describe(
                                '**number** of travelers in *this* age band',
                              ),
                              'description?': type('string').describe(
                                '**natural-language description** (singular) of *this* age band',
                              ),
                              'pluralDescription?': type('string').describe(
                                '**natural-language description** (plural) of *this* age band',
                              ),
                              'sortOrder?': type('number.integer').describe(
                                '**sort order** for *this* age band',
                              ),
                            }),
                          )
                            .array()
                            .describe('**array** of age band objects'),
                          'voucherKey?': type('string').describe(
                            'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                          ),
                          'voucherOption?': type('string').describe(
                            '**specifier** of the rules pertaining to the use of the voucher',
                          ),
                          'voucherRequirements?': type('string').describe(
                            '**natural-language description** of the requirements for using the voucher',
                          ),
                          'voucherURL?': type('string').describe(
                            '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                          ),
                          'vouchers?': type('string').describe('ignore (Viator only)'),
                        }),
                      )
                        .array()
                        .describe('**array** of item summary objects'),
                      'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
                      'rulesApplied?': type('string').describe('ignore (Viator only)'),
                      'sortOrder?': type('number.integer').describe(
                        '**sort order** for the booking object',
                      ),
                      'totalPrice?': type('number').describe(
                        '**numeric merchant total price** for *this* booking\nFor more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      ),
                      'totalPriceFormatted?': type('string').describe(
                        '**currency-formatted merchant total price** of *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      ),
                      'totalPriceUSD?': type('number').describe(
                        '**numeric merchant total price** of this booking in USD',
                      ),
                      'userId?': type('string').describe('ignore (Viator only)'),
                      'voucherKey?': type('string').describe(
                        'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                      ),
                      'voucherURL?': type('string').describe(
                        '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                      ),
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/mybookings',
      tags: ['Booking services'],
    }),
    validator(
      'query',
      type({ 'voucherKey?': 'string', 'email?': 'string', 'itineraryOrItemId?': 'string' }),
    ),
    validator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/pastbooking',
    describeRoute({
      description:
        'Get the details of a single specific past booking based on the `voucherKey` or `itemId` and email address sent in the request.\n\n**Note**: this service will only return past bookings that were made with the same API key that was used to make the booking\n\n**Sample query parameters**:\n- email=apitest@viator.com&amp;itemId=580669678\n\n**or**\n- voucherKey=1005851866:4af44c13ecf3f1a7d3f9ef2fc00c2257e08fa42ae20f877f3039ff9b52aba24e:580669678\n\n**email**\n- The email address passed must match the email address associated with the booking\n\n**Departure details**\n\n- Departure details such as the `departurePoint`, `departurePointAddress` and `departurePointDirections` is included in the response. \n- These fields may contain HTML escape characters such as &amp;amp; and special characters that are escaped by a backslash. Ensure that these fields are parsed after receiving the response as it will cause your JSON to be invalid.\n\nFor more information, see: [Reviewing bookings](#section/Common-workflows-and-data-validation/Reviewing-bookings)\n',
      operationId: 'bookingPastbooking',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/booking-pastbooking-example' } },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type({
                      'bookerEmail?': type('string').describe(
                        '**email address** of the entity that booked the tour',
                      ),
                      'bookingDate?': type('string').describe(
                        '**date** on which the booking was made',
                      ),
                      'bookingStatus?': BookingStatusItinerarySchema,
                      'currencyCode?': type('string').describe(
                        '**currency code** for the currency in which pricing is displayed',
                      ),
                      'distributorRef?': type('string').describe(
                        '**reference code** for the distributor',
                      ),
                      'exchangeRate?': type('number.integer').describe('ignore (Viator only)'),
                      'hasVoucher?': type('boolean').describe(
                        '**indicator**: `true` if a voucher exists',
                      ),
                      'itemSummaries?': type(
                        type({
                          'barcodeOption?': type('string').describe(
                            'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                          ),
                          'barcodeType?': type('string').describe(
                            '**alphanumeric code** specifying the type of barcode',
                          ),
                          'bookingEngineId?': BookingEngineIdResponseSchema,
                          'bookingStatus?': BookingStatusItemSchema,
                          'currencyCode?': type('string').describe(
                            '**currency code** for the currency in which pricing is displayed',
                          ),
                          'departsFrom?': type('string').describe(
                            "**natural-language description** of *this* item's departure location",
                          ),
                          'departurePoint?': type('string').describe(
                            '**natural-language description** of the product departure point',
                          ),
                          'departurePointAddress?': type('string').describe(
                            '**natural-language address** of the departure point for the product',
                          ),
                          'departurePointDirections?': type('string').describe(
                            '**natural-language description** of how to access the departure point for the product',
                          ),
                          'destId?': type('number.integer').describe(
                            '**unique numeric identifier** of the destination in which the product operates',
                          ),
                          'distributorItemRef?': type('string').describe(
                            '**alphanumeric reference code** of the distributor item',
                          ),
                          'hoursConfirmed?': type('number.integer').describe(
                            'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                          ),
                          'itemId?': type('string').describe(
                            'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                          ),
                          'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
                          'languageServicesLanguageCode?': type('string').describe(
                            '**language code** for the language that the product operates in',
                          ),
                          'lastRetailPrice?': type('number').describe(
                            '**numeric last retail price** of *this* item',
                          ),
                          'lastRetailPriceFormatted?': type('string').describe(
                            '**currency-formatted retail price** of *this* item',
                          ),
                          'leadTravellerFirstname?': type('string').describe(
                            '**first name** of the lead traveler',
                          ),
                          'leadTravellerSurname?': type('string').describe(
                            '**surname** of the lead traveler',
                          ),
                          'leadTravellerTitle?': type('string').describe(
                            "**title** of the lead traveler's name",
                          ),
                          'merchantCancellable?': type('boolean').describe(
                            'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                          ),
                          'merchantNetPrice?': type('number').describe(
                            '**numeric merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'merchantNetPriceFormatted?': type('string').describe(
                            '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'merchantTermsAndConditions?': type({
                            'amountRefundable?': type('string').describe(
                              '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                            ),
                            'cancellationFromTourDate?': type(
                              type({
                                'dayRangeMax?': type('number.integer').describe(
                                  '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                ),
                                'dayRangeMin?': type('number.integer').describe(
                                  '**number** of days prior to the tour start date that *this* policy window ends',
                                ),
                                'percentageRefundable?': type('number.integer').describe(
                                  '**percentage** of total price refundable if cancelled within *this* time window',
                                ),
                                'policyEndTimestamp?': type('number.integer').describe(
                                  '**Unix timestamp** giving the exact time the policy ends',
                                ),
                                'policyStartTimestamp?': type('number.integer').describe(
                                  '**Unix timestamp** giving the exact time the policy commences',
                                ),
                              }),
                            )
                              .array()
                              .describe('**array** of cancellation policy objects'),
                            'termsAndConditions?': type('string').describe(
                              '**natural-language description** of the terms and conditions for *this* product',
                            ),
                          }),
                          'obfsId?': type('string').describe('ignore (Viator only)'),
                          'passbooks?': type('string').describe('ignore (Viator only)'),
                          'price?': type('number').describe(
                            '**numeric merchant total price** for the booked product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'priceFormatted?': type('string').describe(
                            '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'priceUSD?': type('number').describe(
                            '**numeric merchant total price** of the item in USD',
                          ),
                          'productCode?': type('string').describe(
                            '**unique alphanumeric identifier** of the product that was booked',
                          ),
                          'productPulledDown?': type('boolean').describe('ignore (Viator only)'),
                          'productTitle?': type('string').describe(
                            '**natural-language description** of the product that was booked',
                          ),
                          'productWidgetList?': type('string').describe('ignore (Viator only)'),
                          'rulesApplied?': type('string').describe('ignore (Viator only)'),
                          'savingAmount?': SavingAmountSchema,
                          'savingAmountFormated?': SavingAmountFormatedSchema,
                          'sortOrder?': 'number.integer',
                          'termsAndConditions?': type('string').describe('ignore (Viator only)'),
                          'tourGradeCode?': type('string').describe(
                            '**alphanumeric identifier** of the tour grade of the product that was booked',
                          ),
                          'tourGradeDescription?': type('string').describe(
                            '**natural-language description** of *this* tour grade',
                          ),
                          'travelDate?': type('string').describe(
                            '**date** of travel for the product that was booked',
                          ),
                          'travellerAgeBands?': type(
                            type({
                              'ageBandId?': AgeBandIdSchema,
                              'count?': type('number.integer').describe(
                                '**number** of travelers in *this* age band',
                              ),
                              'description?': type('string').describe(
                                '**natural-language description** (singular) of *this* age band',
                              ),
                              'pluralDescription?': type('string').describe(
                                '**natural-language description** (plural) of *this* age band',
                              ),
                              'sortOrder?': type('number.integer').describe(
                                '**sort order** for *this* age band',
                              ),
                            }),
                          )
                            .array()
                            .describe('**array** of age band objects'),
                          'voucherKey?': type('string').describe(
                            'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                          ),
                          'voucherOption?': type('string').describe(
                            '**specifier** of the rules pertaining to the use of the voucher',
                          ),
                          'voucherRequirements?': type('string').describe(
                            '**natural-language description** of the requirements for using the voucher',
                          ),
                          'voucherURL?': type('string').describe(
                            '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                          ),
                          'vouchers?': type('string').describe('ignore (Viator only)'),
                        }),
                      )
                        .array()
                        .describe('**array** of item summary objects'),
                      'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
                      'rulesApplied?': type('string').describe('ignore (Viator only)'),
                      'sortOrder?': type('number.integer').describe(
                        '**sort order** for *this* result',
                      ),
                      'totalPrice?': type('number').describe(
                        '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      ),
                      'totalPriceFormatted?': type('string').describe(
                        '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      ),
                      'totalPriceUSD?': type('number').describe(
                        '**numeric merchant total price** of this booking in USD',
                      ),
                      'userId?': type('string').describe('ignore (Viator only)'),
                      'voucherKey?': type('string').describe(
                        'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                      ),
                      'voucherURL?': type('string').describe(
                        '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                      ),
                    }).describe('**object** containing pricing matrix information'),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/pastbooking',
      tags: ['Booking services'],
    }),
    validator('query', type({ 'voucherKey?': 'string', 'email?': 'string', 'itemId?': 'string' })),
    validator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/pricingmatrix',
    describeRoute({
      description:
        'Get the pricing matrix for tour-grades, product age bands and pax mixes\n\nFor more information, see: [Get the tour-grade pricing matrix](#section/Common-workflows-and-data-validation/Get-the-tour-grade-pricing-matrix)\n',
      operationId: 'bookingPricingmatrix',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/booking-pricingmatrix-example' } },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type(
                      type({
                        'ageBandPrices?': type(
                          type({
                            'bandId?': BandIdSchema,
                            'maximumCountRequired?': type('number.integer').describe(
                              '**maximum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the largest group size you are interested in making a booking for\n',
                            ),
                            'minimumCountRequired?': type('number.integer').describe(
                              '**minimum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the smallest group size you are interested in making a booking for\n',
                            ),
                            'prices?': type(
                              type({
                                'currencyCode?': type('string').describe(
                                  '**currency code** for the currency in which pricing is displayed',
                                ),
                                'merchantNetPrice?': type('number').describe(
                                  '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                ),
                                'merchantNetPriceFormatted?': type('string').describe(
                                  '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                ),
                                'minNoOfTravellersRequiredForPrice?': type(
                                  'number.integer',
                                ).describe(
                                  "**minimum number of travelers** that this pricing schedule can be applied to; e.g., '3' means that the price is for a group of three people or more",
                                ),
                                'price?': type('number').describe(
                                  '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                ),
                                'priceFormatted?': type('string').describe(
                                  '**currency-formatted suggested retail price** for *this* age band and the suggested sell price\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                ),
                                'sortOrder?': type('string').describe(
                                  '**sort order** for *this* pricing object',
                                ),
                              }),
                            )
                              .array()
                              .describe(
                                '**array** of prices available for *this* age band (based on the min and max count required)',
                              ),
                            'sortOrder?': type('number.integer').describe(
                              '**sort order** for *this* age band',
                            ),
                          }),
                        )
                          .array()
                          .describe('**array** of age band pricing objects'),
                        'bookingDate?': type('string').describe(
                          '**date** for which to retrieve pricing information',
                        ),
                        'pricingUnit?': type('string').describe(
                          "**unit** in which pricing is calculated (currently, only 'per person' is supported)\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n",
                        ),
                        'sortOrder?': type('number.integer').describe(
                          '**sort order** for *this* response object',
                        ),
                      }),
                    ).array(),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/pricingmatrix',
      tags: ['Booking services'],
    }),
    validator('header', type({ 'accept-language': 'string' })),
    validator(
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
    describeRoute({
      description:
        'Get the booking status for multiple items based on different criteria\n\nThis service: \n- is ideally be used in software for bulk updates of pending bookings\n- returns a maximum of 1000 bookings (narrow your search if you expect a greater number of results)\n- will return &lt;u&gt;both&lt;/u&gt; live &lt;u&gt;and&lt;/u&gt; test bookings\n- rate limited to &lt;u&gt;one request every 30 minutes&lt;/u&gt;\n- For more information, see: [Get the bookiing status for multiple items](#section/Common-workflows-and-data-validation/Get-the-booking-status-for-multiple-items)\n\n**Exceeding the rate limit**\n- You will receive the following error message if you exceed the rate limit allowed for this service. Set `test` to `true` to bypass this limit:\n```javascript\n{\n    "data": null\n    "vmid": 221002\n    "errorMessage": ["Access allowed every 30 minutes"]\n    "errorType": "EXCEPTION"\n    "dateStamp": "2013-03-26T10:28:51+0000"\n    "errorReference": 55315512721712161381352771\n    "errorMessageText": ["Access allowed every 30 minutes"]\n    "success": false\n    "totalCount": 1\n    "errorName": "PollingDeniedException"  \n}\n```\n',
      operationId: 'bookingStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/booking-status-example' } },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type({
                      'bookingDate?': type('string').describe('**date**: of *this* booking'),
                      'bookingStatus?': BookingStatusItinerarySchema,
                      'distributorRef?': type('string').describe(
                        '**alphanumeric identifer** of the distributor for *this* booking',
                      ),
                      'itemSummaries?': type(
                        type({
                          'bookingStatus?': BookingStatusItemSchema,
                          'distributorItemRef?': type('string').describe(
                            '**partner-defined distributor item reference identifier**',
                          ),
                          'itemId?': type('number.integer').describe(
                            'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                          ),
                          'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
                          'sortOrder?': type('number.integer').describe(
                            '**sort order** for *this* item',
                          ),
                          'travelDate?': type('string').describe('**date** of the booking'),
                        }),
                      )
                        .array()
                        .describe('**array** of item summary objects'),
                      'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
                      'sortOrder?': type('number.integer').describe(
                        '**sort order** for *this* response',
                      ),
                    }).describe('**object** containing booking status and details'),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/status',
      tags: ['Booking services'],
    }),
    validator('header', type({ 'accept-language': 'string' })),
    validator(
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
    describeRoute({
      description:
        'Get brief booking statuses\n\nThis service is similar to [/booking/status](#operation/bookingStatus) in that it:\n- retrieves the booking status for multiple items based on different criteria\n- has the same request parameters as [/booking/status](#operation/bookingStatus)\n\nHowever, it differs in that it returns a multi-item array of booking items with less detail than what would be received from [/booking/status](#operation/bookingStatus).\n',
      operationId: 'bookingStatusItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/booking-status-items-example' } },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type(
                      type({
                        'bookingStatus?': BookingStatusItemSchema,
                        'distributorItemRef?': type('string').describe(
                          '**partner-defined distributor item reference identifier**',
                        ),
                        'itemId?': type('number.integer').describe(
                          'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                        ),
                      }),
                    )
                      .array()
                      .describe(
                        '**array** containing item ids and their associated booking status object',
                      ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/status/items',
      tags: ['Booking services'],
    }),
    validator('header', type({ 'accept-language': 'string' })),
    validator(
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
    describeRoute({
      description:
        'Get voucher details\n- Use this service to retrieve the voucher details of a booked item.\n- The data returned is HTML-formatted and can be wrapped in a header and/or footer.\n\n**Sample query parameters**\n- leadLastName=Simpson test&amp;itemId=580669678\n\n**or** \n- voucherKey=1005851866:4af44c13ecf3f1a7d3f9ef2fc00c2257e08fa42ae20f877f3039ff9b52aba24e:580669678&amp;fullHTML=true&amp;mobileVoucher=true\n',
      operationId: 'bookingVoucher',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/booking-voucher-example' } },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({ 'data?': type('string').describe('**HTML-formatted** voucher content') }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/booking/voucher',
      tags: ['Booking services'],
    }),
    validator(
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
    validator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
