import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Object(
                          {
                            availability: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  available: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        '**indicator** - `true` if *this* tour grade is available to book',
                                    }),
                                  ),
                                  bookingDate: Type.Optional(
                                    Type.String({
                                      description:
                                        '**date** on which *this* tour grade is available to be booked',
                                    }),
                                  ),
                                  currencyCode: Type.Optional(
                                    Type.String({
                                      description:
                                        '**currency code** of the currency in which product pricing is displayed',
                                    }),
                                  ),
                                  gradeCode: Type.Optional(
                                    Type.String({
                                      description:
                                        '**alphanumeric identifier** for *this* tour grade',
                                    }),
                                  ),
                                  merchantNetPrice: Type.Optional(
                                    Type.Number({
                                      description:
                                        '**numeric merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    }),
                                  ),
                                  merchantNetPriceFormatted: Type.Optional(
                                    Type.String({
                                      description:
                                        '**currency-formatted merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    }),
                                  ),
                                  retailPrice: Type.Optional(
                                    Type.Number({
                                      description:
                                        '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    }),
                                  ),
                                  retailPriceFormatted: Type.Optional(
                                    Type.String({
                                      description:
                                        '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    }),
                                  ),
                                  sortOrder: Type.Optional(
                                    Type.Integer({
                                      description:
                                        '**sort order** of this tour grade availability object',
                                    }),
                                  ),
                                  unavailableReason: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language explanation** as to why *this* tour grade is not available to be booked',
                                    }),
                                  ),
                                }),
                                { description: '**array** of tour grade availability objects' },
                              ),
                            ),
                            firstAvailableDate: Type.Optional(
                              Type.String({
                                description:
                                  '**first available date** (in plain text format) for the tour grade',
                              }),
                            ),
                            lastAvailableDate: Type.Optional(
                              Type.String({
                                description: '**last available date** for the tour grade',
                              }),
                            ),
                            productCode: Type.Optional(
                              Type.String({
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ageBands: Type.Optional(
            Type.Array(
              Type.Object({
                bandId: Type.Optional(AgeBandIdSchema),
                count: Type.Optional(
                  Type.Integer({ description: '**number of people** in *this* age band' }),
                ),
              }),
              {
                description:
                  '**array of objects** specifying the age bands by which to to filter search results',
              },
            ),
          ),
          currencyCode: Type.Optional(
            Type.String({
              description:
                '**currency code** for the currency in which to display tour grade pricing information',
            }),
          ),
          month: Type.Optional(
            Type.String({
              description:
                '**month component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
            }),
          ),
          productCode: Type.Optional(
            Type.String({
              description:
                '**unique alphanumeric identifier** of the product for which you wish to retrieve tour grade availability information',
            }),
          ),
          year: Type.Optional(
            Type.String({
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Record(Type.String(), Type.Array(Type.String()), {
                          description:
                            "**dictionary** of month identifiers (e.g., `'2018-12'`) to an array of days-of-the-month (text) specifying which days of the specified month *this* product is available to be booked\"\n- **Note**: see response sample for object structure\n",
                        }),
                      ),
                    }),
                  ]),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ productCode: Type.Optional(Type.String()) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(
                          Type.Object({
                            ageBands: Type.Optional(
                              Type.Array(Type.Any(), {
                                description:
                                  '**array** of age band objects describing the age bands and respective passenger counts allowed to book *this* tour grade; `null` if `ageBandsRequired` is filled and `available` is `false`',
                              }),
                            ),
                            ageBandsRequired: Type.Optional(
                              Type.Array(
                                Type.Array(
                                  Type.Object({
                                    bandId: Type.Optional(BandIdSchema),
                                    maximumCountRequired: Type.Optional(
                                      Type.Integer({
                                        description:
                                          '**maximum number** of passengers from *this* age band allowable for *this* tour grade',
                                      }),
                                    ),
                                    minimumCountRequired: Type.Optional(
                                      Type.Integer({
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
                            available: Type.Optional(
                              Type.Boolean({
                                description:
                                  '**indicator** - `true` if this tour grade is available to be booked according to the traveler mix specified',
                              }),
                            ),
                            bookingDate: Type.Optional(
                              Type.String({
                                description: '**date** on which *this* tour grade operates',
                              }),
                            ),
                            currencyCode: Type.Optional(
                              Type.String({
                                description:
                                  "**currency code for the specified currency** (will be `'ERROR'` if `available` is `false`)",
                              }),
                            ),
                            defaultLanguageCode: Type.Optional(
                              Type.String({
                                description:
                                  '**language code for standard langauge** for *this* product',
                              }),
                            ),
                            gradeCode: Type.Optional(
                              Type.String({
                                description: '**alphanumeric identifier** of *this* tour grade',
                              }),
                            ),
                            gradeDepartureTime: Type.Optional(
                              Type.String({ description: '**time** of *this* product' }),
                            ),
                            gradeDescription: Type.Optional(
                              Type.String({
                                description: '**natural-language description** of the tour grade',
                              }),
                            ),
                            gradeTitle: Type.Optional(
                              Type.String({
                                description: '**natural-language title** of the tour grade',
                              }),
                            ),
                            langServices: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    '**object** detailing language services available for *this* product** (will be `null` if `available` is `false`)',
                                },
                              ),
                            ),
                            merchantNetPrice: Type.Optional(
                              Type.Number({
                                description:
                                  '**numeric merchant net rate** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                              }),
                            ),
                            merchantNetPriceFormatted: Type.Optional(
                              Type.String({
                                description:
                                  '**currency-formatted merchant net rate** for *this* tour grade\n**Note**: will be empty if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                              }),
                            ),
                            retailPrice: Type.Optional(
                              Type.Number({
                                description:
                                  '**numeric suggested retail price** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                              }),
                            ),
                            retailPriceFormatted: Type.Optional(
                              Type.String({
                                description:
                                  "**currency-formatted suggested retail price** for *this* tour grade\n**Note**: (will be '' if `available` is `false`)\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
                              }),
                            ),
                            sortOrder: Type.Optional(
                              Type.Integer({
                                description:
                                  '**sort order** for *this* tour grade availability object',
                              }),
                            ),
                            unavailableReason: Type.Optional(
                              Type.String({
                                description:
                                  '**enum specifier of reason for product unavailability** (will be `null` if `available` is `true`)',
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ]),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ageBands: Type.Optional(
            Type.Array(
              Type.Object({
                bandId: Type.Optional(BandIdSchema),
                count: Type.Optional(
                  Type.Integer({
                    description: '**numeric count** of number of travelers in *this* age band',
                  }),
                ),
              }),
              { description: '**array** of ageBand objects' },
            ),
          ),
          bookingDate: Type.Optional(
            Type.String({
              description:
                '**date** to enquire about available tour grades for *this* product (must be in the future)',
            }),
          ),
          currencyCode: Type.Optional(
            Type.String({
              description:
                '**currency code** for the currency in which to display pricing information',
            }),
          ),
          productCode: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Object({
                          bookingMonth: Type.Optional(
                            Type.String({
                              description: '**month of year** (as text) by which to filter results',
                            }),
                          ),
                          dates: Type.Optional(
                            Type.Array(
                              Type.Object({
                                bookingDate: Type.Optional(
                                  Type.String({
                                    description: '**date** on which *this* product operates',
                                  }),
                                ),
                                callForLastMinAvailability: Type.Optional(
                                  Type.Boolean({ description: 'ignore (Viator only)' }),
                                ),
                                sortOrder: Type.Optional(
                                  Type.Integer({
                                    description:
                                      '**sort order** for *this* tour grade pricing object',
                                  }),
                                ),
                                tourGrades: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      gradeCode: Type.Optional(
                                        Type.String({
                                          description:
                                            '**alphanumeric identifier** of the tour grade',
                                        }),
                                      ),
                                      gradeTitle: Type.Optional(
                                        Type.String({ description: '**title of tour grade**' }),
                                      ),
                                      pricingMatrix: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            ageBandPrices: Type.Optional(
                                              Type.Array(
                                                Type.Object({
                                                  bandId: Type.Optional(BandIdSchema),
                                                  maximumCountRequired: Type.Optional(
                                                    Type.Integer({
                                                      description:
                                                        '**maximum number** of participants allowed for *this* tour grade',
                                                    }),
                                                  ),
                                                  minimumCountRequired: Type.Optional(
                                                    Type.Integer({
                                                      description:
                                                        '**minimum number** of participants required for *this* tour grade',
                                                    }),
                                                  ),
                                                  prices: Type.Optional(
                                                    Type.Array(
                                                      Type.Object({
                                                        currencyCode: Type.Optional(
                                                          Type.String({
                                                            description:
                                                              '**currency code** of the currency in which pricing details are displayed',
                                                          }),
                                                        ),
                                                        merchantNetPrice: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                          }),
                                                        ),
                                                        merchantNetPriceFormatted: Type.Optional(
                                                          Type.String({
                                                            description:
                                                              '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                          }),
                                                        ),
                                                        minNoOfTravellersRequiredForPrice:
                                                          Type.Optional(Type.Integer()),
                                                        price: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                          }),
                                                        ),
                                                        priceFormatted: Type.Optional(
                                                          Type.String({
                                                            description:
                                                              '**currency-formatted suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                            examples: ['799'],
                                                          }),
                                                        ),
                                                        sortOrder: Type.Optional(
                                                          Type.Integer({
                                                            description:
                                                              '**sort order** *this* pricing detail object',
                                                          }),
                                                        ),
                                                      }),
                                                      {
                                                        description:
                                                          '**array** of pricing detail objects',
                                                      },
                                                    ),
                                                  ),
                                                  sortOrder: Type.Optional(
                                                    Type.Integer({
                                                      description:
                                                        '**sort order** for *this* tour grade',
                                                    }),
                                                  ),
                                                }),
                                                {
                                                  description:
                                                    '**array** of pricing objects by age band',
                                                },
                                              ),
                                            ),
                                            bookingDate: Type.Optional(
                                              Type.String({
                                                description:
                                                  '**date** on which *this* product operates',
                                              }),
                                            ),
                                            pricingUnit: Type.Optional(
                                              Type.String({
                                                description:
                                                  '**natural-language description** of the pricing mode\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
                                              }),
                                            ),
                                            sortOrder: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  '**sort order** for *this* pricing object',
                                              }),
                                            ),
                                          }),
                                          {
                                            description:
                                              '**array of pricing objects** for *this* tour grade',
                                          },
                                        ),
                                      ),
                                      sortOrder: Type.Optional(
                                        Type.Integer({
                                          description:
                                            '**sort order** for *this* tour grade pricing object',
                                        }),
                                      ),
                                    }),
                                    {
                                      description:
                                        '**array** of tour grade pricing information objects',
                                    },
                                  ),
                                ),
                              }),
                              {
                                description:
                                  '**array of tour grade pricing objects** each detailing availability on a single day',
                              },
                            ),
                          ),
                          pricingUnit: Type.Optional(
                            Type.String({
                              description:
                                '**natural-language label** for the pricing terms of this tour grade\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          currencyCode: Type.Optional(
            Type.String({
              description: '**currency code** for the currency in which to display pricing details',
            }),
          ),
          month: Type.Optional(
            Type.String({
              description:
                '**month of year** (as text) by which to filter results (must be in the future)',
            }),
          ),
          productCode: Type.Optional(
            Type.String({
              description:
                '**alphanumeric identifier** of product about which to retrieve tour grade and pricing information',
            }),
          ),
          year: Type.Optional(
            Type.String({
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Object({
                          bookerEmail: Type.Optional(
                            Type.String({
                              description:
                                '**email address** of the entity that made *this* booking',
                            }),
                          ),
                          bookingDate: Type.Optional(
                            Type.String({ description: '**date** of *this* booking' }),
                          ),
                          bookingStatus: Type.Optional(BookingStatusItinerarySchema),
                          currencyCode: Type.Optional(
                            Type.String({
                              description:
                                '**currency code** of the currency in which *this* booking was made',
                            }),
                          ),
                          distributorRef: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          exchangeRate: Type.Optional(
                            Type.Integer({ description: 'ignore (Viator only)' }),
                          ),
                          hasVoucher: Type.Optional(
                            Type.Boolean({ description: 'ignore (Viator only)' }),
                          ),
                          itemSummaries: Type.Optional(
                            Type.Array(
                              Type.Object({
                                applePassSupported: Type.Optional(
                                  Type.Boolean({ description: '' }),
                                ),
                                barcodeOption: Type.Optional(
                                  Type.String({
                                    description:
                                      'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                                  }),
                                ),
                                barcodeType: Type.Optional(
                                  Type.String({
                                    description:
                                      '**alphanumeric code** specifying the type of barcode',
                                  }),
                                ),
                                bookingEngineId: Type.Optional(BookingEngineIdResponseSchema),
                                bookingStatus: Type.Optional(BookingStatusItemSchema),
                                currencyCode: Type.Optional(
                                  Type.String({
                                    description:
                                      '**currency code** for the currency in which pricing is displayed for *this* item',
                                  }),
                                ),
                                departsFrom: Type.Optional(
                                  Type.String({
                                    description:
                                      "**natural-language description** of *this* item's departure location",
                                  }),
                                ),
                                departurePoint: Type.Optional(
                                  Type.String({
                                    description:
                                      "**natural-language description** of *this* item's departure point",
                                  }),
                                ),
                                departurePointAddress: Type.Optional(
                                  Type.String({
                                    description:
                                      "**HTML-formatted address** of *this* item's departure point",
                                  }),
                                ),
                                departurePointDirections: Type.Optional(
                                  Type.String({
                                    description:
                                      "**natural-language description** of directions regarding *this* item's departure point",
                                  }),
                                ),
                                destId: Type.Optional(
                                  Type.Integer({
                                    description:
                                      '**unique numeric identifer** of the destination of *this* item',
                                  }),
                                ),
                                distributorItemRef: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                hoursConfirmed: Type.Optional(
                                  Type.String({
                                    description:
                                      'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                                  }),
                                ),
                                itemId: Type.Optional(
                                  Type.Integer({
                                    description: '**numeric identifer** of *this* item',
                                  }),
                                ),
                                itineraryId: Type.Optional(
                                  Type.Integer({ description: 'Ignore (Viator only)' }),
                                ),
                                languageServicesCode: Type.Optional(
                                  Type.String({
                                    description:
                                      '**code** for the language that this product operates in',
                                  }),
                                ),
                                lastRetailPrice: Type.Optional(
                                  Type.Number({
                                    description: '**numeric merchant net rate** of *this* item',
                                  }),
                                ),
                                lastRetailPriceFormatted: Type.Optional(
                                  Type.String({
                                    description:
                                      '**currency-formatted merchant net rate** of *this* item',
                                  }),
                                ),
                                leadTravellerFirstname: Type.Optional(
                                  Type.String({
                                    description: '**first name** of the lead traveler',
                                  }),
                                ),
                                leadTravellerSurname: Type.Optional(
                                  Type.String({ description: '**surname** of the lead traveler' }),
                                ),
                                leadTravellerTitle: Type.Optional(
                                  Type.String({
                                    description: "**title** of the lead traveler's name",
                                  }),
                                ),
                                merchantCancellable: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                                  }),
                                ),
                                merchantNetPrice: Type.Optional(
                                  Type.Number({
                                    description:
                                      '**numeric merchant net rate** for *this* item"\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                  }),
                                ),
                                merchantNetPriceFormatted: Type.Optional(
                                  Type.String({
                                    description:
                                      '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                  }),
                                ),
                                merchantTermsAndConditions: Type.Optional(
                                  Type.Object({
                                    amountRefundable: Type.Optional(
                                      Type.String({
                                        description:
                                          '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                                      }),
                                    ),
                                    cancellationFromTourDate: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          dayRangeMax: Type.Optional(
                                            Type.Integer({
                                              description:
                                                '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                            }),
                                          ),
                                          dayRangeMin: Type.Optional(
                                            Type.Integer({
                                              description:
                                                '**number** of days prior to the tour start date that *this* policy window ends',
                                            }),
                                          ),
                                          percentageRefundable: Type.Optional(
                                            Type.Integer({
                                              description:
                                                '**percentage** of total price refundable if cancelled within *this* time window',
                                            }),
                                          ),
                                          policyEndTimestamp: Type.Optional(
                                            Type.Integer({
                                              description:
                                                '**Unix timestamp** giving the exact time the policy ends',
                                            }),
                                          ),
                                          policyStartTimestamp: Type.Optional(
                                            Type.Integer({
                                              description:
                                                '**Unix timestamp** giving the exact time the policy commences',
                                            }),
                                          ),
                                        }),
                                        { description: '**array** of cancellation policy objects' },
                                      ),
                                    ),
                                    termsAndConditions: Type.Optional(
                                      Type.String({
                                        description:
                                          '**natural-language description** of the terms and conditions for *this* product',
                                      }),
                                    ),
                                  }),
                                ),
                                obfsId: Type.Optional(
                                  Type.Integer({ description: 'ignore (Viator only)' }),
                                ),
                                passbooks: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                pickupHotelId: Type.Optional(
                                  Type.String({
                                    description: '**identifer** for the pick-up hotel',
                                  }),
                                ),
                                pickupHotelName: Type.Optional(
                                  Type.String({
                                    description: '**natural-language name** of the pick-up hotel',
                                  }),
                                ),
                                price: Type.Optional(
                                  Type.Number({
                                    description:
                                      '**numeric merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                  }),
                                ),
                                priceFormatted: Type.Optional(
                                  Type.String({
                                    description:
                                      '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                  }),
                                ),
                                priceUSD: Type.Optional(
                                  Type.Number({
                                    description: '**numeric merchant total price** in USD',
                                  }),
                                ),
                                productCode: Type.Optional(
                                  Type.String({
                                    description:
                                      '**unique alphanumeric identifier** of *this* product',
                                  }),
                                ),
                                productPulledDown: Type.Optional(
                                  Type.Boolean({ description: 'ignore (Viator only)' }),
                                ),
                                productTitle: Type.Optional(
                                  Type.String({
                                    description: '**natural-language title** of *this* product',
                                  }),
                                ),
                                productWidgetList: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                rulesApplied: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                savingAmount: Type.Optional(SavingAmountSchema),
                                savingAmountFormated: Type.Optional(SavingAmountFormatedSchema),
                                sortOrder: Type.Optional(
                                  Type.Integer({
                                    description: '**sort order** of *this* item summary',
                                  }),
                                ),
                                startingTime: Type.Optional(
                                  Type.String({ description: '**starting time** of this product' }),
                                ),
                                supplierName: Type.Optional(
                                  Type.String({
                                    description:
                                      "**natural-language name** of *this* product's supplier",
                                  }),
                                ),
                                supplierPhoneNumber: Type.Optional(
                                  Type.String({
                                    description:
                                      "**telephone number** of *this* product's supplier",
                                  }),
                                ),
                                termsAndConditions: Type.Optional(
                                  Type.Object({}, { description: 'ignore (Viator only)' }),
                                ),
                                tourGradeCode: Type.Optional(
                                  Type.String({
                                    description: '**identifer** of *this* tour grade',
                                  }),
                                ),
                                tourGradeDescription: Type.Optional(
                                  Type.String({
                                    description:
                                      '**natural-language description** of *this* tour grade',
                                  }),
                                ),
                                travelDate: Type.Optional(
                                  Type.String({ description: '**date** of travel' }),
                                ),
                                travellerAgeBands: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      ageBandId: Type.Optional(AgeBandIdSchema),
                                      count: Type.Optional(
                                        Type.Integer({
                                          description:
                                            '**numeric** number of travelers in *this* age band',
                                        }),
                                      ),
                                      description: Type.Optional(
                                        Type.String({
                                          description:
                                            '**natural-language description** (singular) of *this* age band',
                                        }),
                                      ),
                                      pluralDescription: Type.Optional(
                                        Type.String({
                                          description:
                                            '**natural-language description** (plural) of *this* age band',
                                        }),
                                      ),
                                      sortOrder: Type.Optional(
                                        Type.Integer({
                                          description: '**sort order** for *this* age band',
                                        }),
                                      ),
                                    }),
                                    {
                                      description:
                                        '**array** of objects detailing the traveler age bands',
                                    },
                                  ),
                                ),
                                voucherKey: Type.Optional(
                                  Type.String({
                                    description:
                                      'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                                  }),
                                ),
                                voucherOption: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                voucherRequirements: Type.Optional(
                                  Type.String({
                                    description:
                                      '**natural-language description** of the requirements pertaining to this voucher',
                                  }),
                                ),
                                voucherURL: Type.Optional(
                                  Type.String({
                                    description:
                                      '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                                  }),
                                ),
                                vouchers: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                              }),
                              { description: '**array** of item summaries' },
                            ),
                          ),
                          itineraryId: Type.Optional(
                            Type.Integer({ description: 'ignore (Viator only)' }),
                          ),
                          omniPreRuleList: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          paypalRedirectURL: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          rulesApplied: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          securityToken: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          sortOrder: Type.Optional(
                            Type.Integer({ description: '**sort order** for *this* object' }),
                          ),
                          totalPrice: Type.Optional(
                            Type.Number({
                              description:
                                '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            }),
                          ),
                          totalPriceFormatted: Type.Optional(
                            Type.String({
                              description:
                                '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            }),
                          ),
                          totalPriceUSD: Type.Optional(
                            Type.Number({
                              description:
                                '**numeric merchant total price** of *this* booking in USD',
                            }),
                          ),
                          userId: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          voucherKey: Type.Optional(
                            Type.String({
                              description:
                                'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                            }),
                          ),
                          voucherURL: Type.Optional(
                            Type.String({
                              description:
                                '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          booker: Type.Optional(
            Type.Object(
              {
                cellPhone: Type.Optional(
                  Type.String({
                    description:
                      '**telephone number** of the lead traveler\n\n**Note**:\n\n  * Must be included to enable CLC communications\n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
                  }),
                ),
                cellPhoneCountryCode: Type.Optional(
                  Type.String({
                    description:
                      '**country code** for the telephone number of the lead traveler\n\n**Note**: \n\n  * Must be included to enable CLC communications. \n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
                  }),
                ),
                email: Type.Optional(
                  Type.String({ description: '**email address** of the primary contact' }),
                ),
                firstname: Type.String({ description: '**first name** of the primary contact\n' }),
                homePhone: Type.Optional(
                  Type.String({ description: '**phone number** (home) of the primary contact' }),
                ),
                surname: Type.String({ description: '**surname** of the primary contact' }),
                title: Type.Optional(
                  Type.String({ description: '**title** of the primary contact' }),
                ),
              },
              {
                description:
                  "**object** containing details about the primary contact (**note**: this contact needn't be a traveller)",
              },
            ),
          ),
          currencyCode: Type.Optional(
            Type.String({
              description:
                '**currency code** for the currency the booking will be submitted in (you will be billed in this currency)',
            }),
          ),
          demo: Type.Optional(
            Type.Boolean({
              description:
                '**specifier**: `true` if this is a *demo* booking only (demos do not send any notifications, are automatically confirmed and OnRequest products become freesale products. Default value is true. Production must have `demo` set to `false`.',
            }),
          ),
          items: Type.Optional(
            Type.Array(
              Type.Object({
                bookingQuestionAnswers: Type.Optional(
                  Type.Array(
                    Type.Object({
                      answer: Type.Optional(
                        Type.String({
                          description:
                            '**answer** to the question for the `questionId` listed (recommended length for the answer is 500 characters)\n\n**Note**: To specify answers for each traveler, separate the values with a comma as in the per_person_booking_questions request example\n',
                        }),
                      ),
                      questionId: Type.Optional(
                        Type.Integer({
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
                hotelId: Type.Optional(
                  Type.String({
                    description:
                      '**specifer** of the hotel\nIf [/product](#operation/product) returns `hotelPickup`: `true` and a list of hotels is available for *this* product in [/booking/hotels](#operation/bookingHotels), a `hotelId` must be captured (as per the hotel service id field); or, use an alternative `hotelId`, such as:\n \n - `"notBooked"`: the customer has not yet booked their hotel\n - `"notListed"`: the customer\'s hotel is not listed\n\n If the customer chooses one of these options, the product supplier may need to correspond with the user to find out their pick-up location. The best way to do this is by enabling [Closed-Loop-Communication (CLC)](#section/Merchant-APIs/Supplier-communications).\n',
                  }),
                ),
                languageOptionCode: Type.Optional(
                  Type.String({
                    description:
                      '**specifier** of language service provided for this product that has been chosen for this booking (usually in the format langcode/Service eg en/SERVICE_GUIDE. If the product details service [/product](#operation/product) for the product returns a langService, this must be provided.)',
                  }),
                ),
                partnerItemDetail: Type.Optional(
                  Type.Object(
                    {
                      distributorItemRef: Type.Optional(
                        Type.String({
                          description:
                            "**unique alphanumeric code** for the order ('itinerary') (merchant API partners must pass a `distributorItemRef` into the `partnerItemDetails` object for each item in *this* object\n- this code can be any alphanumeric string and is defined by the distributor\n",
                        }),
                      ),
                    },
                    { description: '**object** containing partner details at a per-item level' },
                  ),
                ),
                pickupPoint: Type.Optional(
                  Type.String({
                    description:
                      "**details** about the hotel pick-up point (must be provided if the `hotelId` selected by the user is `'notListed'` or if no hotels are returned for *this* product in [/booking/hotels](#operation/bookingHotels) where `hotelPickup` is `true`.",
                  }),
                ),
                productCode: Type.Optional(
                  Type.String({
                    description: '**unique alphanumeric identifier** of the product to be booked',
                  }),
                ),
                specialRequirements: Type.Optional(
                  Type.String({
                    description:
                      '**text field** to capture any additional requirements for the booking, such as dietary requirements or if a wheelchair is required',
                  }),
                ),
                tourGradeCode: Type.Optional(
                  Type.String({
                    description:
                      "**specifier** of the tour grade to be booked (if tour grades are supplied in [/product](#operation/product), you must allow the customer to select a tour grade code. If no tour grades are available for *this* product, set this to `'DEFAULT'`.)",
                  }),
                ),
                travelDate: Type.Optional(
                  Type.String({
                    description: '**date** of travel for the item in format yyyy-mm-dd',
                  }),
                ),
                travellers: Type.Optional(
                  Type.Array(
                    Type.Object({
                      bandId: Type.Optional(BandIdSchema),
                      firstname: Type.Optional(
                        Type.String({ description: '**first name** of *this* traveller' }),
                      ),
                      leadTraveller: Type.Optional(
                        Type.Boolean({
                          description:
                            '**indicator**: `true` if this traveler is the lead traveler',
                        }),
                      ),
                      surname: Type.Optional(
                        Type.String({ description: '**surname** of *this* traveler' }),
                      ),
                      title: Type.Optional(
                        Type.String({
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
          partnerDetail: Type.Optional(
            Type.Object(
              {
                distributorRef: Type.Optional(
                  Type.String({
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
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Object({
                          currencyCode: Type.Optional(
                            Type.String({
                              description:
                                '**specifier of the currency** in which pricing details are displayed',
                            }),
                          ),
                          hasPromoCode: Type.Optional(
                            Type.Boolean({ description: 'ignore (Viator only)' }),
                          ),
                          itinerary: Type.Optional(
                            Type.Object(
                              {
                                bookerEmail: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                bookingDate: Type.Optional(
                                  Type.String({ description: '**date** of *this* booking' }),
                                ),
                                bookingStatus: Type.Optional(BookingStatusItinerarySchema),
                                currencyCode: Type.Optional(
                                  Type.String({
                                    description:
                                      '**specifier** of the currency in which pricing details are displayed',
                                  }),
                                ),
                                distributorRef: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                exchangeRate: Type.Optional(
                                  Type.Integer({ description: 'ignore (Viator only)' }),
                                ),
                                hasVoucher: Type.Optional(
                                  Type.Boolean({ description: 'ignore (Viator only)' }),
                                ),
                                itemSummaries: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      applePassSupported: Type.Optional(
                                        Type.Boolean({ description: 'ignore (Viator only)' }),
                                      ),
                                      barcodeOption: Type.Optional(
                                        Type.String({
                                          description:
                                            'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                                        }),
                                      ),
                                      barcodeType: Type.Optional(
                                        Type.String({
                                          description:
                                            '**alphanumeric specifier** of the barcode type',
                                        }),
                                      ),
                                      bookingEngineId: Type.Optional(BookingEngineIdResponseSchema),
                                      bookingStatus: Type.Optional(BookingStatusItemSchema),
                                      currencyCode: Type.Optional(
                                        Type.String({
                                          description:
                                            '**currency code** for the currency in which pricing details are displayed',
                                        }),
                                      ),
                                      departsFrom: Type.Optional(
                                        Type.String({
                                          description:
                                            "**natural-language description** of *this* item's general departure location",
                                        }),
                                      ),
                                      departurePoint: Type.Optional(
                                        Type.String({
                                          description:
                                            "**HTML-formatted description** of *this* product's departure location(s)",
                                        }),
                                      ),
                                      departurePointAddress: Type.Optional(
                                        Type.String({
                                          description:
                                            "**HTML-formatted description** of *this* product's departure address",
                                        }),
                                      ),
                                      departurePointDirections: Type.Optional(
                                        Type.String({
                                          description:
                                            "**HTML-formatted descriptive notes** about *this* product's departure location",
                                        }),
                                      ),
                                      destId: Type.Optional(
                                        Type.Integer({
                                          description:
                                            '**unique numeric id** of the destination associated with *this* product',
                                        }),
                                      ),
                                      distributorItemRef: Type.Optional(
                                        Type.String({ description: 'ignore (Viator only)' }),
                                      ),
                                      hoursConfirmed: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                                        }),
                                      ),
                                      itemId: Type.Optional(
                                        Type.Integer({ description: 'ignore (Viator only)' }),
                                      ),
                                      itineraryId: Type.Optional(
                                        Type.Integer({ description: 'ignore (Viator only)' }),
                                      ),
                                      languageServicesLanguageCode: Type.Optional(
                                        Type.String({ description: 'ignore (Viator only)' }),
                                      ),
                                      lastRetailPrice: Type.Optional(
                                        Type.Number({ description: 'ignore (Viator only)' }),
                                      ),
                                      lastRetailPriceFormatted: Type.Optional(
                                        Type.String({
                                          description:
                                            '**currency-formatted most recent retail price** for *this* item',
                                        }),
                                      ),
                                      leadTravellerFirstname: Type.Optional(
                                        Type.String({ description: 'ignore (Viator only)' }),
                                      ),
                                      leadTravellerSurname: Type.Optional(
                                        Type.String({ description: 'ignore (Viator only)' }),
                                      ),
                                      leadTravellerTitle: Type.Optional(
                                        Type.String({
                                          description: "**title** of the lead traveler's name",
                                        }),
                                      ),
                                      merchantCancellable: Type.Optional(
                                        Type.Boolean({
                                          description:
                                            'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                                        }),
                                      ),
                                      merchantNetPrice: Type.Optional(
                                        Type.Number({
                                          description:
                                            '**numeric merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                        }),
                                      ),
                                      merchantNetPriceFormatted: Type.Optional(
                                        Type.String({
                                          description:
                                            '**currency-formatted merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                        }),
                                      ),
                                      obfsId: Type.Optional(
                                        Type.Integer({ description: 'ignore (Viator only)' }),
                                      ),
                                      passbooks: Type.Optional(
                                        Type.String({ description: 'ignore (Viator only)' }),
                                      ),
                                      pickupHotelId: Type.Optional(
                                        Type.Integer({ description: 'ignore (Viator only)' }),
                                      ),
                                      pickupHotelName: Type.Optional(
                                        Type.String({ description: 'ignore (Viator only)' }),
                                      ),
                                      price: Type.Optional(
                                        Type.Number({
                                          description:
                                            '**numeric suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                                        }),
                                      ),
                                      priceFormatted: Type.Optional(
                                        Type.String({
                                          description:
                                            '**currency-formatted suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                        }),
                                      ),
                                      priceUSD: Type.Optional(
                                        Type.Number({
                                          description: '**numeric price of *this* product** in USD',
                                        }),
                                      ),
                                      productCode: Type.Optional(
                                        Type.String({
                                          description:
                                            '**unique alphanumeric identifier** of *this* product',
                                        }),
                                      ),
                                      productPulledDown: Type.Optional(
                                        Type.Boolean({ description: 'ignore (Viator only)' }),
                                      ),
                                      productTitle: Type.Optional(
                                        Type.String({
                                          description:
                                            '**natural-language title** of *this* product',
                                        }),
                                      ),
                                      productWidgetList: Type.Optional(
                                        Type.String({ description: 'ignore (Viator only)' }),
                                      ),
                                      rulesApplied: Type.Optional(
                                        Type.Array(Type.String(), {
                                          description: '**array** of rules applied to *this* item',
                                        }),
                                      ),
                                      savingAmount: Type.Optional(SavingAmountSchema),
                                      savingAmountFormated: Type.Optional(
                                        SavingAmountFormatedSchema,
                                      ),
                                      sortOrder: Type.Optional(
                                        Type.Integer({
                                          description: '**sort-order** of *this* item summary',
                                        }),
                                      ),
                                      startingTime: Type.Optional(
                                        Type.String({
                                          description:
                                            "**starting time** of the tour in the supplier's local time zone",
                                        }),
                                      ),
                                      supplierName: Type.Optional(
                                        Type.String({
                                          description:
                                            "**natural-language name** of *this* product's supplier",
                                        }),
                                      ),
                                      supplierPhoneNumber: Type.Optional(
                                        Type.String({
                                          description: '**telephone number** of the supplier',
                                        }),
                                      ),
                                      termsAndConditions: Type.Optional(
                                        Type.String({ description: 'ignore (Viator only)' }),
                                      ),
                                      tourGradeCode: Type.Optional(
                                        Type.String({
                                          description:
                                            '**alphanumeric specifier** of the tour grade',
                                        }),
                                      ),
                                      tourGradeDescription: Type.Optional(
                                        Type.String({
                                          description:
                                            "**natural-language description** of *this* item's tour grade",
                                        }),
                                      ),
                                      travelDate: Type.Optional(
                                        Type.String({
                                          description:
                                            "**date** on which *this* product will operate (in the supplier's local time zone)",
                                        }),
                                      ),
                                      travellerAgeBands: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            ageBandId: Type.Optional(AgeBandIdSchema),
                                            count: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  '**number of travelers in *this* age band',
                                              }),
                                            ),
                                            description: Type.Optional(
                                              Type.String({
                                                description:
                                                  '**natural-language** description (singular) of *this* age band',
                                              }),
                                            ),
                                            pluralDescription: Type.Optional(
                                              Type.String({
                                                description:
                                                  '**natural-language** description (plural) of *this* age band',
                                              }),
                                            ),
                                            sortOrder: Type.Optional(
                                              Type.Integer({
                                                description: '**sort order** for *this* age band',
                                              }),
                                            ),
                                          }),
                                          { description: '**array** of age-band objects' },
                                        ),
                                      ),
                                      voucherKey: Type.Optional(
                                        Type.String({
                                          description:
                                            'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                                        }),
                                      ),
                                      voucherOption: Type.Optional(
                                        Type.String({
                                          description:
                                            '**alphanumeric specifier** of the relevant voucher option',
                                        }),
                                      ),
                                      voucherRequirements: Type.Optional(
                                        Type.String({
                                          description:
                                            '**natural-language description** of the voucher requirements for this tour (**note:** Should agree with value in `voucherOption` field)',
                                        }),
                                      ),
                                      voucherURL: Type.Optional(
                                        Type.String({
                                          description:
                                            '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                                        }),
                                      ),
                                      vouchers: Type.Optional(
                                        Type.String({ description: 'ignore (Viator only)' }),
                                      ),
                                    }),
                                    { description: '**array** of item summaries' },
                                  ),
                                ),
                                itineraryId: Type.Optional(
                                  Type.Integer({
                                    description: '**numeric identifier** for *this* order',
                                  }),
                                ),
                                omniPreRuleList: Type.Optional(
                                  Type.Integer({ description: 'ignore (Viator only)' }),
                                ),
                                paypalRedirectURL: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                rulesApplied: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'ignore (Viator only)',
                                  }),
                                ),
                                securityToken: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                sortOrder: Type.Optional(
                                  Type.Integer({
                                    description: '**sort order** for *this* itinerary',
                                  }),
                                ),
                                totalPrice: Type.Optional(
                                  Type.Number({
                                    description:
                                      '**numeric total price (total)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                                  }),
                                ),
                                totalPriceFormatted: Type.Optional(
                                  Type.String({
                                    description:
                                      '**currency-formatted total price (including transaction fee)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                                  }),
                                ),
                                totalPriceUSD: Type.Optional(
                                  Type.Number({
                                    description: '**numeric total price** of *this* order in USD',
                                  }),
                                ),
                                userId: Type.Optional(
                                  Type.Integer({ description: 'ignore (Viator only)' }),
                                ),
                                voucherKey: Type.Optional(
                                  Type.String({
                                    description:
                                      'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                                  }),
                                ),
                                voucherURL: Type.Optional(
                                  Type.String({
                                    description:
                                      '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                                  }),
                                ),
                              },
                              { description: '**summary results** for all itinerary items' },
                            ),
                          ),
                          itineraryFromPrice: Type.Optional(
                            Type.Number({ description: 'ignore (Viator only)' }),
                          ),
                          itineraryFromPriceFormatted: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          itineraryNewPrice: Type.Optional(
                            Type.Number({ description: 'ignore (Viator only)' }),
                          ),
                          itineraryNewPriceFormatted: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          itinerarySaving: Type.Optional(
                            Type.Integer({ description: 'ignore (Viator only)' }),
                          ),
                          itinerarySavingFormatted: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          paymentGatewayInfo: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          promoCode: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          promoCodeExpired: Type.Optional(
                            Type.Boolean({ description: 'ignore (Viator only)' }),
                          ),
                          promoCodeValid: Type.Optional(
                            Type.Boolean({ description: 'ignore (Viator only)' }),
                          ),
                          rulesApplied: Type.Optional(
                            Type.Array(Type.String(), { description: 'ignore (Viator only)' }),
                          ),
                        }),
                      ),
                    }),
                  ]),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          currencyCode: Type.Optional(
            Type.String({
              description: '**currency code** for the currency in which to display pricing details',
            }),
          ),
          items: Type.Optional(
            Type.Array(
              Type.Object({
                productCode: Type.Optional(
                  Type.String({
                    description:
                      '**unique alphanumeric identifier** of the product the total price for which you which to calculate',
                  }),
                ),
                tourGradeCode: Type.Optional(
                  Type.String({
                    description:
                      '**alphanumeric identifier** for the tour grade for which to calculate the total price',
                  }),
                ),
                travelDate: Type.Optional(
                  Type.String({
                    description:
                      '**date** for which to calculate the total price (must be in the future)',
                  }),
                ),
                travellers: Type.Optional(
                  Type.Array(Type.Object({ bandId: Type.Optional(BandIdSchema) }), {
                    description:
                      '**array of objects** detailing the age bands for which to calculate the total price',
                  }),
                ),
              }),
              { description: '**array** of travel detail objects' },
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(
                          Type.Object({
                            address: Type.Optional(
                              Type.String({
                                description: '**natural-language address** of hotel pick-up point',
                              }),
                            ),
                            brand: Type.Optional(
                              Type.String({ description: 'ignore (Viator only)' }),
                            ),
                            city: Type.Optional(
                              Type.String({
                                description:
                                  '**natural-language name** of the destination that *this* hotel pick-up point pertains to',
                              }),
                            ),
                            destinationId: Type.Optional(
                              Type.Integer({
                                description:
                                  '**unique numeric identifer** of the destination that *this* hotel pick-up point pertains to',
                              }),
                            ),
                            hotelString: Type.Optional(
                              Type.String({ description: 'ignore (Viator only)' }),
                            ),
                            id: Type.Optional(
                              Type.String({
                                description: '**identifier** of *this* hotel pick-up point`',
                              }),
                            ),
                            latitude: Type.Optional(
                              Type.Number({
                                description:
                                  "**numeric latitude component** of *this* hotel pick-up point's geolocation",
                              }),
                            ),
                            longitude: Type.Optional(
                              Type.Number({
                                description:
                                  "**numeric longitude component** of *this* hotel pick-up point's geolocation",
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({
                                description: '**natural-language name** of hotel pick-up point',
                              }),
                            ),
                            notes: Type.Optional(
                              Type.String({
                                description:
                                  '**natural-language notes** about *this* hotel pick-up point',
                              }),
                            ),
                            phone: Type.Optional(
                              Type.String({
                                description: '**phone number** of *this* hotel pick-up point',
                              }),
                            ),
                            postcode: Type.Optional(
                              Type.String({
                                description: '**post code** of *this* hotel pick-up point',
                              }),
                            ),
                            productCodes: Type.Optional(
                              Type.Array(Type.String(), {
                                description:
                                  '**array** of product codes pertaining to *this* hotel pick-up point',
                              }),
                            ),
                            sortOrder: Type.Optional(
                              Type.Integer({
                                description: '**sort-order** of *this* hotel pick-up point',
                              }),
                            ),
                          }),
                          { description: '**array** of hotel pick-up objects' },
                        ),
                      ),
                    }),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          productCode: Type.Optional(Type.String()),
          destId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Object({
                          bookerEmail: Type.Optional(
                            Type.String({
                              description: '**email address** of the entity that booked the tour',
                            }),
                          ),
                          bookingDate: Type.Optional(
                            Type.String({ description: '**date** on which the booking was made' }),
                          ),
                          bookingStatus: Type.Optional(BookingStatusItinerarySchema),
                          currencyCode: Type.Optional(
                            Type.String({
                              description:
                                '**currency code** for the currency in which pricing is displayed',
                            }),
                          ),
                          distributorRef: Type.Optional(
                            Type.String({ description: '**reference code** for the distributor' }),
                          ),
                          exchangeRate: Type.Optional(
                            Type.Integer({
                              description: '**exchange rate** applied to the pricing',
                            }),
                          ),
                          hasVoucher: Type.Optional(
                            Type.Boolean({
                              description: '**indicator**: `true` if a voucher exists',
                            }),
                          ),
                          itemSummaries: Type.Optional(
                            Type.Array(
                              Type.Object({
                                barcodeOption: Type.Optional(
                                  Type.String({
                                    description:
                                      'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                                  }),
                                ),
                                barcodeType: Type.Optional(
                                  Type.String({
                                    description:
                                      '**alphanumeric code** specifying the type of barcode',
                                  }),
                                ),
                                bookingEngineId: Type.Optional(BookingEngineIdResponseSchema),
                                bookingStatus: Type.Optional(BookingStatusItemSchema),
                                currencyCode: Type.Optional(
                                  Type.String({
                                    description:
                                      '**currency code** for the currency in which pricing is displayed',
                                  }),
                                ),
                                departsFrom: Type.Optional(
                                  Type.String({
                                    description:
                                      "**natural-language description** of *this* item's departure location",
                                  }),
                                ),
                                departurePoint: Type.Optional(
                                  Type.String({
                                    description:
                                      "**natural-language description** of the product's departure point",
                                  }),
                                ),
                                departurePointAddress: Type.Optional(
                                  Type.String({
                                    description:
                                      '**natural-language address** of the departure point for the product',
                                  }),
                                ),
                                departurePointDirections: Type.Optional(
                                  Type.String({
                                    description:
                                      '**natural-language description** of how to access the departure point for the product',
                                  }),
                                ),
                                destId: Type.Optional(
                                  Type.Integer({
                                    description:
                                      '**unique numeric identifier** of the destination in which the product operates',
                                  }),
                                ),
                                distributorItemRef: Type.Optional(
                                  Type.String({
                                    description:
                                      '**alphanumeric reference code** of the distributor item',
                                  }),
                                ),
                                hoursConfirmed: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                                  }),
                                ),
                                itemId: Type.Optional(
                                  Type.String({
                                    description:
                                      'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                                  }),
                                ),
                                itineraryId: Type.Optional(
                                  Type.Integer({ description: 'ignore (Viator only)' }),
                                ),
                                languageServicesLanguageCode: Type.Optional(
                                  Type.String({
                                    description:
                                      '**language code** for the language that the product operates in',
                                  }),
                                ),
                                lastRetailPrice: Type.Optional(
                                  Type.Number({
                                    description:
                                      '**currency-formatted merchant net rate** of *this* item',
                                  }),
                                ),
                                lastRetailPriceFormatted: Type.Optional(
                                  Type.String({
                                    description:
                                      '**currency-formatted retail price** of *this* item',
                                  }),
                                ),
                                leadTravellerFirstname: Type.Optional(
                                  Type.String({
                                    description: '**first name** of the lead traveler',
                                  }),
                                ),
                                leadTravellerSurname: Type.Optional(
                                  Type.String({ description: '**surname** of the lead traveler' }),
                                ),
                                leadTravellerTitle: Type.Optional(
                                  Type.String({
                                    description: "**title** of the lead traveler's name",
                                  }),
                                ),
                                merchantCancellable: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                                  }),
                                ),
                                merchantNetPrice: Type.Optional(
                                  Type.Number({
                                    description:
                                      '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                  }),
                                ),
                                merchantNetPriceFormatted: Type.Optional(
                                  Type.String({
                                    description:
                                      '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                  }),
                                ),
                                merchantTermsAndConditions: Type.Optional(
                                  Type.Object({
                                    amountRefundable: Type.Optional(
                                      Type.String({
                                        description:
                                          '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                                      }),
                                    ),
                                    cancellationFromTourDate: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          dayRangeMax: Type.Optional(
                                            Type.Integer({
                                              description:
                                                '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                            }),
                                          ),
                                          dayRangeMin: Type.Optional(
                                            Type.Integer({
                                              description:
                                                '**number** of days prior to the tour start date that *this* policy window ends',
                                            }),
                                          ),
                                          percentageRefundable: Type.Optional(
                                            Type.Integer({
                                              description:
                                                '**percentage** of total price refundable if cancelled within *this* time window',
                                            }),
                                          ),
                                          policyEndTimestamp: Type.Optional(
                                            Type.Integer({
                                              description:
                                                '**Unix timestamp** giving the exact time the policy ends',
                                            }),
                                          ),
                                          policyStartTimestamp: Type.Optional(
                                            Type.Integer({
                                              description:
                                                '**Unix timestamp** giving the exact time the policy commences',
                                            }),
                                          ),
                                        }),
                                        { description: '**array** of cancellation policy objects' },
                                      ),
                                    ),
                                    termsAndConditions: Type.Optional(
                                      Type.String({
                                        description:
                                          '**natural-language description** of the terms and conditions for *this* product',
                                      }),
                                    ),
                                  }),
                                ),
                                obfsId: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                passbooks: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                price: Type.Optional(
                                  Type.Number({
                                    description:
                                      '**numeric merchant total price** of the product that was booked\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                  }),
                                ),
                                priceFormatted: Type.Optional(
                                  Type.String({
                                    description:
                                      '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                  }),
                                ),
                                priceUSD: Type.Optional(Type.Number()),
                                productCode: Type.Optional(
                                  Type.String({
                                    description:
                                      '**unique alphanumeric identifier** of the product that was booked',
                                  }),
                                ),
                                productPulledDown: Type.Optional(Type.Boolean()),
                                productTitle: Type.Optional(
                                  Type.String({
                                    description:
                                      '**natural-language description** of the product that was booked',
                                  }),
                                ),
                                productWidgetList: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                rulesApplied: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                savingAmount: Type.Optional(SavingAmountSchema),
                                savingAmountFormated: Type.Optional(SavingAmountFormatedSchema),
                                sortOrder: Type.Optional(
                                  Type.Integer({
                                    description: '**sort order** of *this* item summary',
                                  }),
                                ),
                                termsAndConditions: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                                tourGradeCode: Type.Optional(
                                  Type.String({
                                    description:
                                      '**alphanumeric identifier** of the tour grade of the product that was booked',
                                  }),
                                ),
                                tourGradeDescription: Type.Optional(
                                  Type.String({
                                    description:
                                      '**natural-language description** of *this* tour grade',
                                  }),
                                ),
                                travelDate: Type.Optional(
                                  Type.String({
                                    description:
                                      '**date** of travel for the product that was booked',
                                  }),
                                ),
                                travellerAgeBands: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      ageBandId: Type.Optional(AgeBandIdSchema),
                                      count: Type.Optional(
                                        Type.Integer({
                                          description: '**number** of travelers in *this* age band',
                                        }),
                                      ),
                                      description: Type.Optional(
                                        Type.String({
                                          description:
                                            '**natural-language description** (singular) of *this* age band',
                                        }),
                                      ),
                                      pluralDescription: Type.Optional(
                                        Type.String({
                                          description:
                                            '**natural-language description** (plural) of *this* age band',
                                        }),
                                      ),
                                      sortOrder: Type.Optional(
                                        Type.Integer({
                                          description: '**sort order** for *this* age band',
                                        }),
                                      ),
                                    }),
                                    { description: '**array** of age band objects' },
                                  ),
                                ),
                                voucherKey: Type.Optional(
                                  Type.String({
                                    description:
                                      'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                                  }),
                                ),
                                voucherOption: Type.Optional(
                                  Type.String({
                                    description:
                                      '**specifier** of the rules pertaining to the use of the voucher',
                                  }),
                                ),
                                voucherRequirements: Type.Optional(
                                  Type.String({
                                    description:
                                      '**natural-language description** of the requirements for using the voucher',
                                  }),
                                ),
                                voucherURL: Type.Optional(
                                  Type.String({
                                    description:
                                      '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                                  }),
                                ),
                                vouchers: Type.Optional(
                                  Type.String({ description: 'ignore (Viator only)' }),
                                ),
                              }),
                              { description: '**array** of item summary objects' },
                            ),
                          ),
                          itineraryId: Type.Optional(
                            Type.Integer({ description: 'ignore (Viator only)' }),
                          ),
                          rulesApplied: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          sortOrder: Type.Optional(
                            Type.Integer({ description: '**sort order** for the booking object' }),
                          ),
                          totalPrice: Type.Optional(
                            Type.Number({
                              description:
                                '**numeric merchant total price** for *this* booking\nFor more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            }),
                          ),
                          totalPriceFormatted: Type.Optional(
                            Type.String({
                              description:
                                '**currency-formatted merchant total price** of *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            }),
                          ),
                          totalPriceUSD: Type.Optional(
                            Type.Number({
                              description:
                                '**numeric merchant total price** of this booking in USD',
                            }),
                          ),
                          userId: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          voucherKey: Type.Optional(
                            Type.String({
                              description:
                                'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                            }),
                          ),
                          voucherURL: Type.Optional(
                            Type.String({
                              description:
                                '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          voucherKey: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          itineraryOrItemId: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Object(
                          {
                            bookerEmail: Type.Optional(
                              Type.String({
                                description: '**email address** of the entity that booked the tour',
                              }),
                            ),
                            bookingDate: Type.Optional(
                              Type.String({
                                description: '**date** on which the booking was made',
                              }),
                            ),
                            bookingStatus: Type.Optional(BookingStatusItinerarySchema),
                            currencyCode: Type.Optional(
                              Type.String({
                                description:
                                  '**currency code** for the currency in which pricing is displayed',
                              }),
                            ),
                            distributorRef: Type.Optional(
                              Type.String({
                                description: '**reference code** for the distributor',
                              }),
                            ),
                            exchangeRate: Type.Optional(
                              Type.Integer({ description: 'ignore (Viator only)' }),
                            ),
                            hasVoucher: Type.Optional(
                              Type.Boolean({
                                description: '**indicator**: `true` if a voucher exists',
                              }),
                            ),
                            itemSummaries: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  barcodeOption: Type.Optional(
                                    Type.String({
                                      description:
                                        'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                                    }),
                                  ),
                                  barcodeType: Type.Optional(
                                    Type.String({
                                      description:
                                        '**alphanumeric code** specifying the type of barcode',
                                    }),
                                  ),
                                  bookingEngineId: Type.Optional(BookingEngineIdResponseSchema),
                                  bookingStatus: Type.Optional(BookingStatusItemSchema),
                                  currencyCode: Type.Optional(
                                    Type.String({
                                      description:
                                        '**currency code** for the currency in which pricing is displayed',
                                    }),
                                  ),
                                  departsFrom: Type.Optional(
                                    Type.String({
                                      description:
                                        "**natural-language description** of *this* item's departure location",
                                    }),
                                  ),
                                  departurePoint: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language description** of the product departure point',
                                    }),
                                  ),
                                  departurePointAddress: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language address** of the departure point for the product',
                                    }),
                                  ),
                                  departurePointDirections: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language description** of how to access the departure point for the product',
                                    }),
                                  ),
                                  destId: Type.Optional(
                                    Type.Integer({
                                      description:
                                        '**unique numeric identifier** of the destination in which the product operates',
                                    }),
                                  ),
                                  distributorItemRef: Type.Optional(
                                    Type.String({
                                      description:
                                        '**alphanumeric reference code** of the distributor item',
                                    }),
                                  ),
                                  hoursConfirmed: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                                    }),
                                  ),
                                  itemId: Type.Optional(
                                    Type.String({
                                      description:
                                        'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                                    }),
                                  ),
                                  itineraryId: Type.Optional(
                                    Type.Integer({ description: 'ignore (Viator only)' }),
                                  ),
                                  languageServicesLanguageCode: Type.Optional(
                                    Type.String({
                                      description:
                                        '**language code** for the language that the product operates in',
                                    }),
                                  ),
                                  lastRetailPrice: Type.Optional(
                                    Type.Number({
                                      description: '**numeric last retail price** of *this* item',
                                    }),
                                  ),
                                  lastRetailPriceFormatted: Type.Optional(
                                    Type.String({
                                      description:
                                        '**currency-formatted retail price** of *this* item',
                                    }),
                                  ),
                                  leadTravellerFirstname: Type.Optional(
                                    Type.String({
                                      description: '**first name** of the lead traveler',
                                    }),
                                  ),
                                  leadTravellerSurname: Type.Optional(
                                    Type.String({
                                      description: '**surname** of the lead traveler',
                                    }),
                                  ),
                                  leadTravellerTitle: Type.Optional(
                                    Type.String({
                                      description: "**title** of the lead traveler's name",
                                    }),
                                  ),
                                  merchantCancellable: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                                    }),
                                  ),
                                  merchantNetPrice: Type.Optional(
                                    Type.Number({
                                      description:
                                        '**numeric merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    }),
                                  ),
                                  merchantNetPriceFormatted: Type.Optional(
                                    Type.String({
                                      description:
                                        '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    }),
                                  ),
                                  merchantTermsAndConditions: Type.Optional(
                                    Type.Object({
                                      amountRefundable: Type.Optional(
                                        Type.String({
                                          description:
                                            '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                                        }),
                                      ),
                                      cancellationFromTourDate: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            dayRangeMax: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                              }),
                                            ),
                                            dayRangeMin: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  '**number** of days prior to the tour start date that *this* policy window ends',
                                              }),
                                            ),
                                            percentageRefundable: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  '**percentage** of total price refundable if cancelled within *this* time window',
                                              }),
                                            ),
                                            policyEndTimestamp: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  '**Unix timestamp** giving the exact time the policy ends',
                                              }),
                                            ),
                                            policyStartTimestamp: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  '**Unix timestamp** giving the exact time the policy commences',
                                              }),
                                            ),
                                          }),
                                          {
                                            description: '**array** of cancellation policy objects',
                                          },
                                        ),
                                      ),
                                      termsAndConditions: Type.Optional(
                                        Type.String({
                                          description:
                                            '**natural-language description** of the terms and conditions for *this* product',
                                        }),
                                      ),
                                    }),
                                  ),
                                  obfsId: Type.Optional(
                                    Type.String({ description: 'ignore (Viator only)' }),
                                  ),
                                  passbooks: Type.Optional(
                                    Type.String({ description: 'ignore (Viator only)' }),
                                  ),
                                  price: Type.Optional(
                                    Type.Number({
                                      description:
                                        '**numeric merchant total price** for the booked product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    }),
                                  ),
                                  priceFormatted: Type.Optional(
                                    Type.String({
                                      description:
                                        '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    }),
                                  ),
                                  priceUSD: Type.Optional(
                                    Type.Number({
                                      description:
                                        '**numeric merchant total price** of the item in USD',
                                    }),
                                  ),
                                  productCode: Type.Optional(
                                    Type.String({
                                      description:
                                        '**unique alphanumeric identifier** of the product that was booked',
                                    }),
                                  ),
                                  productPulledDown: Type.Optional(
                                    Type.Boolean({ description: 'ignore (Viator only)' }),
                                  ),
                                  productTitle: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language description** of the product that was booked',
                                    }),
                                  ),
                                  productWidgetList: Type.Optional(
                                    Type.String({ description: 'ignore (Viator only)' }),
                                  ),
                                  rulesApplied: Type.Optional(
                                    Type.String({ description: 'ignore (Viator only)' }),
                                  ),
                                  savingAmount: Type.Optional(SavingAmountSchema),
                                  savingAmountFormated: Type.Optional(SavingAmountFormatedSchema),
                                  sortOrder: Type.Optional(Type.Integer()),
                                  termsAndConditions: Type.Optional(
                                    Type.String({ description: 'ignore (Viator only)' }),
                                  ),
                                  tourGradeCode: Type.Optional(
                                    Type.String({
                                      description:
                                        '**alphanumeric identifier** of the tour grade of the product that was booked',
                                    }),
                                  ),
                                  tourGradeDescription: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language description** of *this* tour grade',
                                    }),
                                  ),
                                  travelDate: Type.Optional(
                                    Type.String({
                                      description:
                                        '**date** of travel for the product that was booked',
                                    }),
                                  ),
                                  travellerAgeBands: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        ageBandId: Type.Optional(AgeBandIdSchema),
                                        count: Type.Optional(
                                          Type.Integer({
                                            description:
                                              '**number** of travelers in *this* age band',
                                          }),
                                        ),
                                        description: Type.Optional(
                                          Type.String({
                                            description:
                                              '**natural-language description** (singular) of *this* age band',
                                          }),
                                        ),
                                        pluralDescription: Type.Optional(
                                          Type.String({
                                            description:
                                              '**natural-language description** (plural) of *this* age band',
                                          }),
                                        ),
                                        sortOrder: Type.Optional(
                                          Type.Integer({
                                            description: '**sort order** for *this* age band',
                                          }),
                                        ),
                                      }),
                                      { description: '**array** of age band objects' },
                                    ),
                                  ),
                                  voucherKey: Type.Optional(
                                    Type.String({
                                      description:
                                        'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                                    }),
                                  ),
                                  voucherOption: Type.Optional(
                                    Type.String({
                                      description:
                                        '**specifier** of the rules pertaining to the use of the voucher',
                                    }),
                                  ),
                                  voucherRequirements: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language description** of the requirements for using the voucher',
                                    }),
                                  ),
                                  voucherURL: Type.Optional(
                                    Type.String({
                                      description:
                                        '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                                    }),
                                  ),
                                  vouchers: Type.Optional(
                                    Type.String({ description: 'ignore (Viator only)' }),
                                  ),
                                }),
                                { description: '**array** of item summary objects' },
                              ),
                            ),
                            itineraryId: Type.Optional(
                              Type.Integer({ description: 'ignore (Viator only)' }),
                            ),
                            rulesApplied: Type.Optional(
                              Type.String({ description: 'ignore (Viator only)' }),
                            ),
                            sortOrder: Type.Optional(
                              Type.Integer({ description: '**sort order** for *this* result' }),
                            ),
                            totalPrice: Type.Optional(
                              Type.Number({
                                description:
                                  '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                              }),
                            ),
                            totalPriceFormatted: Type.Optional(
                              Type.String({
                                description:
                                  '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                              }),
                            ),
                            totalPriceUSD: Type.Optional(
                              Type.Number({
                                description:
                                  '**numeric merchant total price** of this booking in USD',
                              }),
                            ),
                            userId: Type.Optional(
                              Type.String({ description: 'ignore (Viator only)' }),
                            ),
                            voucherKey: Type.Optional(
                              Type.String({
                                description:
                                  'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                              }),
                            ),
                            voucherURL: Type.Optional(
                              Type.String({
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
      toStandardSchemaV1(
        Type.Object({
          voucherKey: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          itemId: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(
                          Type.Object({
                            ageBandPrices: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  bandId: Type.Optional(BandIdSchema),
                                  maximumCountRequired: Type.Optional(
                                    Type.Integer({
                                      description:
                                        '**maximum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the largest group size you are interested in making a booking for\n',
                                    }),
                                  ),
                                  minimumCountRequired: Type.Optional(
                                    Type.Integer({
                                      description:
                                        '**minimum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the smallest group size you are interested in making a booking for\n',
                                    }),
                                  ),
                                  prices: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        currencyCode: Type.Optional(
                                          Type.String({
                                            description:
                                              '**currency code** for the currency in which pricing is displayed',
                                          }),
                                        ),
                                        merchantNetPrice: Type.Optional(
                                          Type.Number({
                                            description:
                                              '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                          }),
                                        ),
                                        merchantNetPriceFormatted: Type.Optional(
                                          Type.String({
                                            description:
                                              '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                          }),
                                        ),
                                        minNoOfTravellersRequiredForPrice: Type.Optional(
                                          Type.Integer({
                                            description:
                                              "**minimum number of travelers** that this pricing schedule can be applied to; e.g., '3' means that the price is for a group of three people or more",
                                          }),
                                        ),
                                        price: Type.Optional(
                                          Type.Number({
                                            description:
                                              '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                          }),
                                        ),
                                        priceFormatted: Type.Optional(
                                          Type.String({
                                            description:
                                              '**currency-formatted suggested retail price** for *this* age band and the suggested sell price\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                          }),
                                        ),
                                        sortOrder: Type.Optional(
                                          Type.String({
                                            description: '**sort order** for *this* pricing object',
                                          }),
                                        ),
                                      }),
                                      {
                                        description:
                                          '**array** of prices available for *this* age band (based on the min and max count required)',
                                      },
                                    ),
                                  ),
                                  sortOrder: Type.Optional(
                                    Type.Integer({
                                      description: '**sort order** for *this* age band',
                                    }),
                                  ),
                                }),
                                { description: '**array** of age band pricing objects' },
                              ),
                            ),
                            bookingDate: Type.Optional(
                              Type.String({
                                description: '**date** for which to retrieve pricing information',
                              }),
                            ),
                            pricingUnit: Type.Optional(
                              Type.String({
                                description:
                                  "**unit** in which pricing is calculated (currently, only 'per person' is supported)\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n",
                              }),
                            ),
                            sortOrder: Type.Optional(
                              Type.Integer({
                                description: '**sort order** for *this* response object',
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ]),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          bookingDate: Type.Optional(
            Type.String({
              description:
                '**date** for which to retrieve pricing data  (must be in the future) (**note**: this is an optional parameter for normal products; if the date is *not* provided then the nearest available date is determined)',
            }),
          ),
          currencyCode: Type.Optional(
            Type.String({
              description:
                '**currency code** of the currency in which to display pricing information',
            }),
          ),
          productCode: Type.Optional(
            Type.String({
              description:
                '**unique alphanumeric identifier** of the product for which to retrieve the pricing matrix',
            }),
          ),
          tourGradeCode: Type.Optional(
            Type.String({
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Object(
                          {
                            bookingDate: Type.Optional(
                              Type.String({ description: '**date**: of *this* booking' }),
                            ),
                            bookingStatus: Type.Optional(BookingStatusItinerarySchema),
                            distributorRef: Type.Optional(
                              Type.String({
                                description:
                                  '**alphanumeric identifer** of the distributor for *this* booking',
                              }),
                            ),
                            itemSummaries: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  bookingStatus: Type.Optional(BookingStatusItemSchema),
                                  distributorItemRef: Type.Optional(
                                    Type.String({
                                      description:
                                        '**partner-defined distributor item reference identifier**',
                                    }),
                                  ),
                                  itemId: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                                    }),
                                  ),
                                  itineraryId: Type.Optional(
                                    Type.Integer({ description: 'ignore (Viator only)' }),
                                  ),
                                  sortOrder: Type.Optional(
                                    Type.Integer({ description: '**sort order** for *this* item' }),
                                  ),
                                  travelDate: Type.Optional(
                                    Type.String({ description: '**date** of the booking' }),
                                  ),
                                }),
                                { description: '**array** of item summary objects' },
                              ),
                            ),
                            itineraryId: Type.Optional(
                              Type.Integer({ description: 'ignore (Viator only)' }),
                            ),
                            sortOrder: Type.Optional(
                              Type.Integer({
                                description: '**sort order** for *this* response',
                                examples: [
                                  {
                                    $ref: '#/components/examples/product-example-1/value/data/pas',
                                  },
                                ],
                              }),
                            ),
                          },
                          { description: '**object** containing booking status and details' },
                        ),
                      ),
                    }),
                  ]),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            bookingDateFrom: Type.Optional(
              Type.String({
                description: '**earliest date** for *this* booking (must be in the future)',
              }),
            ),
            bookingDateTo: Type.Optional(
              Type.String({
                description: '**latest date** for *this* booking (must be in the future)',
              }),
            ),
            distributorItemRefs: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
              }),
            ),
            distributorRefs: Type.Optional(
              Type.Array(Type.String(), {
                description: '**array** of partner-defined distributor reference identifiers',
              }),
            ),
            itemIds: Type.Optional(
              Type.Array(Type.Integer({ description: '**numeric item identifier**' }), {
                description: '**array** of item identifiers to check',
              }),
            ),
            leadFirstName: Type.Optional(
              Type.String({ description: '**first name** of the lead traveler' }),
            ),
            leadSurname: Type.Optional(
              Type.String({ description: '**surname** of the lead traveler' }),
            ),
            test: Type.Optional(
              Type.Boolean({
                description:
                  '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only (recommended for testing)\n- `false`: (default)\n',
              }),
            ),
          },
          {
            description: '**note**: all items are optional, but at least one needs to be included',
          },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(
                          Type.Object({
                            bookingStatus: Type.Optional(BookingStatusItemSchema),
                            distributorItemRef: Type.Optional(
                              Type.String({
                                description:
                                  '**partner-defined distributor item reference identifier**',
                              }),
                            ),
                            itemId: Type.Optional(
                              Type.Integer({
                                description:
                                  'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                              }),
                            ),
                          }),
                          {
                            description:
                              '**array** containing item ids and their associated booking status object',
                          },
                        ),
                      ),
                    }),
                  ]),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            bookingDateFrom: Type.Optional(
              Type.String({
                description:
                  '**earliest date** for when the booking(s) in question were made (must be in the future)',
              }),
            ),
            bookingDateTo: Type.Optional(
              Type.String({
                description:
                  '**latest date** for when the booking(s) in question were made (must be in the future)',
              }),
            ),
            distributorItemRefs: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
              }),
            ),
            distributorRefs: Type.Optional(
              Type.Array(Type.String(), {
                description: '**array** of partner-defined distributor reference identifiers',
              }),
            ),
            itemIds: Type.Optional(
              Type.Array(Type.Integer({ description: '**numeric item identifier**' }), {
                description:
                  '**array** of booking-reference numbers to check\n\n `itemId` (booking-reference provided by Viator). For more information, see [Booking references](#section/Key-concepts/Booking-references)\n',
              }),
            ),
            leadFirstName: Type.Optional(
              Type.String({ description: '**first name** of the lead traveler' }),
            ),
            leadSurname: Type.Optional(
              Type.String({ description: '**surname** of the lead traveler' }),
            ),
            test: Type.Optional(
              Type.Boolean({
                description:
                  '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only\n- `false`: (default) make a *real* booking, not a test\n',
              }),
            ),
          },
          {
            description: '**note**: all items are optional, but at least one needs to be included',
          },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.String({ description: '**HTML-formatted** voucher content' }),
                      ),
                    }),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          leadLastName: Type.Optional(Type.String()),
          itemId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          embeddedResources: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          voucherKey: Type.Optional(
            Type.String({
              examples: [
                '3299307:93c7f36a56b18ba1068787ba7fb7988da5c8ad08db77604110141ff21498603e:600033670',
              ],
            }),
          ),
          fullHTML: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          mobileVoucher: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
