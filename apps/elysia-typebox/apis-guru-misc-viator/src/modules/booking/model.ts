import { t, type UnwrapSchema } from 'elysia'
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

export const BookingModel = {
  bookingAvailabilityHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  bookingAvailabilityBody: t.Object({
    ageBands: t.Optional(
      t.Array(
        t.Object({
          bandId: t.Optional(AgeBandIdSchema),
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: '**number of people** in *this* age band',
            }),
          ),
        }),
        {
          description:
            '**array of objects** specifying the age bands by which to to filter search results',
        },
      ),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          '**currency code** for the currency in which to display tour grade pricing information',
      }),
    ),
    month: t.Optional(
      t.String({
        description:
          '**month component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
      }),
    ),
    productCode: t.Optional(
      t.String({
        description:
          '**unique alphanumeric identifier** of the product for which you wish to retrieve tour grade availability information',
      }),
    ),
    year: t.Optional(
      t.String({
        description:
          '**year component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
      }),
    ),
  }),
  bookingAvailabilityResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Object(
          {
            availability: t.Optional(
              t.Array(
                t.Object({
                  available: t.Optional(
                    t.Boolean({
                      description:
                        '**indicator** - `true` if *this* tour grade is available to book',
                    }),
                  ),
                  bookingDate: t.Optional(
                    t.String({
                      description: '**date** on which *this* tour grade is available to be booked',
                    }),
                  ),
                  currencyCode: t.Optional(
                    t.String({
                      description:
                        '**currency code** of the currency in which product pricing is displayed',
                    }),
                  ),
                  gradeCode: t.Optional(
                    t.String({ description: '**alphanumeric identifier** for *this* tour grade' }),
                  ),
                  merchantNetPrice: t.Optional(
                    t.Number({
                      description:
                        '**numeric merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    }),
                  ),
                  merchantNetPriceFormatted: t.Optional(
                    t.String({
                      description:
                        '**currency-formatted merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    }),
                  ),
                  retailPrice: t.Optional(
                    t.Number({
                      description:
                        '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    }),
                  ),
                  retailPriceFormatted: t.Optional(
                    t.String({
                      description:
                        '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    }),
                  ),
                  sortOrder: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: '**sort order** of this tour grade availability object',
                    }),
                  ),
                  unavailableReason: t.Optional(
                    t.String({
                      description:
                        '**natural-language explanation** as to why *this* tour grade is not available to be booked',
                    }),
                  ),
                }),
                { description: '**array** of tour grade availability objects' },
              ),
            ),
            firstAvailableDate: t.Optional(
              t.String({
                description: '**first available date** (in plain text format) for the tour grade',
              }),
            ),
            lastAvailableDate: t.Optional(
              t.String({ description: '**last available date** for the tour grade' }),
            ),
            productCode: t.Optional(
              t.String({
                description:
                  '**unique alphanumeric identifer** of the product that was specified in the request',
              }),
            ),
          },
          {
            description:
              '**object** detailing available tourgrades for the specified age bands and date range for this product',
          },
        ),
      ),
    }),
  ]),
  bookingAvailabilityDatesQuery: t.Object({ productCode: t.Optional(t.String()) }),
  bookingAvailabilityDatesHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  bookingAvailabilityDatesResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Record(t.String(), t.Array(t.String()), {
          description:
            "**dictionary** of month identifiers (e.g., `'2018-12'`) to an array of days-of-the-month (text) specifying which days of the specified month *this* product is available to be booked\"\n- **Note**: see response sample for object structure\n",
        }),
      ),
    }),
  ]),
  bookingAvailabilityTourgradesHeaders: t.Object({
    'accept-language': t.String({ example: 'en-US' }),
  }),
  bookingAvailabilityTourgradesBody: t.Object({
    ageBands: t.Optional(
      t.Array(
        t.Object({
          bandId: t.Optional(BandIdSchema),
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: '**numeric count** of number of travelers in *this* age band',
            }),
          ),
        }),
        { description: '**array** of ageBand objects' },
      ),
    ),
    bookingDate: t.Optional(
      t.String({
        description:
          '**date** to enquire about available tour grades for *this* product (must be in the future)',
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        description: '**currency code** for the currency in which to display pricing information',
      }),
    ),
    productCode: t.Optional(t.String()),
  }),
  bookingAvailabilityTourgradesResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            ageBands: t.Optional(
              t.Array(t.Unknown(), {
                description:
                  '**array** of age band objects describing the age bands and respective passenger counts allowed to book *this* tour grade; `null` if `ageBandsRequired` is filled and `available` is `false`',
              }),
            ),
            ageBandsRequired: t.Optional(
              t.Array(
                t.Array(
                  t.Object({
                    bandId: t.Optional(BandIdSchema),
                    maximumCountRequired: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          '**maximum number** of passengers from *this* age band allowable for *this* tour grade',
                      }),
                    ),
                    minimumCountRequired: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          '**minimum number** of passengers from *this* age band required for *this* tour grade',
                      }),
                    ),
                  }),
                ),
                {
                  description:
                    '**array of arrays** of age band objects describing the traveler mixes eligible to book *this* tour grade; `null` if `ageBands` is filled and `available` is `true`\n- **note**: multiple objects; structure will depend on available tour grades – see response sample for an example, but the exact result you receive will differ\n',
                },
              ),
            ),
            available: t.Optional(
              t.Boolean({
                description:
                  '**indicator** - `true` if this tour grade is available to be booked according to the traveler mix specified',
              }),
            ),
            bookingDate: t.Optional(
              t.String({ description: '**date** on which *this* tour grade operates' }),
            ),
            currencyCode: t.Optional(
              t.String({
                description:
                  "**currency code for the specified currency** (will be `'ERROR'` if `available` is `false`)",
              }),
            ),
            defaultLanguageCode: t.Optional(
              t.String({
                description: '**language code for standard langauge** for *this* product',
              }),
            ),
            gradeCode: t.Optional(
              t.String({ description: '**alphanumeric identifier** of *this* tour grade' }),
            ),
            gradeDepartureTime: t.Optional(t.String({ description: '**time** of *this* product' })),
            gradeDescription: t.Optional(
              t.String({ description: '**natural-language description** of the tour grade' }),
            ),
            gradeTitle: t.Optional(
              t.String({ description: '**natural-language title** of the tour grade' }),
            ),
            langServices: t.Optional(
              t.Object(
                {},
                {
                  description:
                    '**object** detailing language services available for *this* product** (will be `null` if `available` is `false`)',
                },
              ),
            ),
            merchantNetPrice: t.Optional(
              t.Number({
                description:
                  '**numeric merchant net rate** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
              }),
            ),
            merchantNetPriceFormatted: t.Optional(
              t.String({
                description:
                  '**currency-formatted merchant net rate** for *this* tour grade\n**Note**: will be empty if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
              }),
            ),
            retailPrice: t.Optional(
              t.Number({
                description:
                  '**numeric suggested retail price** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
              }),
            ),
            retailPriceFormatted: t.Optional(
              t.String({
                description:
                  "**currency-formatted suggested retail price** for *this* tour grade\n**Note**: (will be '' if `available` is `false`)\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
              }),
            ),
            sortOrder: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**sort order** for *this* tour grade availability object',
              }),
            ),
            unavailableReason: t.Optional(
              t.String({
                description:
                  '**enum specifier of reason for product unavailability** (will be `null` if `available` is `true`)',
              }),
            ),
          }),
        ),
      ),
    }),
  ]),
  bookingAvailabilityTourgradesPricingmatrixHeaders: t.Object({
    'accept-language': t.String({ example: 'en-US' }),
  }),
  bookingAvailabilityTourgradesPricingmatrixBody: t.Object({
    currencyCode: t.Optional(
      t.String({
        description: '**currency code** for the currency in which to display pricing details',
      }),
    ),
    month: t.Optional(
      t.String({
        description:
          '**month of year** (as text) by which to filter results (must be in the future)',
      }),
    ),
    productCode: t.Optional(
      t.String({
        description:
          '**alphanumeric identifier** of product about which to retrieve tour grade and pricing information',
      }),
    ),
    year: t.Optional(
      t.String({
        description: '**year** (as text) by which to filter results (must be in the future)',
      }),
    ),
  }),
  bookingAvailabilityTourgradesPricingmatrixResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Object({
          bookingMonth: t.Optional(
            t.String({ description: '**month of year** (as text) by which to filter results' }),
          ),
          dates: t.Optional(
            t.Array(
              t.Object({
                bookingDate: t.Optional(
                  t.String({ description: '**date** on which *this* product operates' }),
                ),
                callForLastMinAvailability: t.Optional(
                  t.Boolean({ description: 'ignore (Viator only)' }),
                ),
                sortOrder: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: '**sort order** for *this* tour grade pricing object',
                  }),
                ),
                tourGrades: t.Optional(
                  t.Array(
                    t.Object({
                      gradeCode: t.Optional(
                        t.String({ description: '**alphanumeric identifier** of the tour grade' }),
                      ),
                      gradeTitle: t.Optional(t.String({ description: '**title of tour grade**' })),
                      pricingMatrix: t.Optional(
                        t.Array(
                          t.Object({
                            ageBandPrices: t.Optional(
                              t.Array(
                                t.Object({
                                  bandId: t.Optional(BandIdSchema),
                                  maximumCountRequired: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
                                      description:
                                        '**maximum number** of participants allowed for *this* tour grade',
                                    }),
                                  ),
                                  minimumCountRequired: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
                                      description:
                                        '**minimum number** of participants required for *this* tour grade',
                                    }),
                                  ),
                                  prices: t.Optional(
                                    t.Array(
                                      t.Object({
                                        currencyCode: t.Optional(
                                          t.String({
                                            description:
                                              '**currency code** of the currency in which pricing details are displayed',
                                          }),
                                        ),
                                        merchantNetPrice: t.Optional(
                                          t.Number({
                                            description:
                                              '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                          }),
                                        ),
                                        merchantNetPriceFormatted: t.Optional(
                                          t.String({
                                            description:
                                              '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                          }),
                                        ),
                                        minNoOfTravellersRequiredForPrice: t.Optional(
                                          t.Integer({ maximum: 9007199254740991 }),
                                        ),
                                        price: t.Optional(
                                          t.Number({
                                            description:
                                              '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                          }),
                                        ),
                                        priceFormatted: t.Optional(
                                          t.String({
                                            example: '799',
                                            description:
                                              '**currency-formatted suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                          }),
                                        ),
                                        sortOrder: t.Optional(
                                          t.Integer({
                                            maximum: 9007199254740991,
                                            description:
                                              '**sort order** *this* pricing detail object',
                                          }),
                                        ),
                                      }),
                                      { description: '**array** of pricing detail objects' },
                                    ),
                                  ),
                                  sortOrder: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
                                      description: '**sort order** for *this* tour grade',
                                    }),
                                  ),
                                }),
                                { description: '**array** of pricing objects by age band' },
                              ),
                            ),
                            bookingDate: t.Optional(
                              t.String({
                                description: '**date** on which *this* product operates',
                              }),
                            ),
                            pricingUnit: t.Optional(
                              t.String({
                                description:
                                  '**natural-language description** of the pricing mode\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
                              }),
                            ),
                            sortOrder: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description: '**sort order** for *this* pricing object',
                              }),
                            ),
                          }),
                          { description: '**array of pricing objects** for *this* tour grade' },
                        ),
                      ),
                      sortOrder: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: '**sort order** for *this* tour grade pricing object',
                        }),
                      ),
                    }),
                    { description: '**array** of tour grade pricing information objects' },
                  ),
                ),
              }),
              {
                description:
                  '**array of tour grade pricing objects** each detailing availability on a single day',
              },
            ),
          ),
          pricingUnit: t.Optional(
            t.String({
              description:
                '**natural-language label** for the pricing terms of this tour grade\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
            }),
          ),
        }),
      ),
    }),
  ]),
  bookingBookHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  bookingBookBody: t.Object({
    booker: t.Optional(
      t.Object(
        {
          cellPhone: t.Optional(
            t.String({
              description:
                '**telephone number** of the lead traveler\n\n**Note**:\n\n  * Must be included to enable CLC communications\n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
            }),
          ),
          cellPhoneCountryCode: t.Optional(
            t.String({
              description:
                '**country code** for the telephone number of the lead traveler\n\n**Note**: \n\n  * Must be included to enable CLC communications. \n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
            }),
          ),
          email: t.Optional(t.String({ description: '**email address** of the primary contact' })),
          firstname: t.String({ description: '**first name** of the primary contact\n' }),
          homePhone: t.Optional(
            t.String({ description: '**phone number** (home) of the primary contact' }),
          ),
          surname: t.String({ description: '**surname** of the primary contact' }),
          title: t.Optional(t.String({ description: '**title** of the primary contact' })),
        },
        {
          description:
            "**object** containing details about the primary contact (**note**: this contact needn't be a traveller)",
        },
      ),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          '**currency code** for the currency the booking will be submitted in (you will be billed in this currency)',
      }),
    ),
    demo: t.Optional(
      t.Boolean({
        description:
          '**specifier**: `true` if this is a *demo* booking only (demos do not send any notifications, are automatically confirmed and OnRequest products become freesale products. Default value is true. Production must have `demo` set to `false`.',
      }),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          bookingQuestionAnswers: t.Optional(
            t.Array(
              t.Object({
                answer: t.Optional(
                  t.String({
                    description:
                      '**answer** to the question for the `questionId` listed (recommended length for the answer is 500 characters)\n\n**Note**: To specify answers for each traveler, separate the values with a comma as in the per_person_booking_questions request example\n',
                  }),
                ),
                questionId: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      '**numeric identifier** for the question (**note**: `questionId` can be retrieved from the [/product](#operation/product) service)',
                  }),
                ),
              }),
              {
                description:
                  '**array** of objects containing booking questions and the answers provided for them for *this* product\n- If a booking question is available in the `bookingQuestions` array in the response from [/product](#operation/product) for *this* product, the matching `bookingQuestionAnswers` must be passed to *this* service. \n- If a product does not have any booking questions, you can omit the `bookingQuestionAnswers` array in your request. \n- Any invalid or unrequired booking-question answers that are passed to *this* service will be ignored (and, no exceptions will be raised) \n- You will need to include this array if [/product](#operation/product) returns any questions in the `bookingQuestions` array.\n',
              },
            ),
          ),
          hotelId: t.Optional(
            t.String({
              description:
                '**specifer** of the hotel\nIf [/product](#operation/product) returns `hotelPickup`: `true` and a list of hotels is available for *this* product in [/booking/hotels](#operation/bookingHotels), a `hotelId` must be captured (as per the hotel service id field); or, use an alternative `hotelId`, such as:\n \n - `"notBooked"`: the customer has not yet booked their hotel\n - `"notListed"`: the customer\'s hotel is not listed\n\n If the customer chooses one of these options, the product supplier may need to correspond with the user to find out their pick-up location. The best way to do this is by enabling [Closed-Loop-Communication (CLC)](#section/Merchant-APIs/Supplier-communications).\n',
            }),
          ),
          languageOptionCode: t.Optional(
            t.String({
              description:
                '**specifier** of language service provided for this product that has been chosen for this booking (usually in the format langcode/Service eg en/SERVICE_GUIDE. If the product details service [/product](#operation/product) for the product returns a langService, this must be provided.)',
            }),
          ),
          partnerItemDetail: t.Optional(
            t.Object(
              {
                distributorItemRef: t.Optional(
                  t.String({
                    description:
                      "**unique alphanumeric code** for the order ('itinerary') (merchant API partners must pass a `distributorItemRef` into the `partnerItemDetails` object for each item in *this* object\n- this code can be any alphanumeric string and is defined by the distributor\n",
                  }),
                ),
              },
              { description: '**object** containing partner details at a per-item level' },
            ),
          ),
          pickupPoint: t.Optional(
            t.String({
              description:
                "**details** about the hotel pick-up point (must be provided if the `hotelId` selected by the user is `'notListed'` or if no hotels are returned for *this* product in [/booking/hotels](#operation/bookingHotels) where `hotelPickup` is `true`.",
            }),
          ),
          productCode: t.Optional(
            t.String({
              description: '**unique alphanumeric identifier** of the product to be booked',
            }),
          ),
          specialRequirements: t.Optional(
            t.String({
              description:
                '**text field** to capture any additional requirements for the booking, such as dietary requirements or if a wheelchair is required',
            }),
          ),
          tourGradeCode: t.Optional(
            t.String({
              description:
                "**specifier** of the tour grade to be booked (if tour grades are supplied in [/product](#operation/product), you must allow the customer to select a tour grade code. If no tour grades are available for *this* product, set this to `'DEFAULT'`.)",
            }),
          ),
          travelDate: t.Optional(
            t.String({ description: '**date** of travel for the item in format yyyy-mm-dd' }),
          ),
          travellers: t.Optional(
            t.Array(
              t.Object({
                bandId: t.Optional(BandIdSchema),
                firstname: t.Optional(
                  t.String({ description: '**first name** of *this* traveller' }),
                ),
                leadTraveller: t.Optional(
                  t.Boolean({
                    description: '**indicator**: `true` if this traveler is the lead traveler',
                  }),
                ),
                surname: t.Optional(t.String({ description: '**surname** of *this* traveler' })),
                title: t.Optional(
                  t.String({
                    description:
                      "**title** of the traveler (e.g `'Mr'`, `'Mrs'`, `'Ms'`, `'Miss'`, `'Mstr'`, `'Dr'`)",
                  }),
                ),
              }),
              {
                description:
                  '**array** of traveler names, details and whether they are the lead traveller',
              },
            ),
          ),
        }),
        { description: '**array** of items to be booked' },
      ),
    ),
    partnerDetail: t.Optional(
      t.Object(
        {
          distributorRef: t.Optional(
            t.String({
              description:
                "**unique alphanumeric reference code** for the distributor\n- Merchant API partners must pass a `distributorRef` at the order (A.K.A. 'itinerary') level in the `partnerDetail` object. The `distributorRef` passed must be alphanumeric and unique to bookings made by the merchant.\n- Passing an existing `distributorRef`: If an existing `distributorRef` is passed, the booking with the matching `distributorRef` will be returned in the response and a new booking will not be made. The fields in the response are identical to the response for a new booking.\n",
            }),
          ),
        },
        {
          description:
            'Applicable only for extra partner detail for either partner or merchant partner for sending partner specific information\n',
        },
      ),
    ),
  }),
  bookingBookResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Object({
          bookerEmail: t.Optional(
            t.String({ description: '**email address** of the entity that made *this* booking' }),
          ),
          bookingDate: t.Optional(t.String({ description: '**date** of *this* booking' })),
          bookingStatus: t.Optional(BookingStatusItinerarySchema),
          currencyCode: t.Optional(
            t.String({
              description: '**currency code** of the currency in which *this* booking was made',
            }),
          ),
          distributorRef: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          exchangeRate: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          hasVoucher: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          itemSummaries: t.Optional(
            t.Array(
              t.Object({
                applePassSupported: t.Optional(t.Boolean({ description: '' })),
                barcodeOption: t.Optional(
                  t.String({
                    description:
                      'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                  }),
                ),
                barcodeType: t.Optional(
                  t.String({ description: '**alphanumeric code** specifying the type of barcode' }),
                ),
                bookingEngineId: t.Optional(BookingEngineIdResponseSchema),
                bookingStatus: t.Optional(BookingStatusItemSchema),
                currencyCode: t.Optional(
                  t.String({
                    description:
                      '**currency code** for the currency in which pricing is displayed for *this* item',
                  }),
                ),
                departsFrom: t.Optional(
                  t.String({
                    description:
                      "**natural-language description** of *this* item's departure location",
                  }),
                ),
                departurePoint: t.Optional(
                  t.String({
                    description:
                      "**natural-language description** of *this* item's departure point",
                  }),
                ),
                departurePointAddress: t.Optional(
                  t.String({
                    description: "**HTML-formatted address** of *this* item's departure point",
                  }),
                ),
                departurePointDirections: t.Optional(
                  t.String({
                    description:
                      "**natural-language description** of directions regarding *this* item's departure point",
                  }),
                ),
                destId: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: '**unique numeric identifer** of the destination of *this* item',
                  }),
                ),
                distributorItemRef: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                hoursConfirmed: t.Optional(
                  t.String({
                    description:
                      'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                  }),
                ),
                itemId: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: '**numeric identifer** of *this* item',
                  }),
                ),
                itineraryId: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Ignore (Viator only)' }),
                ),
                languageServicesCode: t.Optional(
                  t.String({
                    description: '**code** for the language that this product operates in',
                  }),
                ),
                lastRetailPrice: t.Optional(
                  t.Number({ description: '**numeric merchant net rate** of *this* item' }),
                ),
                lastRetailPriceFormatted: t.Optional(
                  t.String({
                    description: '**currency-formatted merchant net rate** of *this* item',
                  }),
                ),
                leadTravellerFirstname: t.Optional(
                  t.String({ description: '**first name** of the lead traveler' }),
                ),
                leadTravellerSurname: t.Optional(
                  t.String({ description: '**surname** of the lead traveler' }),
                ),
                leadTravellerTitle: t.Optional(
                  t.String({ description: "**title** of the lead traveler's name" }),
                ),
                merchantCancellable: t.Optional(
                  t.Boolean({
                    description:
                      'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                  }),
                ),
                merchantNetPrice: t.Optional(
                  t.Number({
                    description:
                      '**numeric merchant net rate** for *this* item"\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  }),
                ),
                merchantNetPriceFormatted: t.Optional(
                  t.String({
                    description:
                      '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  }),
                ),
                merchantTermsAndConditions: t.Optional(
                  t.Object({
                    amountRefundable: t.Optional(
                      t.String({
                        description:
                          '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                      }),
                    ),
                    cancellationFromTourDate: t.Optional(
                      t.Array(
                        t.Object({
                          dayRangeMax: t.Optional(
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                            }),
                          ),
                          dayRangeMin: t.Optional(
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                '**number** of days prior to the tour start date that *this* policy window ends',
                            }),
                          ),
                          percentageRefundable: t.Optional(
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                '**percentage** of total price refundable if cancelled within *this* time window',
                            }),
                          ),
                          policyEndTimestamp: t.Optional(
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                '**Unix timestamp** giving the exact time the policy ends',
                            }),
                          ),
                          policyStartTimestamp: t.Optional(
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                '**Unix timestamp** giving the exact time the policy commences',
                            }),
                          ),
                        }),
                        { description: '**array** of cancellation policy objects' },
                      ),
                    ),
                    termsAndConditions: t.Optional(
                      t.String({
                        description:
                          '**natural-language description** of the terms and conditions for *this* product',
                      }),
                    ),
                  }),
                ),
                obfsId: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
                ),
                passbooks: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                pickupHotelId: t.Optional(
                  t.String({ description: '**identifer** for the pick-up hotel' }),
                ),
                pickupHotelName: t.Optional(
                  t.String({ description: '**natural-language name** of the pick-up hotel' }),
                ),
                price: t.Optional(
                  t.Number({
                    description:
                      '**numeric merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  }),
                ),
                priceFormatted: t.Optional(
                  t.String({
                    description:
                      '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  }),
                ),
                priceUSD: t.Optional(
                  t.Number({ description: '**numeric merchant total price** in USD' }),
                ),
                productCode: t.Optional(
                  t.String({ description: '**unique alphanumeric identifier** of *this* product' }),
                ),
                productPulledDown: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
                productTitle: t.Optional(
                  t.String({ description: '**natural-language title** of *this* product' }),
                ),
                productWidgetList: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                rulesApplied: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                savingAmount: t.Optional(SavingAmountSchema),
                savingAmountFormated: t.Optional(SavingAmountFormatedSchema),
                sortOrder: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: '**sort order** of *this* item summary',
                  }),
                ),
                startingTime: t.Optional(
                  t.String({ description: '**starting time** of this product' }),
                ),
                supplierName: t.Optional(
                  t.String({
                    description: "**natural-language name** of *this* product's supplier",
                  }),
                ),
                supplierPhoneNumber: t.Optional(
                  t.String({ description: "**telephone number** of *this* product's supplier" }),
                ),
                termsAndConditions: t.Optional(
                  t.Object({}, { description: 'ignore (Viator only)' }),
                ),
                tourGradeCode: t.Optional(
                  t.String({ description: '**identifer** of *this* tour grade' }),
                ),
                tourGradeDescription: t.Optional(
                  t.String({
                    description: '**natural-language description** of *this* tour grade',
                  }),
                ),
                travelDate: t.Optional(t.String({ description: '**date** of travel' })),
                travellerAgeBands: t.Optional(
                  t.Array(
                    t.Object({
                      ageBandId: t.Optional(AgeBandIdSchema),
                      count: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: '**numeric** number of travelers in *this* age band',
                        }),
                      ),
                      description: t.Optional(
                        t.String({
                          description:
                            '**natural-language description** (singular) of *this* age band',
                        }),
                      ),
                      pluralDescription: t.Optional(
                        t.String({
                          description:
                            '**natural-language description** (plural) of *this* age band',
                        }),
                      ),
                      sortOrder: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: '**sort order** for *this* age band',
                        }),
                      ),
                    }),
                    { description: '**array** of objects detailing the traveler age bands' },
                  ),
                ),
                voucherKey: t.Optional(
                  t.String({
                    description:
                      'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                  }),
                ),
                voucherOption: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                voucherRequirements: t.Optional(
                  t.String({
                    description:
                      '**natural-language description** of the requirements pertaining to this voucher',
                  }),
                ),
                voucherURL: t.Optional(
                  t.String({
                    description:
                      '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                  }),
                ),
                vouchers: t.Optional(t.String({ description: 'ignore (Viator only)' })),
              }),
              { description: '**array** of item summaries' },
            ),
          ),
          itineraryId: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          omniPreRuleList: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          paypalRedirectURL: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          rulesApplied: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          securityToken: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          sortOrder: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: '**sort order** for *this* object',
            }),
          ),
          totalPrice: t.Optional(
            t.Number({
              description:
                '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
            }),
          ),
          totalPriceFormatted: t.Optional(
            t.String({
              description:
                '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
            }),
          ),
          totalPriceUSD: t.Optional(
            t.Number({ description: '**numeric merchant total price** of *this* booking in USD' }),
          ),
          userId: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          voucherKey: t.Optional(
            t.String({
              description:
                'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
            }),
          ),
          voucherURL: t.Optional(
            t.String({
              description:
                '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
            }),
          ),
        }),
      ),
    }),
  ]),
  bookingCalculatepriceHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  bookingCalculatepriceBody: t.Object({
    currencyCode: t.Optional(
      t.String({
        description: '**currency code** for the currency in which to display pricing details',
      }),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          productCode: t.Optional(
            t.String({
              description:
                '**unique alphanumeric identifier** of the product the total price for which you which to calculate',
            }),
          ),
          tourGradeCode: t.Optional(
            t.String({
              description:
                '**alphanumeric identifier** for the tour grade for which to calculate the total price',
            }),
          ),
          travelDate: t.Optional(
            t.String({
              description:
                '**date** for which to calculate the total price (must be in the future)',
            }),
          ),
          travellers: t.Optional(
            t.Array(t.Object({ bandId: t.Optional(BandIdSchema) }), {
              description:
                '**array of objects** detailing the age bands for which to calculate the total price',
            }),
          ),
        }),
        { description: '**array** of travel detail objects' },
      ),
    ),
  }),
  bookingCalculatepriceResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Object({
          currencyCode: t.Optional(
            t.String({
              description: '**specifier of the currency** in which pricing details are displayed',
            }),
          ),
          hasPromoCode: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          itinerary: t.Optional(
            t.Object(
              {
                bookerEmail: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                bookingDate: t.Optional(t.String({ description: '**date** of *this* booking' })),
                bookingStatus: t.Optional(BookingStatusItinerarySchema),
                currencyCode: t.Optional(
                  t.String({
                    description:
                      '**specifier** of the currency in which pricing details are displayed',
                  }),
                ),
                distributorRef: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                exchangeRate: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
                ),
                hasVoucher: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
                itemSummaries: t.Optional(
                  t.Array(
                    t.Object({
                      applePassSupported: t.Optional(
                        t.Boolean({ description: 'ignore (Viator only)' }),
                      ),
                      barcodeOption: t.Optional(
                        t.String({
                          description:
                            'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                        }),
                      ),
                      barcodeType: t.Optional(
                        t.String({ description: '**alphanumeric specifier** of the barcode type' }),
                      ),
                      bookingEngineId: t.Optional(BookingEngineIdResponseSchema),
                      bookingStatus: t.Optional(BookingStatusItemSchema),
                      currencyCode: t.Optional(
                        t.String({
                          description:
                            '**currency code** for the currency in which pricing details are displayed',
                        }),
                      ),
                      departsFrom: t.Optional(
                        t.String({
                          description:
                            "**natural-language description** of *this* item's general departure location",
                        }),
                      ),
                      departurePoint: t.Optional(
                        t.String({
                          description:
                            "**HTML-formatted description** of *this* product's departure location(s)",
                        }),
                      ),
                      departurePointAddress: t.Optional(
                        t.String({
                          description:
                            "**HTML-formatted description** of *this* product's departure address",
                        }),
                      ),
                      departurePointDirections: t.Optional(
                        t.String({
                          description:
                            "**HTML-formatted descriptive notes** about *this* product's departure location",
                        }),
                      ),
                      destId: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            '**unique numeric id** of the destination associated with *this* product',
                        }),
                      ),
                      distributorItemRef: t.Optional(
                        t.String({ description: 'ignore (Viator only)' }),
                      ),
                      hoursConfirmed: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                        }),
                      ),
                      itemId: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'ignore (Viator only)',
                        }),
                      ),
                      itineraryId: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'ignore (Viator only)',
                        }),
                      ),
                      languageServicesLanguageCode: t.Optional(
                        t.String({ description: 'ignore (Viator only)' }),
                      ),
                      lastRetailPrice: t.Optional(
                        t.Number({ description: 'ignore (Viator only)' }),
                      ),
                      lastRetailPriceFormatted: t.Optional(
                        t.String({
                          description:
                            '**currency-formatted most recent retail price** for *this* item',
                        }),
                      ),
                      leadTravellerFirstname: t.Optional(
                        t.String({ description: 'ignore (Viator only)' }),
                      ),
                      leadTravellerSurname: t.Optional(
                        t.String({ description: 'ignore (Viator only)' }),
                      ),
                      leadTravellerTitle: t.Optional(
                        t.String({ description: "**title** of the lead traveler's name" }),
                      ),
                      merchantCancellable: t.Optional(
                        t.Boolean({
                          description:
                            'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                        }),
                      ),
                      merchantNetPrice: t.Optional(
                        t.Number({
                          description:
                            '**numeric merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                        }),
                      ),
                      merchantNetPriceFormatted: t.Optional(
                        t.String({
                          description:
                            '**currency-formatted merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                        }),
                      ),
                      obfsId: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'ignore (Viator only)',
                        }),
                      ),
                      passbooks: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                      pickupHotelId: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'ignore (Viator only)',
                        }),
                      ),
                      pickupHotelName: t.Optional(
                        t.String({ description: 'ignore (Viator only)' }),
                      ),
                      price: t.Optional(
                        t.Number({
                          description:
                            '**numeric suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                        }),
                      ),
                      priceFormatted: t.Optional(
                        t.String({
                          description:
                            '**currency-formatted suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                        }),
                      ),
                      priceUSD: t.Optional(
                        t.Number({ description: '**numeric price of *this* product** in USD' }),
                      ),
                      productCode: t.Optional(
                        t.String({
                          description: '**unique alphanumeric identifier** of *this* product',
                        }),
                      ),
                      productPulledDown: t.Optional(
                        t.Boolean({ description: 'ignore (Viator only)' }),
                      ),
                      productTitle: t.Optional(
                        t.String({ description: '**natural-language title** of *this* product' }),
                      ),
                      productWidgetList: t.Optional(
                        t.String({ description: 'ignore (Viator only)' }),
                      ),
                      rulesApplied: t.Optional(
                        t.Array(t.String(), {
                          description: '**array** of rules applied to *this* item',
                        }),
                      ),
                      savingAmount: t.Optional(SavingAmountSchema),
                      savingAmountFormated: t.Optional(SavingAmountFormatedSchema),
                      sortOrder: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: '**sort-order** of *this* item summary',
                        }),
                      ),
                      startingTime: t.Optional(
                        t.String({
                          description:
                            "**starting time** of the tour in the supplier's local time zone",
                        }),
                      ),
                      supplierName: t.Optional(
                        t.String({
                          description: "**natural-language name** of *this* product's supplier",
                        }),
                      ),
                      supplierPhoneNumber: t.Optional(
                        t.String({ description: '**telephone number** of the supplier' }),
                      ),
                      termsAndConditions: t.Optional(
                        t.String({ description: 'ignore (Viator only)' }),
                      ),
                      tourGradeCode: t.Optional(
                        t.String({ description: '**alphanumeric specifier** of the tour grade' }),
                      ),
                      tourGradeDescription: t.Optional(
                        t.String({
                          description:
                            "**natural-language description** of *this* item's tour grade",
                        }),
                      ),
                      travelDate: t.Optional(
                        t.String({
                          description:
                            "**date** on which *this* product will operate (in the supplier's local time zone)",
                        }),
                      ),
                      travellerAgeBands: t.Optional(
                        t.Array(
                          t.Object({
                            ageBandId: t.Optional(AgeBandIdSchema),
                            count: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description: '**number of travelers in *this* age band',
                              }),
                            ),
                            description: t.Optional(
                              t.String({
                                description:
                                  '**natural-language** description (singular) of *this* age band',
                              }),
                            ),
                            pluralDescription: t.Optional(
                              t.String({
                                description:
                                  '**natural-language** description (plural) of *this* age band',
                              }),
                            ),
                            sortOrder: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description: '**sort order** for *this* age band',
                              }),
                            ),
                          }),
                          { description: '**array** of age-band objects' },
                        ),
                      ),
                      voucherKey: t.Optional(
                        t.String({
                          description:
                            'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                        }),
                      ),
                      voucherOption: t.Optional(
                        t.String({
                          description: '**alphanumeric specifier** of the relevant voucher option',
                        }),
                      ),
                      voucherRequirements: t.Optional(
                        t.String({
                          description:
                            '**natural-language description** of the voucher requirements for this tour (**note:** Should agree with value in `voucherOption` field)',
                        }),
                      ),
                      voucherURL: t.Optional(
                        t.String({
                          description:
                            '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                        }),
                      ),
                      vouchers: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                    }),
                    { description: '**array** of item summaries' },
                  ),
                ),
                itineraryId: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: '**numeric identifier** for *this* order',
                  }),
                ),
                omniPreRuleList: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
                ),
                paypalRedirectURL: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                rulesApplied: t.Optional(
                  t.Array(t.String(), { description: 'ignore (Viator only)' }),
                ),
                securityToken: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                sortOrder: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: '**sort order** for *this* itinerary',
                  }),
                ),
                totalPrice: t.Optional(
                  t.Number({
                    description:
                      '**numeric total price (total)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                  }),
                ),
                totalPriceFormatted: t.Optional(
                  t.String({
                    description:
                      '**currency-formatted total price (including transaction fee)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                  }),
                ),
                totalPriceUSD: t.Optional(
                  t.Number({ description: '**numeric total price** of *this* order in USD' }),
                ),
                userId: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
                ),
                voucherKey: t.Optional(
                  t.String({
                    description:
                      'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                  }),
                ),
                voucherURL: t.Optional(
                  t.String({
                    description:
                      '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                  }),
                ),
              },
              { description: '**summary results** for all itinerary items' },
            ),
          ),
          itineraryFromPrice: t.Optional(t.Number({ description: 'ignore (Viator only)' })),
          itineraryFromPriceFormatted: t.Optional(
            t.String({ description: 'ignore (Viator only)' }),
          ),
          itineraryNewPrice: t.Optional(t.Number({ description: 'ignore (Viator only)' })),
          itineraryNewPriceFormatted: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          itinerarySaving: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          itinerarySavingFormatted: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          paymentGatewayInfo: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          promoCode: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          promoCodeExpired: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          promoCodeValid: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          rulesApplied: t.Optional(t.Array(t.String(), { description: 'ignore (Viator only)' })),
        }),
      ),
    }),
  ]),
  bookingHotelsQuery: t.Object({
    productCode: t.Optional(t.String()),
    destId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  bookingHotelsHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  bookingHotelsResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            address: t.Optional(
              t.String({ description: '**natural-language address** of hotel pick-up point' }),
            ),
            brand: t.Optional(t.String({ description: 'ignore (Viator only)' })),
            city: t.Optional(
              t.String({
                description:
                  '**natural-language name** of the destination that *this* hotel pick-up point pertains to',
              }),
            ),
            destinationId: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '**unique numeric identifer** of the destination that *this* hotel pick-up point pertains to',
              }),
            ),
            hotelString: t.Optional(t.String({ description: 'ignore (Viator only)' })),
            id: t.Optional(
              t.String({ description: '**identifier** of *this* hotel pick-up point`' }),
            ),
            latitude: t.Optional(
              t.Number({
                description:
                  "**numeric latitude component** of *this* hotel pick-up point's geolocation",
              }),
            ),
            longitude: t.Optional(
              t.Number({
                description:
                  "**numeric longitude component** of *this* hotel pick-up point's geolocation",
              }),
            ),
            name: t.Optional(
              t.String({ description: '**natural-language name** of hotel pick-up point' }),
            ),
            notes: t.Optional(
              t.String({
                description: '**natural-language notes** about *this* hotel pick-up point',
              }),
            ),
            phone: t.Optional(
              t.String({ description: '**phone number** of *this* hotel pick-up point' }),
            ),
            postcode: t.Optional(
              t.String({ description: '**post code** of *this* hotel pick-up point' }),
            ),
            productCodes: t.Optional(
              t.Array(t.String(), {
                description: '**array** of product codes pertaining to *this* hotel pick-up point',
              }),
            ),
            sortOrder: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**sort-order** of *this* hotel pick-up point',
              }),
            ),
          }),
          { description: '**array** of hotel pick-up objects' },
        ),
      ),
    }),
  ]),
  bookingMybookingsQuery: t.Object({
    voucherKey: t.Optional(t.String()),
    email: t.Optional(t.String()),
    itineraryOrItemId: t.Optional(t.String()),
  }),
  bookingMybookingsHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  bookingMybookingsResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Object({
          bookerEmail: t.Optional(
            t.String({ description: '**email address** of the entity that booked the tour' }),
          ),
          bookingDate: t.Optional(
            t.String({ description: '**date** on which the booking was made' }),
          ),
          bookingStatus: t.Optional(BookingStatusItinerarySchema),
          currencyCode: t.Optional(
            t.String({
              description: '**currency code** for the currency in which pricing is displayed',
            }),
          ),
          distributorRef: t.Optional(
            t.String({ description: '**reference code** for the distributor' }),
          ),
          exchangeRate: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: '**exchange rate** applied to the pricing',
            }),
          ),
          hasVoucher: t.Optional(
            t.Boolean({ description: '**indicator**: `true` if a voucher exists' }),
          ),
          itemSummaries: t.Optional(
            t.Array(
              t.Object({
                barcodeOption: t.Optional(
                  t.String({
                    description:
                      'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                  }),
                ),
                barcodeType: t.Optional(
                  t.String({ description: '**alphanumeric code** specifying the type of barcode' }),
                ),
                bookingEngineId: t.Optional(BookingEngineIdResponseSchema),
                bookingStatus: t.Optional(BookingStatusItemSchema),
                currencyCode: t.Optional(
                  t.String({
                    description: '**currency code** for the currency in which pricing is displayed',
                  }),
                ),
                departsFrom: t.Optional(
                  t.String({
                    description:
                      "**natural-language description** of *this* item's departure location",
                  }),
                ),
                departurePoint: t.Optional(
                  t.String({
                    description:
                      "**natural-language description** of the product's departure point",
                  }),
                ),
                departurePointAddress: t.Optional(
                  t.String({
                    description:
                      '**natural-language address** of the departure point for the product',
                  }),
                ),
                departurePointDirections: t.Optional(
                  t.String({
                    description:
                      '**natural-language description** of how to access the departure point for the product',
                  }),
                ),
                destId: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      '**unique numeric identifier** of the destination in which the product operates',
                  }),
                ),
                distributorItemRef: t.Optional(
                  t.String({
                    description: '**alphanumeric reference code** of the distributor item',
                  }),
                ),
                hoursConfirmed: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                  }),
                ),
                itemId: t.Optional(
                  t.String({
                    description:
                      'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                  }),
                ),
                itineraryId: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
                ),
                languageServicesLanguageCode: t.Optional(
                  t.String({
                    description: '**language code** for the language that the product operates in',
                  }),
                ),
                lastRetailPrice: t.Optional(
                  t.Number({
                    description: '**currency-formatted merchant net rate** of *this* item',
                  }),
                ),
                lastRetailPriceFormatted: t.Optional(
                  t.String({ description: '**currency-formatted retail price** of *this* item' }),
                ),
                leadTravellerFirstname: t.Optional(
                  t.String({ description: '**first name** of the lead traveler' }),
                ),
                leadTravellerSurname: t.Optional(
                  t.String({ description: '**surname** of the lead traveler' }),
                ),
                leadTravellerTitle: t.Optional(
                  t.String({ description: "**title** of the lead traveler's name" }),
                ),
                merchantCancellable: t.Optional(
                  t.Boolean({
                    description:
                      'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                  }),
                ),
                merchantNetPrice: t.Optional(
                  t.Number({
                    description:
                      '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  }),
                ),
                merchantNetPriceFormatted: t.Optional(
                  t.String({
                    description:
                      '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  }),
                ),
                merchantTermsAndConditions: t.Optional(
                  t.Object({
                    amountRefundable: t.Optional(
                      t.String({
                        description:
                          '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                      }),
                    ),
                    cancellationFromTourDate: t.Optional(
                      t.Array(
                        t.Object({
                          dayRangeMax: t.Optional(
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                            }),
                          ),
                          dayRangeMin: t.Optional(
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                '**number** of days prior to the tour start date that *this* policy window ends',
                            }),
                          ),
                          percentageRefundable: t.Optional(
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                '**percentage** of total price refundable if cancelled within *this* time window',
                            }),
                          ),
                          policyEndTimestamp: t.Optional(
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                '**Unix timestamp** giving the exact time the policy ends',
                            }),
                          ),
                          policyStartTimestamp: t.Optional(
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                '**Unix timestamp** giving the exact time the policy commences',
                            }),
                          ),
                        }),
                        { description: '**array** of cancellation policy objects' },
                      ),
                    ),
                    termsAndConditions: t.Optional(
                      t.String({
                        description:
                          '**natural-language description** of the terms and conditions for *this* product',
                      }),
                    ),
                  }),
                ),
                obfsId: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                passbooks: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                price: t.Optional(
                  t.Number({
                    description:
                      '**numeric merchant total price** of the product that was booked\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  }),
                ),
                priceFormatted: t.Optional(
                  t.String({
                    description:
                      '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  }),
                ),
                priceUSD: t.Optional(t.Number()),
                productCode: t.Optional(
                  t.String({
                    description:
                      '**unique alphanumeric identifier** of the product that was booked',
                  }),
                ),
                productPulledDown: t.Optional(t.Boolean()),
                productTitle: t.Optional(
                  t.String({
                    description: '**natural-language description** of the product that was booked',
                  }),
                ),
                productWidgetList: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                rulesApplied: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                savingAmount: t.Optional(SavingAmountSchema),
                savingAmountFormated: t.Optional(SavingAmountFormatedSchema),
                sortOrder: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: '**sort order** of *this* item summary',
                  }),
                ),
                termsAndConditions: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                tourGradeCode: t.Optional(
                  t.String({
                    description:
                      '**alphanumeric identifier** of the tour grade of the product that was booked',
                  }),
                ),
                tourGradeDescription: t.Optional(
                  t.String({
                    description: '**natural-language description** of *this* tour grade',
                  }),
                ),
                travelDate: t.Optional(
                  t.String({ description: '**date** of travel for the product that was booked' }),
                ),
                travellerAgeBands: t.Optional(
                  t.Array(
                    t.Object({
                      ageBandId: t.Optional(AgeBandIdSchema),
                      count: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: '**number** of travelers in *this* age band',
                        }),
                      ),
                      description: t.Optional(
                        t.String({
                          description:
                            '**natural-language description** (singular) of *this* age band',
                        }),
                      ),
                      pluralDescription: t.Optional(
                        t.String({
                          description:
                            '**natural-language description** (plural) of *this* age band',
                        }),
                      ),
                      sortOrder: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: '**sort order** for *this* age band',
                        }),
                      ),
                    }),
                    { description: '**array** of age band objects' },
                  ),
                ),
                voucherKey: t.Optional(
                  t.String({
                    description:
                      'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                  }),
                ),
                voucherOption: t.Optional(
                  t.String({
                    description: '**specifier** of the rules pertaining to the use of the voucher',
                  }),
                ),
                voucherRequirements: t.Optional(
                  t.String({
                    description:
                      '**natural-language description** of the requirements for using the voucher',
                  }),
                ),
                voucherURL: t.Optional(
                  t.String({
                    description:
                      '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                  }),
                ),
                vouchers: t.Optional(t.String({ description: 'ignore (Viator only)' })),
              }),
              { description: '**array** of item summary objects' },
            ),
          ),
          itineraryId: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          rulesApplied: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          sortOrder: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: '**sort order** for the booking object',
            }),
          ),
          totalPrice: t.Optional(
            t.Number({
              description:
                '**numeric merchant total price** for *this* booking\nFor more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
            }),
          ),
          totalPriceFormatted: t.Optional(
            t.String({
              description:
                '**currency-formatted merchant total price** of *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
            }),
          ),
          totalPriceUSD: t.Optional(
            t.Number({ description: '**numeric merchant total price** of this booking in USD' }),
          ),
          userId: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          voucherKey: t.Optional(
            t.String({
              description:
                'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
            }),
          ),
          voucherURL: t.Optional(
            t.String({
              description:
                '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
            }),
          ),
        }),
      ),
    }),
  ]),
  bookingPastbookingQuery: t.Object({
    voucherKey: t.Optional(t.String()),
    email: t.Optional(t.String()),
    itemId: t.Optional(t.String()),
  }),
  bookingPastbookingHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  bookingPastbookingResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Object(
          {
            bookerEmail: t.Optional(
              t.String({ description: '**email address** of the entity that booked the tour' }),
            ),
            bookingDate: t.Optional(
              t.String({ description: '**date** on which the booking was made' }),
            ),
            bookingStatus: t.Optional(BookingStatusItinerarySchema),
            currencyCode: t.Optional(
              t.String({
                description: '**currency code** for the currency in which pricing is displayed',
              }),
            ),
            distributorRef: t.Optional(
              t.String({ description: '**reference code** for the distributor' }),
            ),
            exchangeRate: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
            ),
            hasVoucher: t.Optional(
              t.Boolean({ description: '**indicator**: `true` if a voucher exists' }),
            ),
            itemSummaries: t.Optional(
              t.Array(
                t.Object({
                  barcodeOption: t.Optional(
                    t.String({
                      description:
                        'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                    }),
                  ),
                  barcodeType: t.Optional(
                    t.String({
                      description: '**alphanumeric code** specifying the type of barcode',
                    }),
                  ),
                  bookingEngineId: t.Optional(BookingEngineIdResponseSchema),
                  bookingStatus: t.Optional(BookingStatusItemSchema),
                  currencyCode: t.Optional(
                    t.String({
                      description:
                        '**currency code** for the currency in which pricing is displayed',
                    }),
                  ),
                  departsFrom: t.Optional(
                    t.String({
                      description:
                        "**natural-language description** of *this* item's departure location",
                    }),
                  ),
                  departurePoint: t.Optional(
                    t.String({
                      description:
                        '**natural-language description** of the product departure point',
                    }),
                  ),
                  departurePointAddress: t.Optional(
                    t.String({
                      description:
                        '**natural-language address** of the departure point for the product',
                    }),
                  ),
                  departurePointDirections: t.Optional(
                    t.String({
                      description:
                        '**natural-language description** of how to access the departure point for the product',
                    }),
                  ),
                  destId: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        '**unique numeric identifier** of the destination in which the product operates',
                    }),
                  ),
                  distributorItemRef: t.Optional(
                    t.String({
                      description: '**alphanumeric reference code** of the distributor item',
                    }),
                  ),
                  hoursConfirmed: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                    }),
                  ),
                  itemId: t.Optional(
                    t.String({
                      description:
                        'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                    }),
                  ),
                  itineraryId: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
                  ),
                  languageServicesLanguageCode: t.Optional(
                    t.String({
                      description:
                        '**language code** for the language that the product operates in',
                    }),
                  ),
                  lastRetailPrice: t.Optional(
                    t.Number({ description: '**numeric last retail price** of *this* item' }),
                  ),
                  lastRetailPriceFormatted: t.Optional(
                    t.String({ description: '**currency-formatted retail price** of *this* item' }),
                  ),
                  leadTravellerFirstname: t.Optional(
                    t.String({ description: '**first name** of the lead traveler' }),
                  ),
                  leadTravellerSurname: t.Optional(
                    t.String({ description: '**surname** of the lead traveler' }),
                  ),
                  leadTravellerTitle: t.Optional(
                    t.String({ description: "**title** of the lead traveler's name" }),
                  ),
                  merchantCancellable: t.Optional(
                    t.Boolean({
                      description:
                        'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                    }),
                  ),
                  merchantNetPrice: t.Optional(
                    t.Number({
                      description:
                        '**numeric merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    }),
                  ),
                  merchantNetPriceFormatted: t.Optional(
                    t.String({
                      description:
                        '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    }),
                  ),
                  merchantTermsAndConditions: t.Optional(
                    t.Object({
                      amountRefundable: t.Optional(
                        t.String({
                          description:
                            '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                        }),
                      ),
                      cancellationFromTourDate: t.Optional(
                        t.Array(
                          t.Object({
                            dayRangeMax: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                              }),
                            ),
                            dayRangeMin: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  '**number** of days prior to the tour start date that *this* policy window ends',
                              }),
                            ),
                            percentageRefundable: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  '**percentage** of total price refundable if cancelled within *this* time window',
                              }),
                            ),
                            policyEndTimestamp: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  '**Unix timestamp** giving the exact time the policy ends',
                              }),
                            ),
                            policyStartTimestamp: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  '**Unix timestamp** giving the exact time the policy commences',
                              }),
                            ),
                          }),
                          { description: '**array** of cancellation policy objects' },
                        ),
                      ),
                      termsAndConditions: t.Optional(
                        t.String({
                          description:
                            '**natural-language description** of the terms and conditions for *this* product',
                        }),
                      ),
                    }),
                  ),
                  obfsId: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                  passbooks: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                  price: t.Optional(
                    t.Number({
                      description:
                        '**numeric merchant total price** for the booked product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    }),
                  ),
                  priceFormatted: t.Optional(
                    t.String({
                      description:
                        '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    }),
                  ),
                  priceUSD: t.Optional(
                    t.Number({
                      description: '**numeric merchant total price** of the item in USD',
                    }),
                  ),
                  productCode: t.Optional(
                    t.String({
                      description:
                        '**unique alphanumeric identifier** of the product that was booked',
                    }),
                  ),
                  productPulledDown: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
                  productTitle: t.Optional(
                    t.String({
                      description:
                        '**natural-language description** of the product that was booked',
                    }),
                  ),
                  productWidgetList: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                  rulesApplied: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                  savingAmount: t.Optional(SavingAmountSchema),
                  savingAmountFormated: t.Optional(SavingAmountFormatedSchema),
                  sortOrder: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  termsAndConditions: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                  tourGradeCode: t.Optional(
                    t.String({
                      description:
                        '**alphanumeric identifier** of the tour grade of the product that was booked',
                    }),
                  ),
                  tourGradeDescription: t.Optional(
                    t.String({
                      description: '**natural-language description** of *this* tour grade',
                    }),
                  ),
                  travelDate: t.Optional(
                    t.String({ description: '**date** of travel for the product that was booked' }),
                  ),
                  travellerAgeBands: t.Optional(
                    t.Array(
                      t.Object({
                        ageBandId: t.Optional(AgeBandIdSchema),
                        count: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description: '**number** of travelers in *this* age band',
                          }),
                        ),
                        description: t.Optional(
                          t.String({
                            description:
                              '**natural-language description** (singular) of *this* age band',
                          }),
                        ),
                        pluralDescription: t.Optional(
                          t.String({
                            description:
                              '**natural-language description** (plural) of *this* age band',
                          }),
                        ),
                        sortOrder: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description: '**sort order** for *this* age band',
                          }),
                        ),
                      }),
                      { description: '**array** of age band objects' },
                    ),
                  ),
                  voucherKey: t.Optional(
                    t.String({
                      description:
                        'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                    }),
                  ),
                  voucherOption: t.Optional(
                    t.String({
                      description:
                        '**specifier** of the rules pertaining to the use of the voucher',
                    }),
                  ),
                  voucherRequirements: t.Optional(
                    t.String({
                      description:
                        '**natural-language description** of the requirements for using the voucher',
                    }),
                  ),
                  voucherURL: t.Optional(
                    t.String({
                      description:
                        '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                    }),
                  ),
                  vouchers: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                }),
                { description: '**array** of item summary objects' },
              ),
            ),
            itineraryId: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
            ),
            rulesApplied: t.Optional(t.String({ description: 'ignore (Viator only)' })),
            sortOrder: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**sort order** for *this* result',
              }),
            ),
            totalPrice: t.Optional(
              t.Number({
                description:
                  '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
              }),
            ),
            totalPriceFormatted: t.Optional(
              t.String({
                description:
                  '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
              }),
            ),
            totalPriceUSD: t.Optional(
              t.Number({ description: '**numeric merchant total price** of this booking in USD' }),
            ),
            userId: t.Optional(t.String({ description: 'ignore (Viator only)' })),
            voucherKey: t.Optional(
              t.String({
                description:
                  'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
              }),
            ),
            voucherURL: t.Optional(
              t.String({
                description:
                  '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
              }),
            ),
          },
          { description: '**object** containing pricing matrix information' },
        ),
      ),
    }),
  ]),
  bookingPricingmatrixHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  bookingPricingmatrixBody: t.Object({
    bookingDate: t.Optional(
      t.String({
        description:
          '**date** for which to retrieve pricing data  (must be in the future) (**note**: this is an optional parameter for normal products; if the date is *not* provided then the nearest available date is determined)',
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        description: '**currency code** of the currency in which to display pricing information',
      }),
    ),
    productCode: t.Optional(
      t.String({
        description:
          '**unique alphanumeric identifier** of the product for which to retrieve the pricing matrix',
      }),
    ),
    tourGradeCode: t.Optional(
      t.String({
        description:
          '**alphanumeric identifier** of the product tour grade for which to retrieve the pricing matrix',
      }),
    ),
  }),
  bookingPricingmatrixResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            ageBandPrices: t.Optional(
              t.Array(
                t.Object({
                  bandId: t.Optional(BandIdSchema),
                  maximumCountRequired: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        '**maximum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the largest group size you are interested in making a booking for\n',
                    }),
                  ),
                  minimumCountRequired: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        '**minimum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the smallest group size you are interested in making a booking for\n',
                    }),
                  ),
                  prices: t.Optional(
                    t.Array(
                      t.Object({
                        currencyCode: t.Optional(
                          t.String({
                            description:
                              '**currency code** for the currency in which pricing is displayed',
                          }),
                        ),
                        merchantNetPrice: t.Optional(
                          t.Number({
                            description:
                              '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          }),
                        ),
                        merchantNetPriceFormatted: t.Optional(
                          t.String({
                            description:
                              '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          }),
                        ),
                        minNoOfTravellersRequiredForPrice: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              "**minimum number of travelers** that this pricing schedule can be applied to; e.g., '3' means that the price is for a group of three people or more",
                          }),
                        ),
                        price: t.Optional(
                          t.Number({
                            description:
                              '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          }),
                        ),
                        priceFormatted: t.Optional(
                          t.String({
                            description:
                              '**currency-formatted suggested retail price** for *this* age band and the suggested sell price\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          }),
                        ),
                        sortOrder: t.Optional(
                          t.String({ description: '**sort order** for *this* pricing object' }),
                        ),
                      }),
                      {
                        description:
                          '**array** of prices available for *this* age band (based on the min and max count required)',
                      },
                    ),
                  ),
                  sortOrder: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: '**sort order** for *this* age band',
                    }),
                  ),
                }),
                { description: '**array** of age band pricing objects' },
              ),
            ),
            bookingDate: t.Optional(
              t.String({ description: '**date** for which to retrieve pricing information' }),
            ),
            pricingUnit: t.Optional(
              t.String({
                description:
                  "**unit** in which pricing is calculated (currently, only 'per person' is supported)\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n",
              }),
            ),
            sortOrder: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**sort order** for *this* response object',
              }),
            ),
          }),
        ),
      ),
    }),
  ]),
  bookingStatusHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  bookingStatusBody: t.Object(
    {
      bookingDateFrom: t.Optional(
        t.String({ description: '**earliest date** for *this* booking (must be in the future)' }),
      ),
      bookingDateTo: t.Optional(
        t.String({ description: '**latest date** for *this* booking (must be in the future)' }),
      ),
      distributorItemRefs: t.Optional(
        t.Array(t.String(), {
          description:
            "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
        }),
      ),
      distributorRefs: t.Optional(
        t.Array(t.String(), {
          description: '**array** of partner-defined distributor reference identifiers',
        }),
      ),
      itemIds: t.Optional(
        t.Array(
          t.Integer({ maximum: 9007199254740991, description: '**numeric item identifier**' }),
          { description: '**array** of item identifiers to check' },
        ),
      ),
      leadFirstName: t.Optional(t.String({ description: '**first name** of the lead traveler' })),
      leadSurname: t.Optional(t.String({ description: '**surname** of the lead traveler' })),
      test: t.Optional(
        t.Boolean({
          description:
            '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only (recommended for testing)\n- `false`: (default)\n',
        }),
      ),
    },
    { description: '**note**: all items are optional, but at least one needs to be included' },
  ),
  bookingStatusResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Object(
          {
            bookingDate: t.Optional(t.String({ description: '**date**: of *this* booking' })),
            bookingStatus: t.Optional(BookingStatusItinerarySchema),
            distributorRef: t.Optional(
              t.String({
                description: '**alphanumeric identifer** of the distributor for *this* booking',
              }),
            ),
            itemSummaries: t.Optional(
              t.Array(
                t.Object({
                  bookingStatus: t.Optional(BookingStatusItemSchema),
                  distributorItemRef: t.Optional(
                    t.String({
                      description: '**partner-defined distributor item reference identifier**',
                    }),
                  ),
                  itemId: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                    }),
                  ),
                  itineraryId: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
                  ),
                  sortOrder: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: '**sort order** for *this* item',
                    }),
                  ),
                  travelDate: t.Optional(t.String({ description: '**date** of the booking' })),
                }),
                { description: '**array** of item summary objects' },
              ),
            ),
            itineraryId: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
            ),
            sortOrder: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: { $ref: '#/components/examples/product-example-1/value/data/pas' },
                description: '**sort order** for *this* response',
              }),
            ),
          },
          { description: '**object** containing booking status and details' },
        ),
      ),
    }),
  ]),
  bookingStatusItemsHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  bookingStatusItemsBody: t.Object(
    {
      bookingDateFrom: t.Optional(
        t.String({
          description:
            '**earliest date** for when the booking(s) in question were made (must be in the future)',
        }),
      ),
      bookingDateTo: t.Optional(
        t.String({
          description:
            '**latest date** for when the booking(s) in question were made (must be in the future)',
        }),
      ),
      distributorItemRefs: t.Optional(
        t.Array(t.String(), {
          description:
            "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
        }),
      ),
      distributorRefs: t.Optional(
        t.Array(t.String(), {
          description: '**array** of partner-defined distributor reference identifiers',
        }),
      ),
      itemIds: t.Optional(
        t.Array(
          t.Integer({ maximum: 9007199254740991, description: '**numeric item identifier**' }),
          {
            description:
              '**array** of booking-reference numbers to check\n\n `itemId` (booking-reference provided by Viator). For more information, see [Booking references](#section/Key-concepts/Booking-references)\n',
          },
        ),
      ),
      leadFirstName: t.Optional(t.String({ description: '**first name** of the lead traveler' })),
      leadSurname: t.Optional(t.String({ description: '**surname** of the lead traveler' })),
      test: t.Optional(
        t.Boolean({
          description:
            '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only\n- `false`: (default) make a *real* booking, not a test\n',
        }),
      ),
    },
    { description: '**note**: all items are optional, but at least one needs to be included' },
  ),
  bookingStatusItemsResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            bookingStatus: t.Optional(BookingStatusItemSchema),
            distributorItemRef: t.Optional(
              t.String({
                description: '**partner-defined distributor item reference identifier**',
              }),
            ),
            itemId: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
              }),
            ),
          }),
          {
            description: '**array** containing item ids and their associated booking status object',
          },
        ),
      ),
    }),
  ]),
  bookingVoucherQuery: t.Object({
    leadLastName: t.Optional(t.String()),
    itemId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    embeddedResources: t.Optional(t.Boolean({ example: false })),
    voucherKey: t.Optional(
      t.String({
        example:
          '3299307:93c7f36a56b18ba1068787ba7fb7988da5c8ad08db77604110141ff21498603e:600033670',
      }),
    ),
    fullHTML: t.Optional(t.Boolean()),
    mobileVoucher: t.Optional(t.Boolean()),
  }),
  bookingVoucherHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  bookingVoucherResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({ data: t.Optional(t.String({ description: '**HTML-formatted** voucher content' })) }),
  ]),
} as const

export type BookingModel = {
  [k in keyof typeof BookingModel]: UnwrapSchema<(typeof BookingModel)[k]>
}
