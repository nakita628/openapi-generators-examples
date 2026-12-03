import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.intersect([
                BasicErrorModelSchema,
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        cancelItems: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                cancellationResponseDescription: v.pipe(
                                  v.string(),
                                  v.description('See Response codes table'),
                                  v.metadata({ examples: ['No further action required'] }),
                                ),
                                cancellationResponseStatusCode: v.pipe(
                                  v.string(),
                                  v.description(
                                    'See [cancellation response codes table](#cancellation-response-status-codes-and-their-meanings)',
                                  ),
                                  v.metadata({ examples: ['Confirmed'] }),
                                ),
                                distributorItemRef: v.pipe(
                                  v.string(),
                                  v.description(
                                    '**alphanumeric reference code** of the distributor item',
                                  ),
                                  v.metadata({ examples: ['ItinItemRef012'] }),
                                ),
                                itemId: v.pipe(
                                  v.string(),
                                  v.description('**numeric identifier** of the item to cancel'),
                                  v.metadata({ examples: ['600088255'] }),
                                ),
                              }),
                            ),
                          ),
                          v.description('**array** of items to be cancelled'),
                        ),
                        distributorRef: v.pipe(
                          v.string(),
                          v.description('**reference code** for the distributor'),
                          v.metadata({ examples: ['ItinRef012'] }),
                        ),
                        itineraryId: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('**numeric** identifier for the itinerary'),
                          v.metadata({ examples: [3331605] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ]),
            ),
          },
        },
        description: 'Success',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                BasicErrorModelSchema,
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        cancellationResponseDescription: v.pipe(
                          v.string(),
                          v.description(
                            '**natural-language description** for this response (see response codes table)',
                          ),
                          v.metadata({
                            examples: [
                              'Please double check the details or contact Viator Customer Service',
                            ],
                          }),
                        ),
                        cancellationResponseStatusCode: v.pipe(
                          v.string(),
                          v.description(
                            '**status code** for this response (see response codes table)',
                          ),
                          v.metadata({ examples: ['Error.ItineraryUnknown'] }),
                        ),
                        distributorItemRef: v.pipe(
                          v.string(),
                          v.description('**alphanumeric reference code** of the distributor item'),
                          v.metadata({ examples: ['ItinItemRef012'] }),
                        ),
                        itemId: v.pipe(
                          v.string(),
                          v.description('**identifier** for the item to cancel'),
                          v.metadata({ examples: ['600088255'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ]),
            ),
          },
        },
        description: 'Error',
      },
    },
    summary: '/merchant/cancellation',
    tags: ['Deprecated services'],
  }),
  validator(
    'header',
    v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
  ),
  validator(
    'json',
    v.partial(
      v.object({
        cancelItems: v.pipe(
          v.array(
            v.partial(
              v.object({
                cancelCode: v.pipe(
                  v.string(),
                  v.description(
                    '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
                  ),
                  v.metadata({ examples: ['82'] }),
                ),
                cancelDescription: v.pipe(
                  v.string(),
                  v.description(
                    '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
                  ),
                  v.metadata({ examples: [''] }),
                ),
                distributorItemRef: v.pipe(
                  v.string(),
                  v.description('**alphanumeric reference code** of the distributor item'),
                  v.metadata({ examples: ['JdpItin001'] }),
                ),
                itemId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('**numeric identifier** of item to cancel in itinerary'),
                  v.metadata({ examples: [330056] }),
                ),
              }),
            ),
          ),
          v.description('**array** of objects detailing itinerary items to cancel'),
        ),
        distributorRef: v.pipe(
          v.string(),
          v.description(
            '**itinerary reference identifier** (partner defined) for the booking to cancel',
          ),
          v.metadata({ examples: ['Jdp122'] }),
        ),
        itineraryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('**numeric identifier** for the itinerary'),
          v.metadata({ examples: [1234655] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
