import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BankCountryCodeSchema,
  CounterpartiesSchema,
  CounterpartyCountriesResponseSchema,
  CounterpartyRequirementsResponseSchema,
  CurrencySchema,
  UpdateCounterpartyPaymentMethodAddressSchema,
} from '../components'

const t = initTRPC.create()

export const counterpartiesRouter = t.router({
  getCounterparties: t.procedure
    .input(
      type({
        'name?': 'string',
        'account_no?': 'string',
        'sort_code?': 'string',
        'iban?': 'string',
        'bic?': 'string',
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(CounterpartiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCounterpartiesCountries: t.procedure.output(CounterpartyCountriesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCounterpartiesFields: t.procedure
    .input(
      type({
        country: BankCountryCodeSchema,
        currency: CurrencySchema,
        recipient_type: "'personal' | 'business'",
        'route?': 'string',
      }),
    )
    .output(CounterpartyRequirementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      type({
        counterparty_id: 'string.uuid',
        payment_method_id: 'string.uuid',
        address: UpdateCounterpartyPaymentMethodAddressSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
