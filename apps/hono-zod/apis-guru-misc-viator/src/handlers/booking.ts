import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AgeBandIdSchema, BandIdSchema } from '../components'

export const bookingHandler = new Hono()
  .post(
    '/booking/availability',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator(
      'json',
      z.object({
        ageBands: z
          .array(
            z.object({
              bandId: AgeBandIdSchema.exactOptional(),
              count: z
                .int()
                .meta({ description: '**number of people** in *this* age band' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              '**array of objects** specifying the age bands by which to to filter search results',
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({
            description:
              '**currency code** for the currency in which to display tour grade pricing information',
          })
          .exactOptional(),
        month: z
          .string()
          .meta({
            description:
              '**month component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
          })
          .exactOptional(),
        productCode: z
          .string()
          .meta({
            description:
              '**unique alphanumeric identifier** of the product for which you wish to retrieve tour grade availability information',
          })
          .exactOptional(),
        year: z
          .string()
          .meta({
            description:
              '**year component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/availability/dates',
    sValidator('query', z.object({ productCode: z.string().exactOptional() })),
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/availability/tourgrades',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator(
      'json',
      z.object({
        ageBands: z
          .array(
            z.object({
              bandId: BandIdSchema.exactOptional(),
              count: z
                .int()
                .meta({
                  description: '**numeric count** of number of travelers in *this* age band',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: '**array** of ageBand objects' })
          .exactOptional(),
        bookingDate: z
          .string()
          .meta({
            description:
              '**date** to enquire about available tour grades for *this* product (must be in the future)',
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({
            description:
              '**currency code** for the currency in which to display pricing information',
          })
          .exactOptional(),
        productCode: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/availability/tourgrades/pricingmatrix',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator(
      'json',
      z.object({
        currencyCode: z
          .string()
          .meta({
            description: '**currency code** for the currency in which to display pricing details',
          })
          .exactOptional(),
        month: z
          .string()
          .meta({
            description:
              '**month of year** (as text) by which to filter results (must be in the future)',
          })
          .exactOptional(),
        productCode: z
          .string()
          .meta({
            description:
              '**alphanumeric identifier** of product about which to retrieve tour grade and pricing information',
          })
          .exactOptional(),
        year: z
          .string()
          .meta({
            description: '**year** (as text) by which to filter results (must be in the future)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/book',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator(
      'json',
      z.object({
        booker: z
          .object({
            cellPhone: z
              .string()
              .meta({
                description:
                  '**telephone number** of the lead traveler\n\n**Note**:\n\n  * Must be included to enable CLC communications\n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
              })
              .exactOptional(),
            cellPhoneCountryCode: z
              .string()
              .meta({
                description:
                  '**country code** for the telephone number of the lead traveler\n\n**Note**: \n\n  * Must be included to enable CLC communications. \n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
              })
              .exactOptional(),
            email: z
              .string()
              .meta({ description: '**email address** of the primary contact' })
              .exactOptional(),
            firstname: z.string().meta({ description: '**first name** of the primary contact\n' }),
            homePhone: z
              .string()
              .meta({ description: '**phone number** (home) of the primary contact' })
              .exactOptional(),
            surname: z.string().meta({ description: '**surname** of the primary contact' }),
            title: z
              .string()
              .meta({ description: '**title** of the primary contact' })
              .exactOptional(),
          })
          .meta({
            description:
              "**object** containing details about the primary contact (**note**: this contact needn't be a traveller)",
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({
            description:
              '**currency code** for the currency the booking will be submitted in (you will be billed in this currency)',
          })
          .exactOptional(),
        demo: z
          .boolean()
          .meta({
            description:
              '**specifier**: `true` if this is a *demo* booking only (demos do not send any notifications, are automatically confirmed and OnRequest products become freesale products. Default value is true. Production must have `demo` set to `false`.',
          })
          .exactOptional(),
        items: z
          .array(
            z.object({
              bookingQuestionAnswers: z
                .array(
                  z.object({
                    answer: z
                      .string()
                      .meta({
                        description:
                          '**answer** to the question for the `questionId` listed (recommended length for the answer is 500 characters)\n\n**Note**: To specify answers for each traveler, separate the values with a comma as in the per_person_booking_questions request example\n',
                      })
                      .exactOptional(),
                    questionId: z
                      .int()
                      .meta({
                        description:
                          '**numeric identifier** for the question (**note**: `questionId` can be retrieved from the [/product](#operation/product) service)',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    '**array** of objects containing booking questions and the answers provided for them for *this* product\n- If a booking question is available in the `bookingQuestions` array in the response from [/product](#operation/product) for *this* product, the matching `bookingQuestionAnswers` must be passed to *this* service. \n- If a product does not have any booking questions, you can omit the `bookingQuestionAnswers` array in your request. \n- Any invalid or unrequired booking-question answers that are passed to *this* service will be ignored (and, no exceptions will be raised) \n- You will need to include this array if [/product](#operation/product) returns any questions in the `bookingQuestions` array.\n',
                })
                .exactOptional(),
              hotelId: z
                .string()
                .meta({
                  description:
                    '**specifer** of the hotel\nIf [/product](#operation/product) returns `hotelPickup`: `true` and a list of hotels is available for *this* product in [/booking/hotels](#operation/bookingHotels), a `hotelId` must be captured (as per the hotel service id field); or, use an alternative `hotelId`, such as:\n \n - `"notBooked"`: the customer has not yet booked their hotel\n - `"notListed"`: the customer\'s hotel is not listed\n\n If the customer chooses one of these options, the product supplier may need to correspond with the user to find out their pick-up location. The best way to do this is by enabling [Closed-Loop-Communication (CLC)](#section/Merchant-APIs/Supplier-communications).\n',
                })
                .exactOptional(),
              languageOptionCode: z
                .string()
                .meta({
                  description:
                    '**specifier** of language service provided for this product that has been chosen for this booking (usually in the format langcode/Service eg en/SERVICE_GUIDE. If the product details service [/product](#operation/product) for the product returns a langService, this must be provided.)',
                })
                .exactOptional(),
              partnerItemDetail: z
                .object({
                  distributorItemRef: z
                    .string()
                    .meta({
                      description:
                        "**unique alphanumeric code** for the order ('itinerary') (merchant API partners must pass a `distributorItemRef` into the `partnerItemDetails` object for each item in *this* object\n- this code can be any alphanumeric string and is defined by the distributor\n",
                    })
                    .exactOptional(),
                })
                .meta({ description: '**object** containing partner details at a per-item level' })
                .exactOptional(),
              pickupPoint: z
                .string()
                .meta({
                  description:
                    "**details** about the hotel pick-up point (must be provided if the `hotelId` selected by the user is `'notListed'` or if no hotels are returned for *this* product in [/booking/hotels](#operation/bookingHotels) where `hotelPickup` is `true`.",
                })
                .exactOptional(),
              productCode: z
                .string()
                .meta({
                  description: '**unique alphanumeric identifier** of the product to be booked',
                })
                .exactOptional(),
              specialRequirements: z
                .string()
                .meta({
                  description:
                    '**text field** to capture any additional requirements for the booking, such as dietary requirements or if a wheelchair is required',
                })
                .exactOptional(),
              tourGradeCode: z
                .string()
                .meta({
                  description:
                    "**specifier** of the tour grade to be booked (if tour grades are supplied in [/product](#operation/product), you must allow the customer to select a tour grade code. If no tour grades are available for *this* product, set this to `'DEFAULT'`.)",
                })
                .exactOptional(),
              travelDate: z
                .string()
                .meta({ description: '**date** of travel for the item in format yyyy-mm-dd' })
                .exactOptional(),
              travellers: z
                .array(
                  z.object({
                    bandId: BandIdSchema.exactOptional(),
                    firstname: z
                      .string()
                      .meta({ description: '**first name** of *this* traveller' })
                      .exactOptional(),
                    leadTraveller: z
                      .boolean()
                      .meta({
                        description: '**indicator**: `true` if this traveler is the lead traveler',
                      })
                      .exactOptional(),
                    surname: z
                      .string()
                      .meta({ description: '**surname** of *this* traveler' })
                      .exactOptional(),
                    title: z
                      .string()
                      .meta({
                        description:
                          "**title** of the traveler (e.g `'Mr'`, `'Mrs'`, `'Ms'`, `'Miss'`, `'Mstr'`, `'Dr'`)",
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    '**array** of traveler names, details and whether they are the lead traveller',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: '**array** of items to be booked' })
          .exactOptional(),
        partnerDetail: z
          .object({
            distributorRef: z
              .string()
              .meta({
                description:
                  "**unique alphanumeric reference code** for the distributor\n- Merchant API partners must pass a `distributorRef` at the order (A.K.A. 'itinerary') level in the `partnerDetail` object. The `distributorRef` passed must be alphanumeric and unique to bookings made by the merchant.\n- Passing an existing `distributorRef`: If an existing `distributorRef` is passed, the booking with the matching `distributorRef` will be returned in the response and a new booking will not be made. The fields in the response are identical to the response for a new booking.\n",
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Applicable only for extra partner detail for either partner or merchant partner for sending partner specific information\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/calculateprice',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator(
      'json',
      z.object({
        currencyCode: z
          .string()
          .meta({
            description: '**currency code** for the currency in which to display pricing details',
          })
          .exactOptional(),
        items: z
          .array(
            z.object({
              productCode: z
                .string()
                .meta({
                  description:
                    '**unique alphanumeric identifier** of the product the total price for which you which to calculate',
                })
                .exactOptional(),
              tourGradeCode: z
                .string()
                .meta({
                  description:
                    '**alphanumeric identifier** for the tour grade for which to calculate the total price',
                })
                .exactOptional(),
              travelDate: z
                .string()
                .meta({
                  description:
                    '**date** for which to calculate the total price (must be in the future)',
                })
                .exactOptional(),
              travellers: z
                .array(z.object({ bandId: BandIdSchema.exactOptional() }))
                .meta({
                  description:
                    '**array of objects** detailing the age bands for which to calculate the total price',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: '**array** of travel detail objects' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/hotels',
    sValidator(
      'query',
      z.object({
        productCode: z.string().exactOptional(),
        destId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/mybookings',
    sValidator(
      'query',
      z.object({
        voucherKey: z.string().exactOptional(),
        email: z.string().exactOptional(),
        itineraryOrItemId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/pastbooking',
    sValidator(
      'query',
      z.object({
        voucherKey: z.string().exactOptional(),
        email: z.string().exactOptional(),
        itemId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/pricingmatrix',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator(
      'json',
      z.object({
        bookingDate: z
          .string()
          .meta({
            description:
              '**date** for which to retrieve pricing data  (must be in the future) (**note**: this is an optional parameter for normal products; if the date is *not* provided then the nearest available date is determined)',
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({
            description:
              '**currency code** of the currency in which to display pricing information',
          })
          .exactOptional(),
        productCode: z
          .string()
          .meta({
            description:
              '**unique alphanumeric identifier** of the product for which to retrieve the pricing matrix',
          })
          .exactOptional(),
        tourGradeCode: z
          .string()
          .meta({
            description:
              '**alphanumeric identifier** of the product tour grade for which to retrieve the pricing matrix',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/status',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator(
      'json',
      z
        .object({
          bookingDateFrom: z
            .string()
            .meta({ description: '**earliest date** for *this* booking (must be in the future)' })
            .exactOptional(),
          bookingDateTo: z
            .string()
            .meta({ description: '**latest date** for *this* booking (must be in the future)' })
            .exactOptional(),
          distributorItemRefs: z
            .array(z.string())
            .meta({
              description:
                "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
            })
            .exactOptional(),
          distributorRefs: z
            .array(z.string())
            .meta({ description: '**array** of partner-defined distributor reference identifiers' })
            .exactOptional(),
          itemIds: z
            .array(z.int().meta({ description: '**numeric item identifier**' }))
            .meta({ description: '**array** of item identifiers to check' })
            .exactOptional(),
          leadFirstName: z
            .string()
            .meta({ description: '**first name** of the lead traveler' })
            .exactOptional(),
          leadSurname: z
            .string()
            .meta({ description: '**surname** of the lead traveler' })
            .exactOptional(),
          test: z
            .boolean()
            .meta({
              description:
                '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only (recommended for testing)\n- `false`: (default)\n',
            })
            .exactOptional(),
        })
        .meta({
          description: '**note**: all items are optional, but at least one needs to be included',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/status/items',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator(
      'json',
      z
        .object({
          bookingDateFrom: z
            .string()
            .meta({
              description:
                '**earliest date** for when the booking(s) in question were made (must be in the future)',
            })
            .exactOptional(),
          bookingDateTo: z
            .string()
            .meta({
              description:
                '**latest date** for when the booking(s) in question were made (must be in the future)',
            })
            .exactOptional(),
          distributorItemRefs: z
            .array(z.string())
            .meta({
              description:
                "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
            })
            .exactOptional(),
          distributorRefs: z
            .array(z.string())
            .meta({ description: '**array** of partner-defined distributor reference identifiers' })
            .exactOptional(),
          itemIds: z
            .array(z.int().meta({ description: '**numeric item identifier**' }))
            .meta({
              description:
                '**array** of booking-reference numbers to check\n\n `itemId` (booking-reference provided by Viator). For more information, see [Booking references](#section/Key-concepts/Booking-references)\n',
            })
            .exactOptional(),
          leadFirstName: z
            .string()
            .meta({ description: '**first name** of the lead traveler' })
            .exactOptional(),
          leadSurname: z
            .string()
            .meta({ description: '**surname** of the lead traveler' })
            .exactOptional(),
          test: z
            .boolean()
            .meta({
              description:
                '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only\n- `false`: (default) make a *real* booking, not a test\n',
            })
            .exactOptional(),
        })
        .meta({
          description: '**note**: all items are optional, but at least one needs to be included',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/voucher',
    sValidator(
      'query',
      z.object({
        leadLastName: z.string().exactOptional(),
        itemId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        embeddedResources: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        voucherKey: z
          .string()
          .meta({
            examples: [
              '3299307:93c7f36a56b18ba1068787ba7fb7988da5c8ad08db77604110141ff21498603e:600033670',
            ],
          })
          .exactOptional(),
        fullHTML: z.stringbool().exactOptional(),
        mobileVoucher: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
