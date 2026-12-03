import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BookingSchema,
  BookingRequestSchema,
  GenericErrorSchema,
  PaginationSchema,
  UpdateBookingContactRequestSchema,
  UpdateBookingRequestSchema,
  ValidationErrorSchema,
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

export const bookingsHandler = new Hono()
  .get(
    '/bookings',
    describeRoute({
      description:
        "Returns a list of all the bookings you've made.\n\nYou can filter the list based on when bookings were created or last updated, as well as their arrival (`start`) and departure (`end`). These date-based filters allow to narrow down the result with modifiers for less than (`lt`), greater than (`gt`), lower than or equal to (`lte`), greater than or equal to (`gte`) and equal to (`eq`).\n\nExample: Adding the query parameters `start[gt]=2021-05-20&updated[lte]=2020-11-20T11:11:00.000Z` would return bookings arriving after May 20th, 2020 that were updated before or on November 20th, 2020 at 11:11 am UTC.\n\nYou can specify the **sorting order** in which bookings are returned:\n* This is done by using the `sortBy` query parameter.\n* Results can be sorted by `createdAt` and `updatedAt`\n* The parameter allows for a comma-separated list of arguments with `:asc` (ascending, the default if no sorting is specified) and `:desc` (descending) modifiers.",
      operationId: 'listBookings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'List of bookings': {
                  value: {
                    data: [
                      {
                        bookedRooms: [
                          {
                            adults: 1,
                            cancellationPolicies: [
                              {
                                end: '2020-12-17 23:59:59.999',
                                fee: {
                                  count: 100,
                                  price: { amount: 9500, currency: { code: 'EUR' } },
                                  type: 'PERCENTAGE',
                                },
                                formatted: 'Non-refundable after October 19, 2021 00:00',
                                start: '2020-12-15 23:59:59.999',
                              },
                            ],
                            notes: {
                              fromGuest: 'Please add an extra bed to this room',
                              fromSeller: '',
                            },
                            rate: {
                              cancellationPolicies: [
                                {
                                  end: '2020-12-17 23:59:59.999',
                                  fee: {
                                    count: 100,
                                    price: { amount: 9500, currency: { code: 'EUR' } },
                                    type: 'PERCENTAGE',
                                  },
                                  formatted: 'Non-refundable after October 19, 2021 00:00',
                                  start: '2020-12-15 23:59:59.999',
                                },
                              ],
                              components: [
                                { formatted: 'Breakfast', includedInRate: true, type: 'BREAKFAST' },
                              ],
                              end: '2021-11-23',
                              hotelAgreement: null,
                              maxOccupancy: 2,
                              rateId: 'i8fIZ277SPDq4UohuxAft5Sr29UhMvyc0VypRxLiRFLoTk0XHmEbgSQ',
                              retailRate: {
                                taxesAndFees: {
                                  includedInRate: [
                                    {
                                      category: 'VAT',
                                      charge: { amount: 9500, currency: { code: 'EUR' } },
                                      formatted: '10% VAT',
                                    },
                                  ],
                                  payAtHotel: [
                                    {
                                      category: 'VAT',
                                      charge: { amount: 9500, currency: { code: 'EUR' } },
                                      formatted: '10% VAT',
                                    },
                                  ],
                                },
                                total: { amount: 9500, currency: { code: 'EUR' } },
                              },
                              sellerCommissionPercentage: 9.5,
                              start: '2021-11-20',
                            },
                            roomType: {
                              name: 'Penthouse Suite',
                              roomTypeId: 'd5b192ce-c45f-46da-abf5-3880b429b7cc',
                            },
                            sellerToImpalaPayment: { amount: 9500, currency: { code: 'EUR' } },
                          },
                        ],
                        bookingId: 'IM-0199-00000103',
                        cancellation: {
                          fee: {
                            count: 100,
                            price: { amount: 9500, currency: { code: 'EUR' } },
                            type: 'PERCENTAGE',
                          },
                        },
                        contact: {
                          contactId: '3c8aa2ff-5e5e-4f23-bcfc-9036ba818a84',
                          email: 'jocelin.carreon.crespo@example.com',
                          firstName: 'Jocelín',
                          lastName: 'Carreón Sample',
                        },
                        createdAt: '2020-10-20T12:38:22Z',
                        end: '2020-10-24',
                        hotel: {
                          address: {
                            city: 'Impalaland',
                            country: 'GBR',
                            countryName: 'United Kingdom',
                            line1: '12 Sample Avenue',
                            line2: 'string',
                            postalCode: '12345',
                            region: 'string',
                          },
                          hotelId: '60a06628-2c71-44bf-9685-efbd2df4179e',
                          href: '/v1/hotels/60a06628-2c71-44bf-9685-efbd2df4179e',
                          images: [
                            {
                              altText: 'A photo of an object',
                              height: 4000,
                              url: 'https://cdn.impala.travel/ckhlsuxbb000b3b666rr9ussq.jpg',
                              width: 4000,
                            },
                          ],
                          location: { latitude: 58.386186, longitude: -9.952549 },
                          name: 'Impala Minimalist Palace',
                          starRating: 2.5,
                        },
                        hotelConfirmationCode: '04M3995',
                        notes: { fromGuest: 'I am travelling with my family', fromSeller: '' },
                        start: '2020-10-21',
                        status: 'ACCEPTED',
                        updatedAt: '2020-10-22T20:12:33Z',
                      },
                    ],
                    pagination: {
                      count: 10,
                      next: '/v1/hotels?size=20&offset=120',
                      prev: '/v1/hotels?size=20&offset=80',
                      total: 1500,
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Array(BookingSchema), pagination: PaginationSchema }),
                ),
              ),
            },
          },
          description:
            'Returns a paginated list of bookings (filtered based on your query parameters).',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Validation error': {
                  summary: 'Bad request',
                  value: {
                    code: 'VALIDATION_ERROR',
                    message:
                      '"start" must be in YYYY-MM-DD format. "foo" is not allowed. "lorem" missing required peer "ipsum"',
                    validations: [
                      {
                        code: 'DATE_FORMAT',
                        message: '"start" must be in YYYY-MM-DD format',
                        property: 'start',
                      },
                      { code: 'OBJECT_UNKNOWN', message: '"foo" is not allowed', property: 'foo' },
                      {
                        code: 'OBJECT_WITH',
                        message: '"lorem" missing required peer "ipsum"',
                        property: 'lorem',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ValidationErrorSchema)),
            },
          },
          description:
            "Your request wasn't formatted correctly and therefore couldn't be processed. This most frequently happens when query parameters or request body values are missing, incorrectly formatted or added where they don't exist (e.g. due to typos). We're including a list of `validations` to point out where things are going wrong and should be fixed.",
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                'API key invalid': { value: { message: 'Invalid authentication credentials' } },
                'API key missing': { value: { message: 'No API key found in request' } },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            "Your request was sent without or with an incorrect API key. This most frequently happens when the `x-api-key` header wasn't added or contains an incorrect value. This might also happen if you're trying to access the production API endpoints with a sandbox API key or vice versa.",
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Internal Server Error': {
                  summary: 'Server has encountered an internal error.',
                  value: { message: 'Internal Server Error' },
                },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            'An internal server error within the Impala platform has occurred. Our team will investigate the error.\nWe recommend that you contact us at support@impala.travel with the x-correlation-id value contained\nwithin the response headers. Sending us this value will allow us to identify the precise error you encountered.',
        },
      },
      summary: 'List all bookings',
      tags: ['Bookings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.Object({})),
          end: Type.Optional(Type.Object({})),
          created: Type.Optional(Type.Object({})),
          updated: Type.Optional(Type.Object({})),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortBy: Type.Optional(
            Type.String({ examples: ['createdAt:desc,updatedAt:asc'], default: 'createdAt:asc' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookings',
    describeRoute({
      description:
        "Creates a booking for for the rate and dates you specify in the request body.\n\nYou'll need a `roomTypes[].rates[].rateId` that's bookable for those dates, which you can find using the [Retrieve a hotel](https://docs.impala.travel/docs/booking-api/spec/openapi.seller.yaml/paths/~1hotels~1%7BhotelId%7D/get) endpoint.\n\nIf you have provided a credit card on the dashboard then **Impala will send the booking to the hotel immediately**. We'll ensure payment is taken care of before your guest arrives at the hotel.\n\n* Your guest needs to be **paying you** the rate specified in `retailRate` (as listed in the [Retrieve a hotel](https://docs.impala.travel/docs/booking-api/spec/openapi.seller.yaml/paths/~1hotels~1%7BhotelId%7D/get) response) before you submit this request.\n* Once your request is received and the booking is confirmed, **Impala will charge you** as the seller this `retailRate` minus the `sellerCommissionPercentage` (which is the affiliate commission you get to keep). We'll use the business credit card you've added to your account as payment method for this.\n* The difference between the amount you charge your guest (`retailRate`, e.g. 200 €) and what Impala charges you (`retailRate` minus `sellerCommissionPercentage`, e.g. 200 €) is your commission (in this example: 20 €) to keep.\n\nYou can find more information on how money flows between your guest and you, and you and Impala, [in this article](https://impala.stoplight.io/docs/booking-api/branches/v1.003/docs/good-to-know/payments-and-commissions.md)\n\n<!-- theme: warning -->\n\n> **This request might take up to 20 seconds to load.** While we work to return a response to your request within milliseconds in most cases, some bookings require us to re-verify current pricing in real-time and doing so might take up to 20 seconds. Please make sure your app handles this waiting state appropriately.",
      operationId: 'createBooking',
      responses: {
        '202': {
          content: {
            'application/json': {
              examples: {
                'Booking created (paid via guest)': {
                  $ref: '#/components/examples/BookingCreatedExampleWithPaymentBearerToken',
                },
                'Booking created (paid via you)': {
                  $ref: '#/components/examples/BookingCreatedExample',
                },
              },
              schema: resolver(toStandardSchemaV1(BookingSchema)),
            },
          },
          description:
            "We've created the booking and are returning some of its details in the response body.",
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Incorrect date range': {
                  value: {
                    code: 'BAD_REQUEST',
                    message: 'There must be rate for each different day of the stay.',
                  },
                },
                'Invalid rate ID': {
                  value: {
                    code: 'BAD_REQUEST',
                    message:
                      'Incorrect rate id provided. 47vP4lpKjW1giRX3ns6PSfoDwhccLqdzvRdMNNmCiaGaWK1DuFUm2qDvq is not a valid rate id',
                  },
                },
                'No remaining allocations': {
                  value: {
                    code: 'BAD_REQUEST',
                    message: "No allocations remaining for dealId 'D123456'",
                  },
                },
                "Room can't accommodate occupancy": {
                  value: {
                    code: 'BAD_REQUEST',
                    message:
                      'The requested guest count exceeds the maximum occupancy for one or more rooms',
                  },
                },
                'Validation error': {
                  summary: 'Bad request',
                  value: {
                    code: 'VALIDATION_ERROR',
                    message:
                      '"start" must be in YYYY-MM-DD format. "foo" is not allowed. "lorem" missing required peer "ipsum"',
                    validations: [
                      {
                        code: 'DATE_FORMAT',
                        message: '"start" must be in YYYY-MM-DD format',
                        property: 'start',
                      },
                      { code: 'OBJECT_UNKNOWN', message: '"foo" is not allowed', property: 'foo' },
                      {
                        code: 'OBJECT_WITH',
                        message: '"lorem" missing required peer "ipsum"',
                        property: 'lorem',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ValidationErrorSchema)),
            },
          },
          description:
            "Your request wasn't formatted correctly and therefore couldn't be processed. This most frequently happens when query parameters or request body values are missing, incorrectly formatted or added where they don't exist (e.g. due to typos). We're including a list of `validations` to point out where things are going wrong and should be fixed. ",
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                'API key invalid': { value: { message: 'Invalid authentication credentials' } },
                'API key missing': { value: { message: 'No API key found in request' } },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            "Your request was sent without or with an incorrect API key. This most frequently happens when the `x-api-key` header wasn't added or contains an incorrect value. This might also happen if you're trying to access the production API endpoints with a sandbox API key or vice versa.",
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description:
            'You are not authorized to use this service. Please contact support@impala.travel to gain access.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Internal Server Error': {
                  summary: 'Server has encountered an internal error.',
                  value: { message: 'Internal Server Error' },
                },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            'An internal server error within the Impala platform has occurred. Our team will investigate the error.\nWe recommend that you contact us at support@impala.travel with the x-correlation-id value contained\nwithin the response headers. Sending us this value will allow us to identify the precise error you encountered.',
        },
      },
      summary: 'Create a booking',
      tags: ['Bookings'],
    }),
    validator('json', toStandardSchemaV1(BookingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookings/:bookingId',
    describeRoute({
      description: 'Returns all details for the specified booking.',
      operationId: 'retrieveBooking',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Confirmed booking': { $ref: '#/components/examples/BookingCreatedExample' },
              },
              schema: resolver(toStandardSchemaV1(BookingSchema)),
            },
          },
          description: 'Returns the requested booking.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Validation error': {
                  summary: 'Bad request',
                  value: {
                    code: 'VALIDATION_ERROR',
                    message:
                      '"start" must be in YYYY-MM-DD format. "foo" is not allowed. "lorem" missing required peer "ipsum"',
                    validations: [
                      {
                        code: 'DATE_FORMAT',
                        message: '"start" must be in YYYY-MM-DD format',
                        property: 'start',
                      },
                      { code: 'OBJECT_UNKNOWN', message: '"foo" is not allowed', property: 'foo' },
                      {
                        code: 'OBJECT_WITH',
                        message: '"lorem" missing required peer "ipsum"',
                        property: 'lorem',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ValidationErrorSchema)),
            },
          },
          description:
            "Your request wasn't formatted correctly and therefore couldn't be processed. This most frequently happens when query parameters or request body values are missing, incorrectly formatted or added where they don't exist (e.g. due to typos). We're including a list of `validations` to point out where things are going wrong and should be fixed.",
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                'API key invalid': { value: { message: 'Invalid authentication credentials' } },
                'API key missing': { value: { message: 'No API key found in request' } },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            "Your request was sent without or with an incorrect API key. This most frequently happens when the `x-api-key` header wasn't added or contains an incorrect value. This might also happen if you're trying to access the production API endpoints with a sandbox API key or vice versa.",
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Booking not found': {
                  summary: 'Not found',
                  value: {
                    code: 'NOT_FOUND',
                    message: 'Cannot find booking with reference IM-0576-00000000',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            "You've likely requested a booking that doesn't exist. This might be because of a typo in the booking ID. Impala booking IDs start with `IM-` for real-life bookings and `SANDBOX-` for all bookings created in our sandbox environment (e.g. `/bookings/IM-0576-00000601`).",
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Internal Server Error': {
                  summary: 'Server has encountered an internal error.',
                  value: { message: 'Internal Server Error' },
                },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            'An internal server error within the Impala platform has occurred. Our team will investigate the error.\nWe recommend that you contact us at support@impala.travel with the x-correlation-id value contained\nwithin the response headers. Sending us this value will allow us to identify the precise error you encountered.',
        },
      },
      summary: 'Retrieve a booking',
      tags: ['Bookings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookingId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookings/:bookingId',
    describeRoute({
      description:
        "<!-- theme: danger -->\n\n> Updates the specified booking with immediate effect. This action might result in a cancellation charge being charged.\n\n> Please note that if you wish to change the contact details associated with a booking, you should use the [Change a Booking's Contact Details](https://docs.impala.travel/docs/booking-api/spec/openapi.seller.yaml/paths/~1bookings~1%7BbookingId%7D~1booking-contact/put) endpoint.\n\nChanges / updates a confirmed booking with the details you provide in the request body.\n\nWhen your guest needs to change their booking, you can use this endpoint to change any of the details you initially supplied when you [made their booking](https://docs.impala.travel/docs/booking-api/spec/openapi.seller.yaml/paths/~1bookings/post), e.g. you'll need to query for availability and use the `roomTypes[].rates[].rateId` that are available currently for their new stay dates. Any new rates selected must be for the same hotel as the original booking.\n\nA booking cannot be updated on or after the check in day of the original or new stay.\n\nIn addition, we require you do supply a `updateBookingVersionAtTimestamp` field with the `updatedAt` timestamp of the booking. You can find this value by looking up the booking via the [Retrieve a booking](https://docs.impala.travel/docs/booking-api/spec/openapi.seller.yaml/paths/~1bookings~1%7BbookingId%7D/get) endpoint. This is to avoid race conditions where another update might have happened since the last time you have checked for the current details of this booking.\n\nThe `status` of this booking will switch back to `PENDING` until we have submitted and confirmed the new details with the hotel.\n\n<!-- theme: warning -->\n\n> **This request might take up to 20 seconds to load.** While we work to return a response to your request within milliseconds in most cases, some bookings require us to re-verify current pricing in real-time and doing so might take up to 20 seconds. Please make sure your app handles this waiting state appropriately.",
      operationId: 'updateBooking',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Booking created': { $ref: '#/components/examples/BookingCreatedExample' },
              },
              schema: resolver(toStandardSchemaV1(BookingSchema)),
            },
          },
          description:
            "We've submitted the change to the hotel and are returning some of its details in the response body.",
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Incorrect date range': {
                  value: {
                    code: 'BAD_REQUEST',
                    message: 'There must be rate for each different day of the stay.',
                  },
                },
                'Invalid rate ID': {
                  value: {
                    code: 'BAD_REQUEST',
                    message:
                      'Incorrect rate id provided. 47vP4lpKjW1giRX3ns6PSfoDwhccLqdzvRdMNNmCiaGaWK1DuFUm2qDvq is not a valid rate id',
                  },
                },
                'Requires guest payment': {
                  value: {
                    code: 'BAD_REQUEST',
                    message: 'Cannot change a booking requires guest payment',
                  },
                },
                "Room can't accommodate occupancy": {
                  value: {
                    code: 'BAD_REQUEST',
                    message:
                      'The requested guest count exceeds the maximum occupancy for one or more rooms',
                  },
                },
                'Validation error': {
                  summary: 'Bad request',
                  value: {
                    code: 'VALIDATION_ERROR',
                    message:
                      '"start" must be in YYYY-MM-DD format. "foo" is not allowed. "lorem" missing required peer "ipsum"',
                    validations: [
                      {
                        code: 'DATE_FORMAT',
                        message: '"start" must be in YYYY-MM-DD format',
                        property: 'start',
                      },
                      { code: 'OBJECT_UNKNOWN', message: '"foo" is not allowed', property: 'foo' },
                      {
                        code: 'OBJECT_WITH',
                        message: '"lorem" missing required peer "ipsum"',
                        property: 'lorem',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ValidationErrorSchema)),
            },
          },
          description:
            "Your request was invalid or wasn't formatted correctly and therefore couldn't be processed. This most frequently happens when query parameters or request body values are missing, incorrectly formatted or added where they don't exist (e.g. due to typos). We're including a list of `validations` to point out where things are going wrong and should be fixed. ",
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                'API key invalid': { value: { message: 'Invalid authentication credentials' } },
                'API key missing': { value: { message: 'No API key found in request' } },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            "Your request was sent without or with an incorrect API key. This most frequently happens when the `x-api-key` header wasn't added or contains an incorrect value. This might also happen if you're trying to access the production API endpoints with a sandbox API key or vice versa.",
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Booking not found': {
                  summary: 'Not found',
                  value: { code: 'NOT_FOUND', message: 'Cannot find booking' },
                },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Internal Server Error': {
                  summary: 'Server has encountered an internal error.',
                  value: { message: 'Internal Server Error' },
                },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            'An internal server error within the Impala platform has occurred. Our team will investigate the error.\nWe recommend that you contact us at support@impala.travel with the x-correlation-id value contained\nwithin the response headers. Sending us this value will allow us to identify the precise error you encountered.',
        },
      },
      summary: 'Change a booking',
      tags: ['Bookings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookingId: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateBookingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookings/:bookingId',
    describeRoute({
      description:
        "<!-- theme: danger -->\n\n> Cancels the specified booking with immediate effect. This action might result in a cancellation charge being charged.\n\nSubmitting this request means we'll notify the hotel of the cancellation and that they won't expect your guest.\n\nYou can use `GET /bookings/{bookingId}`to see the cancellation policies that apply to a booking at a given point in time. Please note that cancelling a booking will incur a cancellation fee according to the rules that apply at the time of cancellation. You can find the cancellation fee that has been charged in the response of this call in the `cancellation.fee` object.\n\nIf the booking you cancelled allows for a partial or full refund, we'll credit your Impala balance with the amount we charged you as the seller of this booking – meaning we'll deduct the amount the next time we're requesting payment for the sum of all the bookings you made.",
      operationId: 'cancelBooking',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'Cancelled booking': { $ref: '#/components/examples/CancelledBooking' } },
              schema: resolver(toStandardSchemaV1(BookingSchema)),
            },
          },
          description:
            'Returns the cancelled booking. This includes the `cancellation.fee` object with details on the fee for this cancellation (most frequently this means either a zero fee, so the booking is fully refundable, or the full amount of the stay is due as a fee, meaning the booking was non-refundable).',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Validation error': {
                  summary: 'Bad request',
                  value: {
                    code: 'VALIDATION_ERROR',
                    message:
                      '"start" must be in YYYY-MM-DD format. "foo" is not allowed. "lorem" missing required peer "ipsum"',
                    validations: [
                      {
                        code: 'DATE_FORMAT',
                        message: '"start" must be in YYYY-MM-DD format',
                        property: 'start',
                      },
                      { code: 'OBJECT_UNKNOWN', message: '"foo" is not allowed', property: 'foo' },
                      {
                        code: 'OBJECT_WITH',
                        message: '"lorem" missing required peer "ipsum"',
                        property: 'lorem',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ValidationErrorSchema)),
            },
          },
          description:
            "Your request wasn't formatted correctly and therefore couldn't be processed. This most frequently happens when query parameters or request body values are missing, incorrectly formatted or added where they don't exist (e.g. due to typos). We're including a list of `validations` to point out where things are going wrong and should be fixed.",
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                'API key invalid': { value: { message: 'Invalid authentication credentials' } },
                'API key missing': { value: { message: 'No API key found in request' } },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            "Your request was sent without or with an incorrect API key. This most frequently happens when the `x-api-key` header wasn't added or contains an incorrect value. This might also happen if you're trying to access the production API endpoints with a sandbox API key or vice versa.",
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                'Booking started in the past': {
                  summary: 'No access',
                  value: {
                    code: 'FORBIDDEN',
                    message: "The booking's arrival date is in the past",
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            "This booking can't be cancelled. This most frequently happens when you're trying to cancel a booking that has already started. Impala allows you to handle booking management up to a guest's arrival. Once the guest is staying or due arrival, please contact the hotel directly for questions around their current stay.",
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Booking not found': {
                  summary: 'Not found',
                  value: { code: 'NOT_FOUND', message: 'Cannot find booking' },
                },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Internal Server Error': {
                  summary: 'Server has encountered an internal error.',
                  value: { message: 'Internal Server Error' },
                },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            'An internal server error within the Impala platform has occurred. Our team will investigate the error.\nWe recommend that you contact us at support@impala.travel with the x-correlation-id value contained\nwithin the response headers. Sending us this value will allow us to identify the precise error you encountered.',
        },
      },
      summary: 'Cancel a booking',
      tags: ['Bookings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookingId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookings/:bookingId/booking-contact',
    describeRoute({
      description:
        'Updates a confirmed booking with the booking contact details you provide in the request body.\n\nIn addition, we require you to supply a `updateBookingVersionAtTimestamp` field with the `updatedAt` timestamp of the booking. You can find this value by looking up the booking via the [Retrieve a booking](https://docs.impala.travel/docs/booking-api/spec/openapi.seller.yaml/paths/~1bookings~1%7BbookingId%7D/get) endpoint. This is to avoid race conditions where another update might have happened since the last time you have checked for the current details of this booking.',
      operationId: 'updateBookingContact',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Booking created': { $ref: '#/components/examples/BookingCreatedExample' },
              },
              schema: resolver(toStandardSchemaV1(BookingSchema)),
            },
          },
          description:
            "We've submitted the change to the hotel and are returning the booking details in the response body.",
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Validation error': {
                  summary: 'Bad request',
                  value: {
                    code: 'VALIDATION_ERROR',
                    message:
                      '"start" must be in YYYY-MM-DD format. "foo" is not allowed. "lorem" missing required peer "ipsum"',
                    validations: [
                      { code: 'OBJECT_UNKNOWN', message: '"foo" is not allowed', property: 'foo' },
                      {
                        code: 'OBJECT_WITH',
                        message: '"lorem" missing required peer "ipsum"',
                        property: 'lorem',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ValidationErrorSchema)),
            },
          },
          description:
            "Your request was invalid or wasn't formatted correctly and therefore couldn't be processed. This most frequently happens when query parameters or request body values are missing, incorrectly formatted or added where they don't exist (e.g. due to typos). We're including a list of `validations` to point out where things are going wrong and should be fixed. ",
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                'API key invalid': { value: { message: 'Invalid authentication credentials' } },
                'API key missing': { value: { message: 'No API key found in request' } },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            "Your request was sent without or with an incorrect API key. This most frequently happens when the `x-api-key` header wasn't added or contains an incorrect value. This might also happen if you're trying to access the production API endpoints with a sandbox API key or vice versa.",
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Booking not found': {
                  summary: 'Not found',
                  value: { code: 'NOT_FOUND', message: 'Cannot find booking' },
                },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Internal Server Error': {
                  summary: 'Server has encountered an internal error.',
                  value: { message: 'Internal Server Error' },
                },
              },
              schema: resolver(toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            'An internal server error within the Impala platform has occurred. Our team will investigate the error.\nWe recommend that you contact us at support@impala.travel with the x-correlation-id value contained\nwithin the response headers. Sending us this value will allow us to identify the precise error you encountered.',
        },
      },
      summary: 'Change a booking contact',
      tags: ['Bookings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookingId: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateBookingContactRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
