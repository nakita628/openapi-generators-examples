import { t, type UnwrapSchema } from 'elysia'
import { BasicErrorModelSchema } from '../../components/schemas'

export const MerchantModel = {
  merchantCancellationHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  merchantCancellationBody: t.Object({
    cancelItems: t.Optional(
      t.Array(
        t.Object({
          cancelCode: t.Optional(
            t.String({
              example: '82',
              description:
                '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
            }),
          ),
          cancelDescription: t.Optional(
            t.String({
              example: '',
              description:
                '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
            }),
          ),
          distributorItemRef: t.Optional(
            t.String({
              example: 'JdpItin001',
              description: '**alphanumeric reference code** of the distributor item',
            }),
          ),
          itemId: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 330056,
              description: '**numeric identifier** of item to cancel in itinerary',
            }),
          ),
        }),
        { description: '**array** of objects detailing itinerary items to cancel' },
      ),
    ),
    distributorRef: t.Optional(
      t.String({
        example: 'Jdp122',
        description:
          '**itinerary reference identifier** (partner defined) for the booking to cancel',
      }),
    ),
    itineraryId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1234655,
        description: '**numeric identifier** for the itinerary',
      }),
    ),
  }),
  merchantCancellationResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Object({
          cancelItems: t.Optional(
            t.Array(
              t.Object({
                cancellationResponseDescription: t.Optional(
                  t.String({
                    example: 'No further action required',
                    description: 'See Response codes table',
                  }),
                ),
                cancellationResponseStatusCode: t.Optional(
                  t.String({
                    example: 'Confirmed',
                    description:
                      'See [cancellation response codes table](#cancellation-response-status-codes-and-their-meanings)',
                  }),
                ),
                distributorItemRef: t.Optional(
                  t.String({
                    example: 'ItinItemRef012',
                    description: '**alphanumeric reference code** of the distributor item',
                  }),
                ),
                itemId: t.Optional(
                  t.String({
                    example: '600088255',
                    description: '**numeric identifier** of the item to cancel',
                  }),
                ),
              }),
              { description: '**array** of items to be cancelled' },
            ),
          ),
          distributorRef: t.Optional(
            t.String({
              example: 'ItinRef012',
              description: '**reference code** for the distributor',
            }),
          ),
          itineraryId: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 3331605,
              description: '**numeric** identifier for the itinerary',
            }),
          ),
        }),
      ),
    }),
  ]),
  merchantCancellationResponse400: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Object({
          cancellationResponseDescription: t.Optional(
            t.String({
              example: 'Please double check the details or contact Viator Customer Service',
              description:
                '**natural-language description** for this response (see response codes table)',
            }),
          ),
          cancellationResponseStatusCode: t.Optional(
            t.String({
              example: 'Error.ItineraryUnknown',
              description: '**status code** for this response (see response codes table)',
            }),
          ),
          distributorItemRef: t.Optional(
            t.String({
              example: 'ItinItemRef012',
              description: '**alphanumeric reference code** of the distributor item',
            }),
          ),
          itemId: t.Optional(
            t.String({
              example: '600088255',
              description: '**identifier** for the item to cancel',
            }),
          ),
        }),
      ),
    }),
  ]),
} as const

export type MerchantModel = {
  [k in keyof typeof MerchantModel]: UnwrapSchema<(typeof MerchantModel)[k]>
}
