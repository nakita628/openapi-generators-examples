import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ItemsSchema, Response2Schema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiPricingHubPrices: t.procedure
    .input(
      type({
        accountName: 'string',
        'UtmCampaign?': type('string').describe(
          'Campaign name, represented by the `utm_campaign` value in the URL that led to the order. If there is no value, use `null`',
        ),
        'UtmInternalCampaign?': type('string').describe(
          'Internal campaign name, represented by the `utmi_cp` value in the URL that led to the order. If there is no value, use `null`',
        ),
        'UtmMedium?': type('string').describe(
          'Medium that indicates what type of traffic the customer originated from, represented by the `utm_medium` value in the URL that led to the order. If there is no value, use `null`',
        ),
        'UtmSource?': type('string').describe(
          'Traffic source, indicates where the traffic originated from according to the `utm_source` value in the URL that led to the order. If there is no value, use `null`',
        ),
        email: type('string').describe(
          "The customer's email address. If there is no value, use an empty string",
        ),
        items: ItemsSchema,
        salesChannel: type('string').describe("Represents Checkout's sales channel"),
      }),
    )
    .output(Response2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
