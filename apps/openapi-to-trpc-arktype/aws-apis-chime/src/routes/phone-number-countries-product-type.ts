import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSupportedPhoneNumberCountriesResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneNumberCountriesProductTypeRouter = t.router({
  getPhoneNumberCountriesProductType: t.procedure
    .input(
      type({
        'product-type': "'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'",
      }),
    )
    .output(ListSupportedPhoneNumberCountriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
