import { t, type UnwrapSchema } from 'elysia'

export const OrderRequiresDeliveryAcceptanceModel = {
  putOrderRequiresDeliveryAcceptanceResponsedefault: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(
            t.UnionEnum(
              [
                'outside_hours',
                'too_busy',
                'too_far',
                'not_supported',
                'bad_address',
                'bad_request',
                'restaurant_not_configured',
                'duplicate',
                'other',
              ],
              {
                description:
                  "<p>Each code should be selected from the following list of valid reasons.</p><table><tr><th>code</th><th>explanation</th></tr><tr><td>`outside_hours`</td><td>Delivery partner is closed and not accepting requests.</td></tr><tr><td>`too_busy`</td><td>Delivery partner does not have enough capacity to accept this request.</td></tr><tr><td>`too_far`</td><td>The customer is too far away from the restaurant, either by time or distance.</td></tr><tr><td>`not_supported`</td><td>Delivery partner is currently unable to deliver to the customer's location.</td></tr><tr><td>`bad_address`</td><td>The order contains an address that could not be processed or understood.</td></tr><tr><td>`bad_request`</td><td>The order format is invalid or the order contains required data or information that cannot be processed.</td></tr><tr><td>`restaurant_not_configured`</td><td>Delivery partner is not configured to accept requests for given restaurant.</td></tr><tr><td>`duplicate`</td><td>The request has already been processed before.</td></tr><tr><td>`other`</td><td>Any validation failure or unexpected error not covered by the above codes.</td></tr></table>",
                default: undefined,
              },
            ),
          ),
          message: t.Optional(
            t.String({
              description:
                '<p>The accompanying message should, in each case, provide an explanation of the specific problem that was experienced.</p><br/><p>Please note that the accompanying explanatory text are part of the code is only intended as an explanation of each reason code - and should not be returned to us as the message.</p>',
            }),
          ),
        }),
      ),
    ),
  }),
} as const

export type OrderRequiresDeliveryAcceptanceModel = {
  [k in keyof typeof OrderRequiresDeliveryAcceptanceModel]: UnwrapSchema<
    (typeof OrderRequiresDeliveryAcceptanceModel)[k]
  >
}
