import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const merchantHandler = new Hono().post(
  '/merchant/cancellation',
  sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
  sValidator(
    'json',
    z.object({
      cancelItems: z
        .array(
          z.object({
            cancelCode: z
              .string()
              .meta({
                description:
                  '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
                examples: ['82'],
              })
              .exactOptional(),
            cancelDescription: z
              .string()
              .meta({
                description:
                  '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
                examples: [''],
              })
              .exactOptional(),
            distributorItemRef: z
              .string()
              .meta({
                description: '**alphanumeric reference code** of the distributor item',
                examples: ['JdpItin001'],
              })
              .exactOptional(),
            itemId: z
              .int()
              .meta({
                description: '**numeric identifier** of item to cancel in itinerary',
                examples: [330056],
              })
              .exactOptional(),
          }),
        )
        .meta({ description: '**array** of objects detailing itinerary items to cancel' })
        .exactOptional(),
      distributorRef: z
        .string()
        .meta({
          description:
            '**itinerary reference identifier** (partner defined) for the booking to cancel',
          examples: ['Jdp122'],
        })
        .exactOptional(),
      itineraryId: z
        .int()
        .meta({ description: '**numeric identifier** for the itinerary', examples: [1234655] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
