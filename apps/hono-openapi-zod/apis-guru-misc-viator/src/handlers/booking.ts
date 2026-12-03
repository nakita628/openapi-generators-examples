import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .object({
                        availability: z
                          .array(
                            z.object({
                              available: z
                                .boolean()
                                .meta({
                                  description:
                                    '**indicator** - `true` if *this* tour grade is available to book',
                                })
                                .exactOptional(),
                              bookingDate: z
                                .string()
                                .meta({
                                  description:
                                    '**date** on which *this* tour grade is available to be booked',
                                })
                                .exactOptional(),
                              currencyCode: z
                                .string()
                                .meta({
                                  description:
                                    '**currency code** of the currency in which product pricing is displayed',
                                })
                                .exactOptional(),
                              gradeCode: z
                                .string()
                                .meta({
                                  description: '**alphanumeric identifier** for *this* tour grade',
                                })
                                .exactOptional(),
                              merchantNetPrice: z
                                .number()
                                .meta({
                                  description:
                                    '**numeric merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              merchantNetPriceFormatted: z
                                .string()
                                .meta({
                                  description:
                                    '**currency-formatted merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              retailPrice: z
                                .number()
                                .meta({
                                  description:
                                    '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              retailPriceFormatted: z
                                .string()
                                .meta({
                                  description:
                                    '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              sortOrder: z
                                .int()
                                .meta({
                                  description:
                                    '**sort order** of this tour grade availability object',
                                })
                                .exactOptional(),
                              unavailableReason: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language explanation** as to why *this* tour grade is not available to be booked',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: '**array** of tour grade availability objects' })
                          .exactOptional(),
                        firstAvailableDate: z
                          .string()
                          .meta({
                            description:
                              '**first available date** (in plain text format) for the tour grade',
                          })
                          .exactOptional(),
                        lastAvailableDate: z
                          .string()
                          .meta({ description: '**last available date** for the tour grade' })
                          .exactOptional(),
                        productCode: z
                          .string()
                          .meta({
                            description:
                              '**unique alphanumeric identifer** of the product that was specified in the request',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          '**object** detailing available tourgrades for the specified age bands and date range for this product',
                      })
                      .exactOptional(),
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
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    validator(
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .record(z.string(), z.array(z.string()))
                      .meta({
                        description:
                          "**dictionary** of month identifiers (e.g., `'2018-12'`) to an array of days-of-the-month (text) specifying which days of the specified month *this* product is available to be booked\"\n- **Note**: see response sample for object structure\n",
                      })
                      .exactOptional(),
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
    validator('query', z.object({ productCode: z.string().exactOptional() })),
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .array(
                        z.object({
                          ageBands: z
                            .array(z.any())
                            .meta({
                              description:
                                '**array** of age band objects describing the age bands and respective passenger counts allowed to book *this* tour grade; `null` if `ageBandsRequired` is filled and `available` is `false`',
                            })
                            .exactOptional(),
                          ageBandsRequired: z
                            .array(
                              z.array(
                                z.object({
                                  bandId: BandIdSchema.exactOptional(),
                                  maximumCountRequired: z
                                    .int()
                                    .meta({
                                      description:
                                        '**maximum number** of passengers from *this* age band allowable for *this* tour grade',
                                    })
                                    .exactOptional(),
                                  minimumCountRequired: z
                                    .int()
                                    .meta({
                                      description:
                                        '**minimum number** of passengers from *this* age band required for *this* tour grade',
                                    })
                                    .exactOptional(),
                                }),
                              ),
                            )
                            .meta({
                              description:
                                '**array of arrays** of age band objects describing the traveler mixes eligible to book *this* tour grade; `null` if `ageBands` is filled and `available` is `true`\n- **note**: multiple objects; structure will depend on available tour grades – see response sample for an example, but the exact result you receive will differ\n',
                            })
                            .exactOptional(),
                          available: z
                            .boolean()
                            .meta({
                              description:
                                '**indicator** - `true` if this tour grade is available to be booked according to the traveler mix specified',
                            })
                            .exactOptional(),
                          bookingDate: z
                            .string()
                            .meta({ description: '**date** on which *this* tour grade operates' })
                            .exactOptional(),
                          currencyCode: z
                            .string()
                            .meta({
                              description:
                                "**currency code for the specified currency** (will be `'ERROR'` if `available` is `false`)",
                            })
                            .exactOptional(),
                          defaultLanguageCode: z
                            .string()
                            .meta({
                              description:
                                '**language code for standard langauge** for *this* product',
                            })
                            .exactOptional(),
                          gradeCode: z
                            .string()
                            .meta({
                              description: '**alphanumeric identifier** of *this* tour grade',
                            })
                            .exactOptional(),
                          gradeDepartureTime: z
                            .string()
                            .meta({ description: '**time** of *this* product' })
                            .exactOptional(),
                          gradeDescription: z
                            .string()
                            .meta({
                              description: '**natural-language description** of the tour grade',
                            })
                            .exactOptional(),
                          gradeTitle: z
                            .string()
                            .meta({ description: '**natural-language title** of the tour grade' })
                            .exactOptional(),
                          langServices: z
                            .object({})
                            .meta({
                              description:
                                '**object** detailing language services available for *this* product** (will be `null` if `available` is `false`)',
                            })
                            .exactOptional(),
                          merchantNetPrice: z
                            .number()
                            .meta({
                              description:
                                '**numeric merchant net rate** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            })
                            .exactOptional(),
                          merchantNetPriceFormatted: z
                            .string()
                            .meta({
                              description:
                                '**currency-formatted merchant net rate** for *this* tour grade\n**Note**: will be empty if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            })
                            .exactOptional(),
                          retailPrice: z
                            .number()
                            .meta({
                              description:
                                '**numeric suggested retail price** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            })
                            .exactOptional(),
                          retailPriceFormatted: z
                            .string()
                            .meta({
                              description:
                                "**currency-formatted suggested retail price** for *this* tour grade\n**Note**: (will be '' if `available` is `false`)\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
                            })
                            .exactOptional(),
                          sortOrder: z
                            .int()
                            .meta({
                              description:
                                '**sort order** for *this* tour grade availability object',
                            })
                            .exactOptional(),
                          unavailableReason: z
                            .string()
                            .meta({
                              description:
                                '**enum specifier of reason for product unavailability** (will be `null` if `available` is `true`)',
                            })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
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
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    validator(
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .object({
                        bookingMonth: z
                          .string()
                          .meta({
                            description: '**month of year** (as text) by which to filter results',
                          })
                          .exactOptional(),
                        dates: z
                          .array(
                            z.object({
                              bookingDate: z
                                .string()
                                .meta({ description: '**date** on which *this* product operates' })
                                .exactOptional(),
                              callForLastMinAvailability: z
                                .boolean()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              sortOrder: z
                                .int()
                                .meta({
                                  description:
                                    '**sort order** for *this* tour grade pricing object',
                                })
                                .exactOptional(),
                              tourGrades: z
                                .array(
                                  z.object({
                                    gradeCode: z
                                      .string()
                                      .meta({
                                        description:
                                          '**alphanumeric identifier** of the tour grade',
                                      })
                                      .exactOptional(),
                                    gradeTitle: z
                                      .string()
                                      .meta({ description: '**title of tour grade**' })
                                      .exactOptional(),
                                    pricingMatrix: z
                                      .array(
                                        z.object({
                                          ageBandPrices: z
                                            .array(
                                              z.object({
                                                bandId: BandIdSchema.exactOptional(),
                                                maximumCountRequired: z
                                                  .int()
                                                  .meta({
                                                    description:
                                                      '**maximum number** of participants allowed for *this* tour grade',
                                                  })
                                                  .exactOptional(),
                                                minimumCountRequired: z
                                                  .int()
                                                  .meta({
                                                    description:
                                                      '**minimum number** of participants required for *this* tour grade',
                                                  })
                                                  .exactOptional(),
                                                prices: z
                                                  .array(
                                                    z.object({
                                                      currencyCode: z
                                                        .string()
                                                        .meta({
                                                          description:
                                                            '**currency code** of the currency in which pricing details are displayed',
                                                        })
                                                        .exactOptional(),
                                                      merchantNetPrice: z
                                                        .number()
                                                        .meta({
                                                          description:
                                                            '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                        })
                                                        .exactOptional(),
                                                      merchantNetPriceFormatted: z
                                                        .string()
                                                        .meta({
                                                          description:
                                                            '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                        })
                                                        .exactOptional(),
                                                      minNoOfTravellersRequiredForPrice: z
                                                        .int()
                                                        .exactOptional(),
                                                      price: z
                                                        .number()
                                                        .meta({
                                                          description:
                                                            '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                        })
                                                        .exactOptional(),
                                                      priceFormatted: z
                                                        .string()
                                                        .meta({
                                                          description:
                                                            '**currency-formatted suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                          examples: ['799'],
                                                        })
                                                        .exactOptional(),
                                                      sortOrder: z
                                                        .int()
                                                        .meta({
                                                          description:
                                                            '**sort order** *this* pricing detail object',
                                                        })
                                                        .exactOptional(),
                                                    }),
                                                  )
                                                  .meta({
                                                    description:
                                                      '**array** of pricing detail objects',
                                                  })
                                                  .exactOptional(),
                                                sortOrder: z
                                                  .int()
                                                  .meta({
                                                    description:
                                                      '**sort order** for *this* tour grade',
                                                  })
                                                  .exactOptional(),
                                              }),
                                            )
                                            .meta({
                                              description:
                                                '**array** of pricing objects by age band',
                                            })
                                            .exactOptional(),
                                          bookingDate: z
                                            .string()
                                            .meta({
                                              description:
                                                '**date** on which *this* product operates',
                                            })
                                            .exactOptional(),
                                          pricingUnit: z
                                            .string()
                                            .meta({
                                              description:
                                                '**natural-language description** of the pricing mode\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
                                            })
                                            .exactOptional(),
                                          sortOrder: z
                                            .int()
                                            .meta({
                                              description:
                                                '**sort order** for *this* pricing object',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .meta({
                                        description:
                                          '**array of pricing objects** for *this* tour grade',
                                      })
                                      .exactOptional(),
                                    sortOrder: z
                                      .int()
                                      .meta({
                                        description:
                                          '**sort order** for *this* tour grade pricing object',
                                      })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({
                                  description:
                                    '**array** of tour grade pricing information objects',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              '**array of tour grade pricing objects** each detailing availability on a single day',
                          })
                          .exactOptional(),
                        pricingUnit: z
                          .string()
                          .meta({
                            description:
                              '**natural-language label** for the pricing terms of this tour grade\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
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
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    validator(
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .object({
                        bookerEmail: z
                          .string()
                          .meta({
                            description: '**email address** of the entity that made *this* booking',
                          })
                          .exactOptional(),
                        bookingDate: z
                          .string()
                          .meta({ description: '**date** of *this* booking' })
                          .exactOptional(),
                        bookingStatus: BookingStatusItinerarySchema.exactOptional(),
                        currencyCode: z
                          .string()
                          .meta({
                            description:
                              '**currency code** of the currency in which *this* booking was made',
                          })
                          .exactOptional(),
                        distributorRef: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        exchangeRate: z
                          .int()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        hasVoucher: z
                          .boolean()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        itemSummaries: z
                          .array(
                            z.object({
                              applePassSupported: z
                                .boolean()
                                .meta({ description: '' })
                                .exactOptional(),
                              barcodeOption: z
                                .string()
                                .meta({
                                  description:
                                    'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                                })
                                .exactOptional(),
                              barcodeType: z
                                .string()
                                .meta({
                                  description:
                                    '**alphanumeric code** specifying the type of barcode',
                                })
                                .exactOptional(),
                              bookingEngineId: BookingEngineIdResponseSchema.exactOptional(),
                              bookingStatus: BookingStatusItemSchema.exactOptional(),
                              currencyCode: z
                                .string()
                                .meta({
                                  description:
                                    '**currency code** for the currency in which pricing is displayed for *this* item',
                                })
                                .exactOptional(),
                              departsFrom: z
                                .string()
                                .meta({
                                  description:
                                    "**natural-language description** of *this* item's departure location",
                                })
                                .exactOptional(),
                              departurePoint: z
                                .string()
                                .meta({
                                  description:
                                    "**natural-language description** of *this* item's departure point",
                                })
                                .exactOptional(),
                              departurePointAddress: z
                                .string()
                                .meta({
                                  description:
                                    "**HTML-formatted address** of *this* item's departure point",
                                })
                                .exactOptional(),
                              departurePointDirections: z
                                .string()
                                .meta({
                                  description:
                                    "**natural-language description** of directions regarding *this* item's departure point",
                                })
                                .exactOptional(),
                              destId: z
                                .int()
                                .meta({
                                  description:
                                    '**unique numeric identifer** of the destination of *this* item',
                                })
                                .exactOptional(),
                              distributorItemRef: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              hoursConfirmed: z
                                .string()
                                .meta({
                                  description:
                                    'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                                })
                                .exactOptional(),
                              itemId: z
                                .int()
                                .meta({ description: '**numeric identifer** of *this* item' })
                                .exactOptional(),
                              itineraryId: z
                                .int()
                                .meta({ description: 'Ignore (Viator only)' })
                                .exactOptional(),
                              languageServicesCode: z
                                .string()
                                .meta({
                                  description:
                                    '**code** for the language that this product operates in',
                                })
                                .exactOptional(),
                              lastRetailPrice: z
                                .number()
                                .meta({
                                  description: '**numeric merchant net rate** of *this* item',
                                })
                                .exactOptional(),
                              lastRetailPriceFormatted: z
                                .string()
                                .meta({
                                  description:
                                    '**currency-formatted merchant net rate** of *this* item',
                                })
                                .exactOptional(),
                              leadTravellerFirstname: z
                                .string()
                                .meta({ description: '**first name** of the lead traveler' })
                                .exactOptional(),
                              leadTravellerSurname: z
                                .string()
                                .meta({ description: '**surname** of the lead traveler' })
                                .exactOptional(),
                              leadTravellerTitle: z
                                .string()
                                .meta({ description: "**title** of the lead traveler's name" })
                                .exactOptional(),
                              merchantCancellable: z
                                .boolean()
                                .meta({
                                  description:
                                    'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                                })
                                .exactOptional(),
                              merchantNetPrice: z
                                .number()
                                .meta({
                                  description:
                                    '**numeric merchant net rate** for *this* item"\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              merchantNetPriceFormatted: z
                                .string()
                                .meta({
                                  description:
                                    '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              merchantTermsAndConditions: z
                                .object({
                                  amountRefundable: z
                                    .string()
                                    .meta({
                                      description:
                                        '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                                    })
                                    .exactOptional(),
                                  cancellationFromTourDate: z
                                    .array(
                                      z.object({
                                        dayRangeMax: z
                                          .int()
                                          .meta({
                                            description:
                                              '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                          })
                                          .exactOptional(),
                                        dayRangeMin: z
                                          .int()
                                          .meta({
                                            description:
                                              '**number** of days prior to the tour start date that *this* policy window ends',
                                          })
                                          .exactOptional(),
                                        percentageRefundable: z
                                          .int()
                                          .meta({
                                            description:
                                              '**percentage** of total price refundable if cancelled within *this* time window',
                                          })
                                          .exactOptional(),
                                        policyEndTimestamp: z
                                          .int()
                                          .meta({
                                            description:
                                              '**Unix timestamp** giving the exact time the policy ends',
                                          })
                                          .exactOptional(),
                                        policyStartTimestamp: z
                                          .int()
                                          .meta({
                                            description:
                                              '**Unix timestamp** giving the exact time the policy commences',
                                          })
                                          .exactOptional(),
                                      }),
                                    )
                                    .meta({
                                      description: '**array** of cancellation policy objects',
                                    })
                                    .exactOptional(),
                                  termsAndConditions: z
                                    .string()
                                    .meta({
                                      description:
                                        '**natural-language description** of the terms and conditions for *this* product',
                                    })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              obfsId: z
                                .int()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              passbooks: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              pickupHotelId: z
                                .string()
                                .meta({ description: '**identifer** for the pick-up hotel' })
                                .exactOptional(),
                              pickupHotelName: z
                                .string()
                                .meta({
                                  description: '**natural-language name** of the pick-up hotel',
                                })
                                .exactOptional(),
                              price: z
                                .number()
                                .meta({
                                  description:
                                    '**numeric merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              priceFormatted: z
                                .string()
                                .meta({
                                  description:
                                    '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              priceUSD: z
                                .number()
                                .meta({ description: '**numeric merchant total price** in USD' })
                                .exactOptional(),
                              productCode: z
                                .string()
                                .meta({
                                  description:
                                    '**unique alphanumeric identifier** of *this* product',
                                })
                                .exactOptional(),
                              productPulledDown: z
                                .boolean()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              productTitle: z
                                .string()
                                .meta({
                                  description: '**natural-language title** of *this* product',
                                })
                                .exactOptional(),
                              productWidgetList: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              rulesApplied: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              savingAmount: SavingAmountSchema.exactOptional(),
                              savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
                              sortOrder: z
                                .int()
                                .meta({ description: '**sort order** of *this* item summary' })
                                .exactOptional(),
                              startingTime: z
                                .string()
                                .meta({ description: '**starting time** of this product' })
                                .exactOptional(),
                              supplierName: z
                                .string()
                                .meta({
                                  description:
                                    "**natural-language name** of *this* product's supplier",
                                })
                                .exactOptional(),
                              supplierPhoneNumber: z
                                .string()
                                .meta({
                                  description: "**telephone number** of *this* product's supplier",
                                })
                                .exactOptional(),
                              termsAndConditions: z
                                .object({})
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              tourGradeCode: z
                                .string()
                                .meta({ description: '**identifer** of *this* tour grade' })
                                .exactOptional(),
                              tourGradeDescription: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of *this* tour grade',
                                })
                                .exactOptional(),
                              travelDate: z
                                .string()
                                .meta({ description: '**date** of travel' })
                                .exactOptional(),
                              travellerAgeBands: z
                                .array(
                                  z.object({
                                    ageBandId: AgeBandIdSchema.exactOptional(),
                                    count: z
                                      .int()
                                      .meta({
                                        description:
                                          '**numeric** number of travelers in *this* age band',
                                      })
                                      .exactOptional(),
                                    description: z
                                      .string()
                                      .meta({
                                        description:
                                          '**natural-language description** (singular) of *this* age band',
                                      })
                                      .exactOptional(),
                                    pluralDescription: z
                                      .string()
                                      .meta({
                                        description:
                                          '**natural-language description** (plural) of *this* age band',
                                      })
                                      .exactOptional(),
                                    sortOrder: z
                                      .int()
                                      .meta({ description: '**sort order** for *this* age band' })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({
                                  description:
                                    '**array** of objects detailing the traveler age bands',
                                })
                                .exactOptional(),
                              voucherKey: z
                                .string()
                                .meta({
                                  description:
                                    'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                                })
                                .exactOptional(),
                              voucherOption: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              voucherRequirements: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of the requirements pertaining to this voucher',
                                })
                                .exactOptional(),
                              voucherURL: z
                                .string()
                                .meta({
                                  description:
                                    '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                                })
                                .exactOptional(),
                              vouchers: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: '**array** of item summaries' })
                          .exactOptional(),
                        itineraryId: z
                          .int()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        omniPreRuleList: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        paypalRedirectURL: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        rulesApplied: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        securityToken: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        sortOrder: z
                          .int()
                          .meta({ description: '**sort order** for *this* object' })
                          .exactOptional(),
                        totalPrice: z
                          .number()
                          .meta({
                            description:
                              '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          })
                          .exactOptional(),
                        totalPriceFormatted: z
                          .string()
                          .meta({
                            description:
                              '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          })
                          .exactOptional(),
                        totalPriceUSD: z
                          .number()
                          .meta({
                            description:
                              '**numeric merchant total price** of *this* booking in USD',
                          })
                          .exactOptional(),
                        userId: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        voucherKey: z
                          .string()
                          .meta({
                            description:
                              'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                          })
                          .exactOptional(),
                        voucherURL: z
                          .string()
                          .meta({
                            description:
                              '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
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
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    validator(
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .object({
                        currencyCode: z
                          .string()
                          .meta({
                            description:
                              '**specifier of the currency** in which pricing details are displayed',
                          })
                          .exactOptional(),
                        hasPromoCode: z
                          .boolean()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        itinerary: z
                          .object({
                            bookerEmail: z
                              .string()
                              .meta({ description: 'ignore (Viator only)' })
                              .exactOptional(),
                            bookingDate: z
                              .string()
                              .meta({ description: '**date** of *this* booking' })
                              .exactOptional(),
                            bookingStatus: BookingStatusItinerarySchema.exactOptional(),
                            currencyCode: z
                              .string()
                              .meta({
                                description:
                                  '**specifier** of the currency in which pricing details are displayed',
                              })
                              .exactOptional(),
                            distributorRef: z
                              .string()
                              .meta({ description: 'ignore (Viator only)' })
                              .exactOptional(),
                            exchangeRate: z
                              .int()
                              .meta({ description: 'ignore (Viator only)' })
                              .exactOptional(),
                            hasVoucher: z
                              .boolean()
                              .meta({ description: 'ignore (Viator only)' })
                              .exactOptional(),
                            itemSummaries: z
                              .array(
                                z.object({
                                  applePassSupported: z
                                    .boolean()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  barcodeOption: z
                                    .string()
                                    .meta({
                                      description:
                                        'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                                    })
                                    .exactOptional(),
                                  barcodeType: z
                                    .string()
                                    .meta({
                                      description: '**alphanumeric specifier** of the barcode type',
                                    })
                                    .exactOptional(),
                                  bookingEngineId: BookingEngineIdResponseSchema.exactOptional(),
                                  bookingStatus: BookingStatusItemSchema.exactOptional(),
                                  currencyCode: z
                                    .string()
                                    .meta({
                                      description:
                                        '**currency code** for the currency in which pricing details are displayed',
                                    })
                                    .exactOptional(),
                                  departsFrom: z
                                    .string()
                                    .meta({
                                      description:
                                        "**natural-language description** of *this* item's general departure location",
                                    })
                                    .exactOptional(),
                                  departurePoint: z
                                    .string()
                                    .meta({
                                      description:
                                        "**HTML-formatted description** of *this* product's departure location(s)",
                                    })
                                    .exactOptional(),
                                  departurePointAddress: z
                                    .string()
                                    .meta({
                                      description:
                                        "**HTML-formatted description** of *this* product's departure address",
                                    })
                                    .exactOptional(),
                                  departurePointDirections: z
                                    .string()
                                    .meta({
                                      description:
                                        "**HTML-formatted descriptive notes** about *this* product's departure location",
                                    })
                                    .exactOptional(),
                                  destId: z
                                    .int()
                                    .meta({
                                      description:
                                        '**unique numeric id** of the destination associated with *this* product',
                                    })
                                    .exactOptional(),
                                  distributorItemRef: z
                                    .string()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  hoursConfirmed: z
                                    .int()
                                    .meta({
                                      description:
                                        'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                                    })
                                    .exactOptional(),
                                  itemId: z
                                    .int()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  itineraryId: z
                                    .int()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  languageServicesLanguageCode: z
                                    .string()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  lastRetailPrice: z
                                    .number()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  lastRetailPriceFormatted: z
                                    .string()
                                    .meta({
                                      description:
                                        '**currency-formatted most recent retail price** for *this* item',
                                    })
                                    .exactOptional(),
                                  leadTravellerFirstname: z
                                    .string()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  leadTravellerSurname: z
                                    .string()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  leadTravellerTitle: z
                                    .string()
                                    .meta({ description: "**title** of the lead traveler's name" })
                                    .exactOptional(),
                                  merchantCancellable: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                                    })
                                    .exactOptional(),
                                  merchantNetPrice: z
                                    .number()
                                    .meta({
                                      description:
                                        '**numeric merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    })
                                    .exactOptional(),
                                  merchantNetPriceFormatted: z
                                    .string()
                                    .meta({
                                      description:
                                        '**currency-formatted merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    })
                                    .exactOptional(),
                                  obfsId: z
                                    .int()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  passbooks: z
                                    .string()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  pickupHotelId: z
                                    .int()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  pickupHotelName: z
                                    .string()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  price: z
                                    .number()
                                    .meta({
                                      description:
                                        '**numeric suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                                    })
                                    .exactOptional(),
                                  priceFormatted: z
                                    .string()
                                    .meta({
                                      description:
                                        '**currency-formatted suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    })
                                    .exactOptional(),
                                  priceUSD: z
                                    .number()
                                    .meta({
                                      description: '**numeric price of *this* product** in USD',
                                    })
                                    .exactOptional(),
                                  productCode: z
                                    .string()
                                    .meta({
                                      description:
                                        '**unique alphanumeric identifier** of *this* product',
                                    })
                                    .exactOptional(),
                                  productPulledDown: z
                                    .boolean()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  productTitle: z
                                    .string()
                                    .meta({
                                      description: '**natural-language title** of *this* product',
                                    })
                                    .exactOptional(),
                                  productWidgetList: z
                                    .string()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  rulesApplied: z
                                    .array(z.string())
                                    .meta({
                                      description: '**array** of rules applied to *this* item',
                                    })
                                    .exactOptional(),
                                  savingAmount: SavingAmountSchema.exactOptional(),
                                  savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
                                  sortOrder: z
                                    .int()
                                    .meta({ description: '**sort-order** of *this* item summary' })
                                    .exactOptional(),
                                  startingTime: z
                                    .string()
                                    .meta({
                                      description:
                                        "**starting time** of the tour in the supplier's local time zone",
                                    })
                                    .exactOptional(),
                                  supplierName: z
                                    .string()
                                    .meta({
                                      description:
                                        "**natural-language name** of *this* product's supplier",
                                    })
                                    .exactOptional(),
                                  supplierPhoneNumber: z
                                    .string()
                                    .meta({ description: '**telephone number** of the supplier' })
                                    .exactOptional(),
                                  termsAndConditions: z
                                    .string()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  tourGradeCode: z
                                    .string()
                                    .meta({
                                      description: '**alphanumeric specifier** of the tour grade',
                                    })
                                    .exactOptional(),
                                  tourGradeDescription: z
                                    .string()
                                    .meta({
                                      description:
                                        "**natural-language description** of *this* item's tour grade",
                                    })
                                    .exactOptional(),
                                  travelDate: z
                                    .string()
                                    .meta({
                                      description:
                                        "**date** on which *this* product will operate (in the supplier's local time zone)",
                                    })
                                    .exactOptional(),
                                  travellerAgeBands: z
                                    .array(
                                      z.object({
                                        ageBandId: AgeBandIdSchema.exactOptional(),
                                        count: z
                                          .int()
                                          .meta({
                                            description: '**number of travelers in *this* age band',
                                          })
                                          .exactOptional(),
                                        description: z
                                          .string()
                                          .meta({
                                            description:
                                              '**natural-language** description (singular) of *this* age band',
                                          })
                                          .exactOptional(),
                                        pluralDescription: z
                                          .string()
                                          .meta({
                                            description:
                                              '**natural-language** description (plural) of *this* age band',
                                          })
                                          .exactOptional(),
                                        sortOrder: z
                                          .int()
                                          .meta({
                                            description: '**sort order** for *this* age band',
                                          })
                                          .exactOptional(),
                                      }),
                                    )
                                    .meta({ description: '**array** of age-band objects' })
                                    .exactOptional(),
                                  voucherKey: z
                                    .string()
                                    .meta({
                                      description:
                                        'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                                    })
                                    .exactOptional(),
                                  voucherOption: z
                                    .string()
                                    .meta({
                                      description:
                                        '**alphanumeric specifier** of the relevant voucher option',
                                    })
                                    .exactOptional(),
                                  voucherRequirements: z
                                    .string()
                                    .meta({
                                      description:
                                        '**natural-language description** of the voucher requirements for this tour (**note:** Should agree with value in `voucherOption` field)',
                                    })
                                    .exactOptional(),
                                  voucherURL: z
                                    .string()
                                    .meta({
                                      description:
                                        '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                                    })
                                    .exactOptional(),
                                  vouchers: z
                                    .string()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                }),
                              )
                              .meta({ description: '**array** of item summaries' })
                              .exactOptional(),
                            itineraryId: z
                              .int()
                              .meta({ description: '**numeric identifier** for *this* order' })
                              .exactOptional(),
                            omniPreRuleList: z
                              .int()
                              .meta({ description: 'ignore (Viator only)' })
                              .exactOptional(),
                            paypalRedirectURL: z
                              .string()
                              .meta({ description: 'ignore (Viator only)' })
                              .exactOptional(),
                            rulesApplied: z
                              .array(z.string())
                              .meta({ description: 'ignore (Viator only)' })
                              .exactOptional(),
                            securityToken: z
                              .string()
                              .meta({ description: 'ignore (Viator only)' })
                              .exactOptional(),
                            sortOrder: z
                              .int()
                              .meta({ description: '**sort order** for *this* itinerary' })
                              .exactOptional(),
                            totalPrice: z
                              .number()
                              .meta({
                                description:
                                  '**numeric total price (total)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                              })
                              .exactOptional(),
                            totalPriceFormatted: z
                              .string()
                              .meta({
                                description:
                                  '**currency-formatted total price (including transaction fee)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                              })
                              .exactOptional(),
                            totalPriceUSD: z
                              .number()
                              .meta({
                                description: '**numeric total price** of *this* order in USD',
                              })
                              .exactOptional(),
                            userId: z
                              .int()
                              .meta({ description: 'ignore (Viator only)' })
                              .exactOptional(),
                            voucherKey: z
                              .string()
                              .meta({
                                description:
                                  'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                              })
                              .exactOptional(),
                            voucherURL: z
                              .string()
                              .meta({
                                description:
                                  '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: '**summary results** for all itinerary items' })
                          .exactOptional(),
                        itineraryFromPrice: z
                          .number()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        itineraryFromPriceFormatted: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        itineraryNewPrice: z
                          .number()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        itineraryNewPriceFormatted: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        itinerarySaving: z
                          .int()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        itinerarySavingFormatted: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        paymentGatewayInfo: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        promoCode: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        promoCodeExpired: z
                          .boolean()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        promoCodeValid: z
                          .boolean()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        rulesApplied: z
                          .array(z.string())
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                      })
                      .exactOptional(),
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
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    validator(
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .array(
                        z.object({
                          address: z
                            .string()
                            .meta({
                              description: '**natural-language address** of hotel pick-up point',
                            })
                            .exactOptional(),
                          brand: z
                            .string()
                            .meta({ description: 'ignore (Viator only)' })
                            .exactOptional(),
                          city: z
                            .string()
                            .meta({
                              description:
                                '**natural-language name** of the destination that *this* hotel pick-up point pertains to',
                            })
                            .exactOptional(),
                          destinationId: z
                            .int()
                            .meta({
                              description:
                                '**unique numeric identifer** of the destination that *this* hotel pick-up point pertains to',
                            })
                            .exactOptional(),
                          hotelString: z
                            .string()
                            .meta({ description: 'ignore (Viator only)' })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({ description: '**identifier** of *this* hotel pick-up point`' })
                            .exactOptional(),
                          latitude: z
                            .number()
                            .meta({
                              description:
                                "**numeric latitude component** of *this* hotel pick-up point's geolocation",
                            })
                            .exactOptional(),
                          longitude: z
                            .number()
                            .meta({
                              description:
                                "**numeric longitude component** of *this* hotel pick-up point's geolocation",
                            })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({
                              description: '**natural-language name** of hotel pick-up point',
                            })
                            .exactOptional(),
                          notes: z
                            .string()
                            .meta({
                              description:
                                '**natural-language notes** about *this* hotel pick-up point',
                            })
                            .exactOptional(),
                          phone: z
                            .string()
                            .meta({ description: '**phone number** of *this* hotel pick-up point' })
                            .exactOptional(),
                          postcode: z
                            .string()
                            .meta({ description: '**post code** of *this* hotel pick-up point' })
                            .exactOptional(),
                          productCodes: z
                            .array(z.string())
                            .meta({
                              description:
                                '**array** of product codes pertaining to *this* hotel pick-up point',
                            })
                            .exactOptional(),
                          sortOrder: z
                            .int()
                            .meta({ description: '**sort-order** of *this* hotel pick-up point' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: '**array** of hotel pick-up objects' })
                      .exactOptional(),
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
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .object({
                        bookerEmail: z
                          .string()
                          .meta({
                            description: '**email address** of the entity that booked the tour',
                          })
                          .exactOptional(),
                        bookingDate: z
                          .string()
                          .meta({ description: '**date** on which the booking was made' })
                          .exactOptional(),
                        bookingStatus: BookingStatusItinerarySchema.exactOptional(),
                        currencyCode: z
                          .string()
                          .meta({
                            description:
                              '**currency code** for the currency in which pricing is displayed',
                          })
                          .exactOptional(),
                        distributorRef: z
                          .string()
                          .meta({ description: '**reference code** for the distributor' })
                          .exactOptional(),
                        exchangeRate: z
                          .int()
                          .meta({ description: '**exchange rate** applied to the pricing' })
                          .exactOptional(),
                        hasVoucher: z
                          .boolean()
                          .meta({ description: '**indicator**: `true` if a voucher exists' })
                          .exactOptional(),
                        itemSummaries: z
                          .array(
                            z.object({
                              barcodeOption: z
                                .string()
                                .meta({
                                  description:
                                    'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                                })
                                .exactOptional(),
                              barcodeType: z
                                .string()
                                .meta({
                                  description:
                                    '**alphanumeric code** specifying the type of barcode',
                                })
                                .exactOptional(),
                              bookingEngineId: BookingEngineIdResponseSchema.exactOptional(),
                              bookingStatus: BookingStatusItemSchema.exactOptional(),
                              currencyCode: z
                                .string()
                                .meta({
                                  description:
                                    '**currency code** for the currency in which pricing is displayed',
                                })
                                .exactOptional(),
                              departsFrom: z
                                .string()
                                .meta({
                                  description:
                                    "**natural-language description** of *this* item's departure location",
                                })
                                .exactOptional(),
                              departurePoint: z
                                .string()
                                .meta({
                                  description:
                                    "**natural-language description** of the product's departure point",
                                })
                                .exactOptional(),
                              departurePointAddress: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language address** of the departure point for the product',
                                })
                                .exactOptional(),
                              departurePointDirections: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of how to access the departure point for the product',
                                })
                                .exactOptional(),
                              destId: z
                                .int()
                                .meta({
                                  description:
                                    '**unique numeric identifier** of the destination in which the product operates',
                                })
                                .exactOptional(),
                              distributorItemRef: z
                                .string()
                                .meta({
                                  description:
                                    '**alphanumeric reference code** of the distributor item',
                                })
                                .exactOptional(),
                              hoursConfirmed: z
                                .int()
                                .meta({
                                  description:
                                    'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                                })
                                .exactOptional(),
                              itemId: z
                                .string()
                                .meta({
                                  description:
                                    'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                                })
                                .exactOptional(),
                              itineraryId: z
                                .int()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              languageServicesLanguageCode: z
                                .string()
                                .meta({
                                  description:
                                    '**language code** for the language that the product operates in',
                                })
                                .exactOptional(),
                              lastRetailPrice: z
                                .number()
                                .meta({
                                  description:
                                    '**currency-formatted merchant net rate** of *this* item',
                                })
                                .exactOptional(),
                              lastRetailPriceFormatted: z
                                .string()
                                .meta({
                                  description: '**currency-formatted retail price** of *this* item',
                                })
                                .exactOptional(),
                              leadTravellerFirstname: z
                                .string()
                                .meta({ description: '**first name** of the lead traveler' })
                                .exactOptional(),
                              leadTravellerSurname: z
                                .string()
                                .meta({ description: '**surname** of the lead traveler' })
                                .exactOptional(),
                              leadTravellerTitle: z
                                .string()
                                .meta({ description: "**title** of the lead traveler's name" })
                                .exactOptional(),
                              merchantCancellable: z
                                .boolean()
                                .meta({
                                  description:
                                    'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                                })
                                .exactOptional(),
                              merchantNetPrice: z
                                .number()
                                .meta({
                                  description:
                                    '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              merchantNetPriceFormatted: z
                                .string()
                                .meta({
                                  description:
                                    '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              merchantTermsAndConditions: z
                                .object({
                                  amountRefundable: z
                                    .string()
                                    .meta({
                                      description:
                                        '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                                    })
                                    .exactOptional(),
                                  cancellationFromTourDate: z
                                    .array(
                                      z.object({
                                        dayRangeMax: z
                                          .int()
                                          .meta({
                                            description:
                                              '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                          })
                                          .exactOptional(),
                                        dayRangeMin: z
                                          .int()
                                          .meta({
                                            description:
                                              '**number** of days prior to the tour start date that *this* policy window ends',
                                          })
                                          .exactOptional(),
                                        percentageRefundable: z
                                          .int()
                                          .meta({
                                            description:
                                              '**percentage** of total price refundable if cancelled within *this* time window',
                                          })
                                          .exactOptional(),
                                        policyEndTimestamp: z
                                          .int()
                                          .meta({
                                            description:
                                              '**Unix timestamp** giving the exact time the policy ends',
                                          })
                                          .exactOptional(),
                                        policyStartTimestamp: z
                                          .int()
                                          .meta({
                                            description:
                                              '**Unix timestamp** giving the exact time the policy commences',
                                          })
                                          .exactOptional(),
                                      }),
                                    )
                                    .meta({
                                      description: '**array** of cancellation policy objects',
                                    })
                                    .exactOptional(),
                                  termsAndConditions: z
                                    .string()
                                    .meta({
                                      description:
                                        '**natural-language description** of the terms and conditions for *this* product',
                                    })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              obfsId: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              passbooks: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              price: z
                                .number()
                                .meta({
                                  description:
                                    '**numeric merchant total price** of the product that was booked\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              priceFormatted: z
                                .string()
                                .meta({
                                  description:
                                    '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              priceUSD: z.number().exactOptional(),
                              productCode: z
                                .string()
                                .meta({
                                  description:
                                    '**unique alphanumeric identifier** of the product that was booked',
                                })
                                .exactOptional(),
                              productPulledDown: z.boolean().exactOptional(),
                              productTitle: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of the product that was booked',
                                })
                                .exactOptional(),
                              productWidgetList: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              rulesApplied: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              savingAmount: SavingAmountSchema.exactOptional(),
                              savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
                              sortOrder: z
                                .int()
                                .meta({ description: '**sort order** of *this* item summary' })
                                .exactOptional(),
                              termsAndConditions: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              tourGradeCode: z
                                .string()
                                .meta({
                                  description:
                                    '**alphanumeric identifier** of the tour grade of the product that was booked',
                                })
                                .exactOptional(),
                              tourGradeDescription: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of *this* tour grade',
                                })
                                .exactOptional(),
                              travelDate: z
                                .string()
                                .meta({
                                  description: '**date** of travel for the product that was booked',
                                })
                                .exactOptional(),
                              travellerAgeBands: z
                                .array(
                                  z.object({
                                    ageBandId: AgeBandIdSchema.exactOptional(),
                                    count: z
                                      .int()
                                      .meta({
                                        description: '**number** of travelers in *this* age band',
                                      })
                                      .exactOptional(),
                                    description: z
                                      .string()
                                      .meta({
                                        description:
                                          '**natural-language description** (singular) of *this* age band',
                                      })
                                      .exactOptional(),
                                    pluralDescription: z
                                      .string()
                                      .meta({
                                        description:
                                          '**natural-language description** (plural) of *this* age band',
                                      })
                                      .exactOptional(),
                                    sortOrder: z
                                      .int()
                                      .meta({ description: '**sort order** for *this* age band' })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: '**array** of age band objects' })
                                .exactOptional(),
                              voucherKey: z
                                .string()
                                .meta({
                                  description:
                                    'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                                })
                                .exactOptional(),
                              voucherOption: z
                                .string()
                                .meta({
                                  description:
                                    '**specifier** of the rules pertaining to the use of the voucher',
                                })
                                .exactOptional(),
                              voucherRequirements: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of the requirements for using the voucher',
                                })
                                .exactOptional(),
                              voucherURL: z
                                .string()
                                .meta({
                                  description:
                                    '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                                })
                                .exactOptional(),
                              vouchers: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: '**array** of item summary objects' })
                          .exactOptional(),
                        itineraryId: z
                          .int()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        rulesApplied: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        sortOrder: z
                          .int()
                          .meta({ description: '**sort order** for the booking object' })
                          .exactOptional(),
                        totalPrice: z
                          .number()
                          .meta({
                            description:
                              '**numeric merchant total price** for *this* booking\nFor more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          })
                          .exactOptional(),
                        totalPriceFormatted: z
                          .string()
                          .meta({
                            description:
                              '**currency-formatted merchant total price** of *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          })
                          .exactOptional(),
                        totalPriceUSD: z
                          .number()
                          .meta({
                            description: '**numeric merchant total price** of this booking in USD',
                          })
                          .exactOptional(),
                        userId: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        voucherKey: z
                          .string()
                          .meta({
                            description:
                              'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                          })
                          .exactOptional(),
                        voucherURL: z
                          .string()
                          .meta({
                            description:
                              '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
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
      z.object({
        voucherKey: z.string().exactOptional(),
        email: z.string().exactOptional(),
        itineraryOrItemId: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .object({
                        bookerEmail: z
                          .string()
                          .meta({
                            description: '**email address** of the entity that booked the tour',
                          })
                          .exactOptional(),
                        bookingDate: z
                          .string()
                          .meta({ description: '**date** on which the booking was made' })
                          .exactOptional(),
                        bookingStatus: BookingStatusItinerarySchema.exactOptional(),
                        currencyCode: z
                          .string()
                          .meta({
                            description:
                              '**currency code** for the currency in which pricing is displayed',
                          })
                          .exactOptional(),
                        distributorRef: z
                          .string()
                          .meta({ description: '**reference code** for the distributor' })
                          .exactOptional(),
                        exchangeRate: z
                          .int()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        hasVoucher: z
                          .boolean()
                          .meta({ description: '**indicator**: `true` if a voucher exists' })
                          .exactOptional(),
                        itemSummaries: z
                          .array(
                            z.object({
                              barcodeOption: z
                                .string()
                                .meta({
                                  description:
                                    'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                                })
                                .exactOptional(),
                              barcodeType: z
                                .string()
                                .meta({
                                  description:
                                    '**alphanumeric code** specifying the type of barcode',
                                })
                                .exactOptional(),
                              bookingEngineId: BookingEngineIdResponseSchema.exactOptional(),
                              bookingStatus: BookingStatusItemSchema.exactOptional(),
                              currencyCode: z
                                .string()
                                .meta({
                                  description:
                                    '**currency code** for the currency in which pricing is displayed',
                                })
                                .exactOptional(),
                              departsFrom: z
                                .string()
                                .meta({
                                  description:
                                    "**natural-language description** of *this* item's departure location",
                                })
                                .exactOptional(),
                              departurePoint: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of the product departure point',
                                })
                                .exactOptional(),
                              departurePointAddress: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language address** of the departure point for the product',
                                })
                                .exactOptional(),
                              departurePointDirections: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of how to access the departure point for the product',
                                })
                                .exactOptional(),
                              destId: z
                                .int()
                                .meta({
                                  description:
                                    '**unique numeric identifier** of the destination in which the product operates',
                                })
                                .exactOptional(),
                              distributorItemRef: z
                                .string()
                                .meta({
                                  description:
                                    '**alphanumeric reference code** of the distributor item',
                                })
                                .exactOptional(),
                              hoursConfirmed: z
                                .int()
                                .meta({
                                  description:
                                    'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                                })
                                .exactOptional(),
                              itemId: z
                                .string()
                                .meta({
                                  description:
                                    'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                                })
                                .exactOptional(),
                              itineraryId: z
                                .int()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              languageServicesLanguageCode: z
                                .string()
                                .meta({
                                  description:
                                    '**language code** for the language that the product operates in',
                                })
                                .exactOptional(),
                              lastRetailPrice: z
                                .number()
                                .meta({
                                  description: '**numeric last retail price** of *this* item',
                                })
                                .exactOptional(),
                              lastRetailPriceFormatted: z
                                .string()
                                .meta({
                                  description: '**currency-formatted retail price** of *this* item',
                                })
                                .exactOptional(),
                              leadTravellerFirstname: z
                                .string()
                                .meta({ description: '**first name** of the lead traveler' })
                                .exactOptional(),
                              leadTravellerSurname: z
                                .string()
                                .meta({ description: '**surname** of the lead traveler' })
                                .exactOptional(),
                              leadTravellerTitle: z
                                .string()
                                .meta({ description: "**title** of the lead traveler's name" })
                                .exactOptional(),
                              merchantCancellable: z
                                .boolean()
                                .meta({
                                  description:
                                    'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                                })
                                .exactOptional(),
                              merchantNetPrice: z
                                .number()
                                .meta({
                                  description:
                                    '**numeric merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              merchantNetPriceFormatted: z
                                .string()
                                .meta({
                                  description:
                                    '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              merchantTermsAndConditions: z
                                .object({
                                  amountRefundable: z
                                    .string()
                                    .meta({
                                      description:
                                        '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                                    })
                                    .exactOptional(),
                                  cancellationFromTourDate: z
                                    .array(
                                      z.object({
                                        dayRangeMax: z
                                          .int()
                                          .meta({
                                            description:
                                              '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                          })
                                          .exactOptional(),
                                        dayRangeMin: z
                                          .int()
                                          .meta({
                                            description:
                                              '**number** of days prior to the tour start date that *this* policy window ends',
                                          })
                                          .exactOptional(),
                                        percentageRefundable: z
                                          .int()
                                          .meta({
                                            description:
                                              '**percentage** of total price refundable if cancelled within *this* time window',
                                          })
                                          .exactOptional(),
                                        policyEndTimestamp: z
                                          .int()
                                          .meta({
                                            description:
                                              '**Unix timestamp** giving the exact time the policy ends',
                                          })
                                          .exactOptional(),
                                        policyStartTimestamp: z
                                          .int()
                                          .meta({
                                            description:
                                              '**Unix timestamp** giving the exact time the policy commences',
                                          })
                                          .exactOptional(),
                                      }),
                                    )
                                    .meta({
                                      description: '**array** of cancellation policy objects',
                                    })
                                    .exactOptional(),
                                  termsAndConditions: z
                                    .string()
                                    .meta({
                                      description:
                                        '**natural-language description** of the terms and conditions for *this* product',
                                    })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              obfsId: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              passbooks: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              price: z
                                .number()
                                .meta({
                                  description:
                                    '**numeric merchant total price** for the booked product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              priceFormatted: z
                                .string()
                                .meta({
                                  description:
                                    '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              priceUSD: z
                                .number()
                                .meta({
                                  description:
                                    '**numeric merchant total price** of the item in USD',
                                })
                                .exactOptional(),
                              productCode: z
                                .string()
                                .meta({
                                  description:
                                    '**unique alphanumeric identifier** of the product that was booked',
                                })
                                .exactOptional(),
                              productPulledDown: z
                                .boolean()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              productTitle: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of the product that was booked',
                                })
                                .exactOptional(),
                              productWidgetList: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              rulesApplied: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              savingAmount: SavingAmountSchema.exactOptional(),
                              savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
                              sortOrder: z.int().exactOptional(),
                              termsAndConditions: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              tourGradeCode: z
                                .string()
                                .meta({
                                  description:
                                    '**alphanumeric identifier** of the tour grade of the product that was booked',
                                })
                                .exactOptional(),
                              tourGradeDescription: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of *this* tour grade',
                                })
                                .exactOptional(),
                              travelDate: z
                                .string()
                                .meta({
                                  description: '**date** of travel for the product that was booked',
                                })
                                .exactOptional(),
                              travellerAgeBands: z
                                .array(
                                  z.object({
                                    ageBandId: AgeBandIdSchema.exactOptional(),
                                    count: z
                                      .int()
                                      .meta({
                                        description: '**number** of travelers in *this* age band',
                                      })
                                      .exactOptional(),
                                    description: z
                                      .string()
                                      .meta({
                                        description:
                                          '**natural-language description** (singular) of *this* age band',
                                      })
                                      .exactOptional(),
                                    pluralDescription: z
                                      .string()
                                      .meta({
                                        description:
                                          '**natural-language description** (plural) of *this* age band',
                                      })
                                      .exactOptional(),
                                    sortOrder: z
                                      .int()
                                      .meta({ description: '**sort order** for *this* age band' })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: '**array** of age band objects' })
                                .exactOptional(),
                              voucherKey: z
                                .string()
                                .meta({
                                  description:
                                    'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                                })
                                .exactOptional(),
                              voucherOption: z
                                .string()
                                .meta({
                                  description:
                                    '**specifier** of the rules pertaining to the use of the voucher',
                                })
                                .exactOptional(),
                              voucherRequirements: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of the requirements for using the voucher',
                                })
                                .exactOptional(),
                              voucherURL: z
                                .string()
                                .meta({
                                  description:
                                    '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                                })
                                .exactOptional(),
                              vouchers: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: '**array** of item summary objects' })
                          .exactOptional(),
                        itineraryId: z
                          .int()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        rulesApplied: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        sortOrder: z
                          .int()
                          .meta({ description: '**sort order** for *this* result' })
                          .exactOptional(),
                        totalPrice: z
                          .number()
                          .meta({
                            description:
                              '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          })
                          .exactOptional(),
                        totalPriceFormatted: z
                          .string()
                          .meta({
                            description:
                              '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          })
                          .exactOptional(),
                        totalPriceUSD: z
                          .number()
                          .meta({
                            description: '**numeric merchant total price** of this booking in USD',
                          })
                          .exactOptional(),
                        userId: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        voucherKey: z
                          .string()
                          .meta({
                            description:
                              'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                          })
                          .exactOptional(),
                        voucherURL: z
                          .string()
                          .meta({
                            description:
                              '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: '**object** containing pricing matrix information' })
                      .exactOptional(),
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
    validator(
      'query',
      z.object({
        voucherKey: z.string().exactOptional(),
        email: z.string().exactOptional(),
        itemId: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .array(
                        z.object({
                          ageBandPrices: z
                            .array(
                              z.object({
                                bandId: BandIdSchema.exactOptional(),
                                maximumCountRequired: z
                                  .int()
                                  .meta({
                                    description:
                                      '**maximum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the largest group size you are interested in making a booking for\n',
                                  })
                                  .exactOptional(),
                                minimumCountRequired: z
                                  .int()
                                  .meta({
                                    description:
                                      '**minimum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the smallest group size you are interested in making a booking for\n',
                                  })
                                  .exactOptional(),
                                prices: z
                                  .array(
                                    z.object({
                                      currencyCode: z
                                        .string()
                                        .meta({
                                          description:
                                            '**currency code** for the currency in which pricing is displayed',
                                        })
                                        .exactOptional(),
                                      merchantNetPrice: z
                                        .number()
                                        .meta({
                                          description:
                                            '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                        })
                                        .exactOptional(),
                                      merchantNetPriceFormatted: z
                                        .string()
                                        .meta({
                                          description:
                                            '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                        })
                                        .exactOptional(),
                                      minNoOfTravellersRequiredForPrice: z
                                        .int()
                                        .meta({
                                          description:
                                            "**minimum number of travelers** that this pricing schedule can be applied to; e.g., '3' means that the price is for a group of three people or more",
                                        })
                                        .exactOptional(),
                                      price: z
                                        .number()
                                        .meta({
                                          description:
                                            '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                        })
                                        .exactOptional(),
                                      priceFormatted: z
                                        .string()
                                        .meta({
                                          description:
                                            '**currency-formatted suggested retail price** for *this* age band and the suggested sell price\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                        })
                                        .exactOptional(),
                                      sortOrder: z
                                        .string()
                                        .meta({
                                          description: '**sort order** for *this* pricing object',
                                        })
                                        .exactOptional(),
                                    }),
                                  )
                                  .meta({
                                    description:
                                      '**array** of prices available for *this* age band (based on the min and max count required)',
                                  })
                                  .exactOptional(),
                                sortOrder: z
                                  .int()
                                  .meta({ description: '**sort order** for *this* age band' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: '**array** of age band pricing objects' })
                            .exactOptional(),
                          bookingDate: z
                            .string()
                            .meta({
                              description: '**date** for which to retrieve pricing information',
                            })
                            .exactOptional(),
                          pricingUnit: z
                            .string()
                            .meta({
                              description:
                                "**unit** in which pricing is calculated (currently, only 'per person' is supported)\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n",
                            })
                            .exactOptional(),
                          sortOrder: z
                            .int()
                            .meta({ description: '**sort order** for *this* response object' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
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
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    validator(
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .object({
                        bookingDate: z
                          .string()
                          .meta({ description: '**date**: of *this* booking' })
                          .exactOptional(),
                        bookingStatus: BookingStatusItinerarySchema.exactOptional(),
                        distributorRef: z
                          .string()
                          .meta({
                            description:
                              '**alphanumeric identifer** of the distributor for *this* booking',
                          })
                          .exactOptional(),
                        itemSummaries: z
                          .array(
                            z.object({
                              bookingStatus: BookingStatusItemSchema.exactOptional(),
                              distributorItemRef: z
                                .string()
                                .meta({
                                  description:
                                    '**partner-defined distributor item reference identifier**',
                                })
                                .exactOptional(),
                              itemId: z
                                .int()
                                .meta({
                                  description:
                                    'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                                })
                                .exactOptional(),
                              itineraryId: z
                                .int()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              sortOrder: z
                                .int()
                                .meta({ description: '**sort order** for *this* item' })
                                .exactOptional(),
                              travelDate: z
                                .string()
                                .meta({ description: '**date** of the booking' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: '**array** of item summary objects' })
                          .exactOptional(),
                        itineraryId: z
                          .int()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        sortOrder: z
                          .int()
                          .meta({
                            description: '**sort order** for *this* response',
                            examples: [
                              { $ref: '#/components/examples/product-example-1/value/data/pas' },
                            ],
                          })
                          .exactOptional(),
                      })
                      .meta({ description: '**object** containing booking status and details' })
                      .exactOptional(),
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
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    validator(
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .array(
                        z.object({
                          bookingStatus: BookingStatusItemSchema.exactOptional(),
                          distributorItemRef: z
                            .string()
                            .meta({
                              description:
                                '**partner-defined distributor item reference identifier**',
                            })
                            .exactOptional(),
                          itemId: z
                            .int()
                            .meta({
                              description:
                                'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          '**array** containing item ids and their associated booking status object',
                      })
                      .exactOptional(),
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
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    validator(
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .string()
                      .meta({ description: '**HTML-formatted** voucher content' })
                      .exactOptional(),
                  }),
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
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
