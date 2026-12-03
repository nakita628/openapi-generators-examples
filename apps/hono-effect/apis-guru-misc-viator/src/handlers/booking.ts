import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AgeBandIdSchema, BandIdSchema } from '../components'

export const bookingHandler = new Hono()
  .post(
    '/booking/availability',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ageBands: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                bandId: Schema.optionalKey(AgeBandIdSchema),
                count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '**number of people** in *this* age band',
                  }),
                ),
              }),
            ).annotate({
              description:
                '**array of objects** specifying the age bands by which to to filter search results',
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**currency code** for the currency in which to display tour grade pricing information',
            }),
          ),
          month: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**month component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
            }),
          ),
          productCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**unique alphanumeric identifier** of the product for which you wish to retrieve tour grade availability information',
            }),
          ),
          year: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**year component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/availability/dates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ productCode: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/availability/tourgrades',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ageBands: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                bandId: Schema.optionalKey(BandIdSchema),
                count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '**numeric count** of number of travelers in *this* age band',
                  }),
                ),
              }),
            ).annotate({ description: '**array** of ageBand objects' }),
          ),
          bookingDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**date** to enquire about available tour grades for *this* product (must be in the future)',
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**currency code** for the currency in which to display pricing information',
            }),
          ),
          productCode: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/availability/tourgrades/pricingmatrix',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: '**currency code** for the currency in which to display pricing details',
            }),
          ),
          month: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**month of year** (as text) by which to filter results (must be in the future)',
            }),
          ),
          productCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**alphanumeric identifier** of product about which to retrieve tour grade and pricing information',
            }),
          ),
          year: Schema.optionalKey(
            Schema.String.annotate({
              description: '**year** (as text) by which to filter results (must be in the future)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/book',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          booker: Schema.optionalKey(
            Schema.Struct({
              cellPhone: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '**telephone number** of the lead traveler\n\n**Note**:\n\n  * Must be included to enable CLC communications\n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
                }),
              ),
              cellPhoneCountryCode: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '**country code** for the telephone number of the lead traveler\n\n**Note**: \n\n  * Must be included to enable CLC communications. \n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
                }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({ description: '**email address** of the primary contact' }),
              ),
              firstname: Schema.String.annotate({
                description: '**first name** of the primary contact\n',
              }),
              homePhone: Schema.optionalKey(
                Schema.String.annotate({
                  description: '**phone number** (home) of the primary contact',
                }),
              ),
              surname: Schema.String.annotate({
                description: '**surname** of the primary contact',
              }),
              title: Schema.optionalKey(
                Schema.String.annotate({ description: '**title** of the primary contact' }),
              ),
            }).annotate({
              description:
                "**object** containing details about the primary contact (**note**: this contact needn't be a traveller)",
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**currency code** for the currency the booking will be submitted in (you will be billed in this currency)',
            }),
          ),
          demo: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**specifier**: `true` if this is a *demo* booking only (demos do not send any notifications, are automatically confirmed and OnRequest products become freesale products. Default value is true. Production must have `demo` set to `false`.',
            }),
          ),
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                bookingQuestionAnswers: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      answer: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            '**answer** to the question for the `questionId` listed (recommended length for the answer is 500 characters)\n\n**Note**: To specify answers for each traveler, separate the values with a comma as in the per_person_booking_questions request example\n',
                        }),
                      ),
                      questionId: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            '**numeric identifier** for the question (**note**: `questionId` can be retrieved from the [/product](#operation/product) service)',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      '**array** of objects containing booking questions and the answers provided for them for *this* product\n- If a booking question is available in the `bookingQuestions` array in the response from [/product](#operation/product) for *this* product, the matching `bookingQuestionAnswers` must be passed to *this* service. \n- If a product does not have any booking questions, you can omit the `bookingQuestionAnswers` array in your request. \n- Any invalid or unrequired booking-question answers that are passed to *this* service will be ignored (and, no exceptions will be raised) \n- You will need to include this array if [/product](#operation/product) returns any questions in the `bookingQuestions` array.\n',
                  }),
                ),
                hotelId: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      '**specifer** of the hotel\nIf [/product](#operation/product) returns `hotelPickup`: `true` and a list of hotels is available for *this* product in [/booking/hotels](#operation/bookingHotels), a `hotelId` must be captured (as per the hotel service id field); or, use an alternative `hotelId`, such as:\n \n - `"notBooked"`: the customer has not yet booked their hotel\n - `"notListed"`: the customer\'s hotel is not listed\n\n If the customer chooses one of these options, the product supplier may need to correspond with the user to find out their pick-up location. The best way to do this is by enabling [Closed-Loop-Communication (CLC)](#section/Merchant-APIs/Supplier-communications).\n',
                  }),
                ),
                languageOptionCode: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      '**specifier** of language service provided for this product that has been chosen for this booking (usually in the format langcode/Service eg en/SERVICE_GUIDE. If the product details service [/product](#operation/product) for the product returns a langService, this must be provided.)',
                  }),
                ),
                partnerItemDetail: Schema.optionalKey(
                  Schema.Struct({
                    distributorItemRef: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "**unique alphanumeric code** for the order ('itinerary') (merchant API partners must pass a `distributorItemRef` into the `partnerItemDetails` object for each item in *this* object\n- this code can be any alphanumeric string and is defined by the distributor\n",
                      }),
                    ),
                  }).annotate({
                    description: '**object** containing partner details at a per-item level',
                  }),
                ),
                pickupPoint: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "**details** about the hotel pick-up point (must be provided if the `hotelId` selected by the user is `'notListed'` or if no hotels are returned for *this* product in [/booking/hotels](#operation/bookingHotels) where `hotelPickup` is `true`.",
                  }),
                ),
                productCode: Schema.optionalKey(
                  Schema.String.annotate({
                    description: '**unique alphanumeric identifier** of the product to be booked',
                  }),
                ),
                specialRequirements: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      '**text field** to capture any additional requirements for the booking, such as dietary requirements or if a wheelchair is required',
                  }),
                ),
                tourGradeCode: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "**specifier** of the tour grade to be booked (if tour grades are supplied in [/product](#operation/product), you must allow the customer to select a tour grade code. If no tour grades are available for *this* product, set this to `'DEFAULT'`.)",
                  }),
                ),
                travelDate: Schema.optionalKey(
                  Schema.String.annotate({
                    description: '**date** of travel for the item in format yyyy-mm-dd',
                  }),
                ),
                travellers: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      bandId: Schema.optionalKey(BandIdSchema),
                      firstname: Schema.optionalKey(
                        Schema.String.annotate({
                          description: '**first name** of *this* traveller',
                        }),
                      ),
                      leadTraveller: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            '**indicator**: `true` if this traveler is the lead traveler',
                        }),
                      ),
                      surname: Schema.optionalKey(
                        Schema.String.annotate({ description: '**surname** of *this* traveler' }),
                      ),
                      title: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "**title** of the traveler (e.g `'Mr'`, `'Mrs'`, `'Ms'`, `'Miss'`, `'Mstr'`, `'Dr'`)",
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      '**array** of traveler names, details and whether they are the lead traveller',
                  }),
                ),
              }),
            ).annotate({ description: '**array** of items to be booked' }),
          ),
          partnerDetail: Schema.optionalKey(
            Schema.Struct({
              distributorRef: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "**unique alphanumeric reference code** for the distributor\n- Merchant API partners must pass a `distributorRef` at the order (A.K.A. 'itinerary') level in the `partnerDetail` object. The `distributorRef` passed must be alphanumeric and unique to bookings made by the merchant.\n- Passing an existing `distributorRef`: If an existing `distributorRef` is passed, the booking with the matching `distributorRef` will be returned in the response and a new booking will not be made. The fields in the response are identical to the response for a new booking.\n",
                }),
              ),
            }).annotate({
              description:
                'Applicable only for extra partner detail for either partner or merchant partner for sending partner specific information\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/calculateprice',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: '**currency code** for the currency in which to display pricing details',
            }),
          ),
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                productCode: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      '**unique alphanumeric identifier** of the product the total price for which you which to calculate',
                  }),
                ),
                tourGradeCode: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      '**alphanumeric identifier** for the tour grade for which to calculate the total price',
                  }),
                ),
                travelDate: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      '**date** for which to calculate the total price (must be in the future)',
                  }),
                ),
                travellers: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({ bandId: Schema.optionalKey(BandIdSchema) }),
                  ).annotate({
                    description:
                      '**array of objects** detailing the age bands for which to calculate the total price',
                  }),
                ),
              }),
            ).annotate({ description: '**array** of travel detail objects' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/hotels',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productCode: Schema.optionalKey(Schema.String),
          destId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/mybookings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voucherKey: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          itineraryOrItemId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/pastbooking',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voucherKey: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          itemId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/pricingmatrix',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**date** for which to retrieve pricing data  (must be in the future) (**note**: this is an optional parameter for normal products; if the date is *not* provided then the nearest available date is determined)',
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**currency code** of the currency in which to display pricing information',
            }),
          ),
          productCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**unique alphanumeric identifier** of the product for which to retrieve the pricing matrix',
            }),
          ),
          tourGradeCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**alphanumeric identifier** of the product tour grade for which to retrieve the pricing matrix',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/status',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingDateFrom: Schema.optionalKey(
            Schema.String.annotate({
              description: '**earliest date** for *this* booking (must be in the future)',
            }),
          ),
          bookingDateTo: Schema.optionalKey(
            Schema.String.annotate({
              description: '**latest date** for *this* booking (must be in the future)',
            }),
          ),
          distributorItemRefs: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
            }),
          ),
          distributorRefs: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: '**array** of partner-defined distributor reference identifiers',
            }),
          ),
          itemIds: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description: '**numeric item identifier**',
              }),
            ).annotate({ description: '**array** of item identifiers to check' }),
          ),
          leadFirstName: Schema.optionalKey(
            Schema.String.annotate({ description: '**first name** of the lead traveler' }),
          ),
          leadSurname: Schema.optionalKey(
            Schema.String.annotate({ description: '**surname** of the lead traveler' }),
          ),
          test: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only (recommended for testing)\n- `false`: (default)\n',
            }),
          ),
        }).annotate({
          description: '**note**: all items are optional, but at least one needs to be included',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/status/items',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingDateFrom: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**earliest date** for when the booking(s) in question were made (must be in the future)',
            }),
          ),
          bookingDateTo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**latest date** for when the booking(s) in question were made (must be in the future)',
            }),
          ),
          distributorItemRefs: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
            }),
          ),
          distributorRefs: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: '**array** of partner-defined distributor reference identifiers',
            }),
          ),
          itemIds: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description: '**numeric item identifier**',
              }),
            ).annotate({
              description:
                '**array** of booking-reference numbers to check\n\n `itemId` (booking-reference provided by Viator). For more information, see [Booking references](#section/Key-concepts/Booking-references)\n',
            }),
          ),
          leadFirstName: Schema.optionalKey(
            Schema.String.annotate({ description: '**first name** of the lead traveler' }),
          ),
          leadSurname: Schema.optionalKey(
            Schema.String.annotate({ description: '**surname** of the lead traveler' }),
          ),
          test: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only\n- `false`: (default) make a *real* booking, not a test\n',
            }),
          ),
        }).annotate({
          description: '**note**: all items are optional, but at least one needs to be included',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/voucher',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          leadLastName: Schema.optionalKey(Schema.String),
          itemId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          embeddedResources: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          voucherKey: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '3299307:93c7f36a56b18ba1068787ba7fb7988da5c8ad08db77604110141ff21498603e:600033670',
              ],
            }),
          ),
          fullHTML: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          mobileVoucher: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
