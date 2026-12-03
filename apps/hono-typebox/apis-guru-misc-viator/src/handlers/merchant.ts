import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const merchantHandler = new Hono().post(
  '/merchant/cancellation',
  tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
  tbValidator(
    'json',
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
  (c) => { throw new Error('Not implemented') },
)
