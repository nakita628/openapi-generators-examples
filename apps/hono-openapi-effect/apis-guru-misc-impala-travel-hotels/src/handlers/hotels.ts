import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  GenericErrorSchema,
  HotelFullDetailSchema,
  PaginationSchema,
  ValidationErrorSchema,
  NotFoundResponseResponse,
  RatePlanOKResponseResponse,
  RatePlansBadRequestResponseResponse,
  RatePlansOKResponseResponse,
} from '../components'

export const hotelsHandler = new Hono()
  .get(
    '/hotels',
    describeRoute({
      description:
        'Returns a list of all hotels worldwide that can be booked through Impala.\n\nYou can **filter** the results:\n\n* Adding `longitude`, `latitude` and a `radius` (in meters) query parameters will filter the results to hotels around this location.\n* Adding `start` and `end` dates (in ISO 8601 notation, e.g. `2021-12-31`) for the expected arrival and departure dates of your guests will limit the results to hotels that have at least one room bookable for this timeframe.\n* Adding `starRating`, `name` or `country` allows you to filter to hotels based on these values (e.g. `?starRating[gte]=4&name[like]=palace` for hotels with a rating of 4 or up with a name containing "palace")\n* Adding `hotelIds` allows you to limit the results to include only hotels with the ids listed. Its value should be a comma-separated list of hotel ids (e.g. `?hotelIds[]=hotelIdA,hotelIdB`)\n\n* Adding `contractable` allows you to filter to hotels that you can directly negotiate with through our [deals feature](https://docs.impala.travel/docs/booking-api/ZG9jOjcyNjgzMTA-contracting-with-hotels). (e.g `?contractable=true` or `?contractable=false`)\n\nYou can specify the **sorting order** in which hotels are returned:\n* This is done by using the `sortBy` query parameter.\n* Results can be sorted by `name` alphabetically, star `rating` and `distance_m` (in meters from the specified latitude/longitude location).\n* The parameter allows for a comma-separated list of arguments with optional `:asc` (ascending, the default if the modifier is omitted) and `:desc` (descending) modifiers.\n\nIf no hotels match your filter criteria, an empty array will be returned.',
      operationId: 'listHotels',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'List of available hotels': { $ref: '#/components/examples/ExampleHotels' },
                'No hotels available': { $ref: '#/components/examples/NoHotelsAvailable' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(HotelFullDetailSchema)),
                    pagination: Schema.optionalKey(PaginationSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Returns a paginated list of hotels.',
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
              schema: resolver(Schema.toStandardSchemaV1(ValidationErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)),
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
                  value: { message: 'InternalServerError' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            'An internal server error within the Impala platform has occurred. Our team will investigate the error.\nWe recommend that you contact us at support@impala.travel with the x-correlation-id value contained\nwithin the response headers. Sending us this value will allow us to identify the precise error you encountered.',
        },
      },
      summary: 'List all hotels',
      tags: ['Hotels'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.Struct({})),
          starRating: Schema.optionalKey(Schema.Struct({})),
          country: Schema.optionalKey(Schema.Struct({})),
          start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-20'] })),
          end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-22'] })),
          latitude: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(-90), Schema.isLessThanOrEqualTo(90))
              .annotate({ jsonSchemaExamples: [58.386186] }),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(-180), Schema.isLessThanOrEqualTo(180))
              .annotate({ jsonSchemaExamples: [-9.952549] }),
          ),
          radius: Schema.optionalKey(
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
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({ jsonSchemaExamples: [25000] }),
          ),
          hotelIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['8a39290a-bcd0-461e-92c6-38e71a06d2f7'],
                  }),
                ),
              ),
            ).annotate({
              jsonSchemaExamples: [
                ['0e25533a-2db2-4894-9db1-4c1ff92d798c,77c272b6-18e6-4036-b9c3-7fc5454e3f6a'],
              ],
            }),
          ),
          created: Schema.optionalKey(Schema.Struct({})),
          updated: Schema.optionalKey(Schema.Struct({})),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [40] }),
          offset: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [25] }),
          sortBy: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('createdAt:desc')),
          ).annotate({ jsonSchemaExamples: ['name:asc,distance_m:desc'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hotels/:hotelId',
    describeRoute({
      description:
        'Returns the full content, room types and rates for the specified hotel.\n\nWhen querying the hotels API you can query with or without dates. Where querying with dates requires providing valid values for the `start` and `end` parameters. Requests without these values will be considered a query without dates.\n\n**Querying without dates:**\n\nWhen you query without dates, the search result will include all properties that match your request. Including all content that is associated with those properties. However you will find that the `rates` attribute for each room will always be empty.\n\n**Querying with dates:**\n\nWhen you query with dates, the search result will include all properties that match your request, including all content that is associated with those properties. Rooms which do not have available prices for the provided dates will appear with an empty `rates` array.\n\nFor rooms where there are available prices the `rates` array will include both the public rates of the hotel, along with prices that come from deals in which you are participating. This would include private deals which you have negotiated with a hotel, along with Impala deals which you have been verified for.\n\nUsing the `rateId` of any of those rates, you can use the [Create a booking](https://docs.impala.travel/docs/booking-api/spec/openapi.seller.yaml/paths/~1bookings/post) endpoint to make a booking.',
      operationId: 'retrieveHotel',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'List Single Hotel': { $ref: '#/components/examples/ExampleHotel' } },
              schema: resolver(Schema.toStandardSchemaV1(HotelFullDetailSchema)),
            },
          },
          description: 'Returns the requested hotel.',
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
              schema: resolver(Schema.toStandardSchemaV1(ValidationErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            "Your request was sent without or with an incorrect API key. This most frequently happens when the `x-api-key` header wasn't added or contains an incorrect value. This might also happen if you're trying to access the production API endpoints with a sandbox API key or vice versa.",
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                fail: { summary: 'No access', value: { message: 'Forbidden resource' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description: 'Forbidden',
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
              schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)),
            },
          },
          description:
            'An internal server error within the Impala platform has occurred. Our team will investigate the error.\nWe recommend that you contact us at support@impala.travel with the x-correlation-id value contained\nwithin the response headers. Sending us this value will allow us to identify the precise error you encountered.',
        },
      },
      summary: 'Retrieve a hotel',
      tags: ['Hotels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ hotelId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-20'] })),
          end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-22'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hotels/:hotelId/rate-plans',
    describeRoute({
      description:
        "Returns a list of all rate plans available for you for a hotel.\n\nRate plans are products the hotel is offering. They typically consist of a combination of restrictiveness in case of cancellations or changes, the time they're bookable, minimum or maximum length of stay restrictions (e.g. week-long bookings), included components like breakfast or dinner and/or the conditions under which the room can be sold (e.g. private rates that can only be offered and sold to a closed user group behind login).\n\nExamples of rate plans:\n\n* Non-refundable room rate that includes breakfast\n* Room-only rate with free cancellation up to 14 days before arrival\n\nFor each such rate plan this endpoint returns the room types it's available for, alongside prices for each date and occupancy that can be sold – or the information that the room isn't available (closed) for a certain date.\n\nFor the vast majority of our customers, availability searches using the [List all hotels](https://docs.impala.travel/docs/booking-api/spec/openapi.seller.yaml/paths/~1hotels/get) endpoint are the best choice. It accepts the dates your guest is looking for and provides the rates to display.\n\nThis endpoint can help augment this for two additional use cases:\n\nThis endpoint allows you to query rate prices for all future dates in one go, making it a great choice to feed availability information and prices into your own system or displaying a rate calender to guide your guests to gain an overview of future availability and prices.",
      operationId: 'listRatePlansForHotel',
      responses: {
        '200': RatePlansOKResponseResponse,
        '400': RatePlansBadRequestResponseResponse,
        '404': NotFoundResponseResponse,
      },
      summary: 'List all rate plans (rate calendar) for a hotel (Beta endpoint)',
      tags: ['Rate Calendar'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ hotelId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedAt: Schema.optionalKey(Schema.Struct({})),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [40] }),
          offset: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [25] }),
          start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
          end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
          roomId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hotels/:hotelId/rate-plans/:ratePlanId',
    describeRoute({
      description:
        "Returns a single rate plan available for you for a hotel.\n\nRate plans are products the hotel is offering. They typically consist of a combination of restrictiveness in case of cancellations or changes, the time they're bookable, minimum or maximum length of stay restrictions (e.g. week-long bookings), included components like breakfast or dinner and/or the conditions under which the room can be sold (e.g. private rates that can only be offered and sold to a closed user group behind login).\n\nExamples of rate plans:\n\n* Non-refundable room rate that includes breakfast\n* Room-only rate with free cancellation up to 14 days before arrival\n\nThis endpoint returns a singular available rate plan.",
      operationId: 'listRatePlanForHotelForRatePlanId',
      responses: {
        '200': RatePlanOKResponseResponse,
        '400': RatePlansBadRequestResponseResponse,
        '404': NotFoundResponseResponse,
      },
      summary: 'List a rate plan (rate calendar) for a hotel (Beta endpoint).',
      tags: ['Rate Calendar'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hotelId: Schema.String.check(Schema.isUUID()),
          ratePlanId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedAt: Schema.optionalKey(Schema.Struct({})),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [40] }),
          offset: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [25] }),
          start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
          end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
          roomTypeId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
