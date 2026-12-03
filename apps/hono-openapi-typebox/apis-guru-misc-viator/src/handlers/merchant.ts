import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BasicErrorModelSchema } from '../components'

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
              toStandardSchemaV1(
                Type.Intersect([
                  BasicErrorModelSchema,
                  Type.Object({
                    data: Type.Optional(
                      Type.Object({
                        cancelItems: Type.Optional(
                          Type.Array(
                            Type.Object({
                              cancellationResponseDescription: Type.Optional(
                                Type.String({
                                  description: 'See Response codes table',
                                  examples: ['No further action required'],
                                }),
                              ),
                              cancellationResponseStatusCode: Type.Optional(
                                Type.String({
                                  description:
                                    'See [cancellation response codes table](#cancellation-response-status-codes-and-their-meanings)',
                                  examples: ['Confirmed'],
                                }),
                              ),
                              distributorItemRef: Type.Optional(
                                Type.String({
                                  description:
                                    '**alphanumeric reference code** of the distributor item',
                                  examples: ['ItinItemRef012'],
                                }),
                              ),
                              itemId: Type.Optional(
                                Type.String({
                                  description: '**numeric identifier** of the item to cancel',
                                  examples: ['600088255'],
                                }),
                              ),
                            }),
                            { description: '**array** of items to be cancelled' },
                          ),
                        ),
                        distributorRef: Type.Optional(
                          Type.String({
                            description: '**reference code** for the distributor',
                            examples: ['ItinRef012'],
                          }),
                        ),
                        itineraryId: Type.Optional(
                          Type.Integer({
                            description: '**numeric** identifier for the itinerary',
                            examples: [3331605],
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
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  BasicErrorModelSchema,
                  Type.Object({
                    data: Type.Optional(
                      Type.Object({
                        cancellationResponseDescription: Type.Optional(
                          Type.String({
                            description:
                              '**natural-language description** for this response (see response codes table)',
                            examples: [
                              'Please double check the details or contact Viator Customer Service',
                            ],
                          }),
                        ),
                        cancellationResponseStatusCode: Type.Optional(
                          Type.String({
                            description:
                              '**status code** for this response (see response codes table)',
                            examples: ['Error.ItineraryUnknown'],
                          }),
                        ),
                        distributorItemRef: Type.Optional(
                          Type.String({
                            description: '**alphanumeric reference code** of the distributor item',
                            examples: ['ItinItemRef012'],
                          }),
                        ),
                        itemId: Type.Optional(
                          Type.String({
                            description: '**identifier** for the item to cancel',
                            examples: ['600088255'],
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
        description: 'Error',
      },
    },
    summary: '/merchant/cancellation',
    tags: ['Deprecated services'],
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        cancelItems: Type.Optional(
          Type.Array(
            Type.Object({
              cancelCode: Type.Optional(
                Type.String({
                  description:
                    '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
                  examples: ['82'],
                }),
              ),
              cancelDescription: Type.Optional(
                Type.String({
                  description:
                    '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
                  examples: [''],
                }),
              ),
              distributorItemRef: Type.Optional(
                Type.String({
                  description: '**alphanumeric reference code** of the distributor item',
                  examples: ['JdpItin001'],
                }),
              ),
              itemId: Type.Optional(
                Type.Integer({
                  description: '**numeric identifier** of item to cancel in itinerary',
                  examples: [330056],
                }),
              ),
            }),
            { description: '**array** of objects detailing itinerary items to cancel' },
          ),
        ),
        distributorRef: Type.Optional(
          Type.String({
            description:
              '**itinerary reference identifier** (partner defined) for the booking to cancel',
            examples: ['Jdp122'],
          }),
        ),
        itineraryId: Type.Optional(
          Type.Integer({
            description: '**numeric identifier** for the itinerary',
            examples: [1234655],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
