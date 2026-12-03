import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'data?': type(HotelFullDetailSchema).array(),
                  'pagination?': PaginationSchema,
                }),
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
              schema: resolver(ValidationErrorSchema),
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
              schema: resolver(GenericErrorSchema),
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
              schema: resolver(GenericErrorSchema),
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
      type({
        'name?': type({}),
        'starRating?': type({}),
        'country?': type({}),
        'start?': 'string',
        'end?': 'string',
        'latitude?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= -90 & number <= 90'),
        'longitude?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= -180 & number <= 180'),
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'hotelIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'created?': type({}),
        'updated?': type({}),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 300'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sortBy?': 'string',
      }),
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
              schema: resolver(HotelFullDetailSchema),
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
              schema: resolver(ValidationErrorSchema),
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
              schema: resolver(GenericErrorSchema),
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
              schema: resolver(GenericErrorSchema),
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
              schema: resolver(GenericErrorSchema),
            },
          },
          description:
            'An internal server error within the Impala platform has occurred. Our team will investigate the error.\nWe recommend that you contact us at support@impala.travel with the x-correlation-id value contained\nwithin the response headers. Sending us this value will allow us to identify the precise error you encountered.',
        },
      },
      summary: 'Retrieve a hotel',
      tags: ['Hotels'],
    }),
    validator('param', type({ hotelId: 'string.uuid' })),
    validator('query', type({ 'start?': 'string', 'end?': 'string' })),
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
    validator('param', type({ hotelId: 'string.uuid' })),
    validator(
      'query',
      type({
        'updatedAt?': type({}),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 300'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'start?': 'string',
        'end?': 'string',
        'roomId?': 'string.uuid',
      }),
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
      type({
        hotelId: 'string.uuid',
        ratePlanId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'updatedAt?': type({}),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 300'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'start?': 'string',
        'end?': 'string',
        'roomTypeId?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
