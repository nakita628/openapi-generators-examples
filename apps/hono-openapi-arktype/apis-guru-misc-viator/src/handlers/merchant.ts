import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BasicErrorModelSchema } from '../components'

export const merchantHandler = new Hono().post(
  '/merchant/cancellation',
  describeRoute({
    deprecated: true,
    description:
      'Cancel a booking\n**Note**: This service has been replaced by the [cancellationReasons](#operation/cancellationReasons), [bookingQuote](#operation/bookingQuote) and [cancelBooking](#operation/cancelBooking) endpoints\n',
    operationId: 'merchantCancellation',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type(BasicErrorModelSchema).and(
                type({
                  'data?': type({
                    'cancelItems?': type(
                      type({
                        'cancellationResponseDescription?': type('string').describe(
                          'See Response codes table',
                        ),
                        'cancellationResponseStatusCode?': type('string').describe(
                          'See [cancellation response codes table](#cancellation-response-status-codes-and-their-meanings)',
                        ),
                        'distributorItemRef?': type('string').describe(
                          '**alphanumeric reference code** of the distributor item',
                        ),
                        'itemId?': type('string').describe(
                          '**numeric identifier** of the item to cancel',
                        ),
                      }),
                    )
                      .array()
                      .describe('**array** of items to be cancelled'),
                    'distributorRef?': type('string').describe(
                      '**reference code** for the distributor',
                    ),
                    'itineraryId?': type('number.integer').describe(
                      '**numeric** identifier for the itinerary',
                    ),
                  }),
                }),
              ),
            ),
          },
        },
        description: 'Success',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              type(BasicErrorModelSchema).and(
                type({
                  'data?': type({
                    'cancellationResponseDescription?': type('string').describe(
                      '**natural-language description** for this response (see response codes table)',
                    ),
                    'cancellationResponseStatusCode?': type('string').describe(
                      '**status code** for this response (see response codes table)',
                    ),
                    'distributorItemRef?': type('string').describe(
                      '**alphanumeric reference code** of the distributor item',
                    ),
                    'itemId?': type('string').describe('**identifier** for the item to cancel'),
                  }),
                }),
              ),
            ),
          },
        },
        description: 'Error',
      },
    },
    summary: '/merchant/cancellation',
    tags: ['Deprecated services'],
  }),
  validator('header', type({ 'accept-language': 'string' })),
  validator(
    'json',
    type({
      'cancelItems?': type(
        type({
          'cancelCode?': type('string').describe(
            '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
          ),
          'cancelDescription?': type('string').describe(
            '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
          ),
          'distributorItemRef?': type('string').describe(
            '**alphanumeric reference code** of the distributor item',
          ),
          'itemId?': type('number.integer').describe(
            '**numeric identifier** of item to cancel in itinerary',
          ),
        }),
      )
        .array()
        .describe('**array** of objects detailing itinerary items to cancel'),
      'distributorRef?': type('string').describe(
        '**itinerary reference identifier** (partner defined) for the booking to cancel',
      ),
      'itineraryId?': type('number.integer').describe('**numeric identifier** for the itinerary'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
