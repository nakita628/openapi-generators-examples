import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const merchantHandler = new Hono().post(
  '/merchant/cancellation',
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
        cancelItems: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              cancelCode: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
                  jsonSchemaExamples: ['82'],
                }),
              ),
              cancelDescription: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
                  jsonSchemaExamples: [''],
                }),
              ),
              distributorItemRef: Schema.optionalKey(
                Schema.String.annotate({
                  description: '**alphanumeric reference code** of the distributor item',
                  jsonSchemaExamples: ['JdpItin001'],
                }),
              ),
              itemId: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: '**numeric identifier** of item to cancel in itinerary',
                  jsonSchemaExamples: [330056],
                }),
              ),
            }),
          ).annotate({ description: '**array** of objects detailing itinerary items to cancel' }),
        ),
        distributorRef: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '**itinerary reference identifier** (partner defined) for the booking to cancel',
            jsonSchemaExamples: ['Jdp122'],
          }),
        ),
        itineraryId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: '**numeric identifier** for the itinerary',
            jsonSchemaExamples: [1234655],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
