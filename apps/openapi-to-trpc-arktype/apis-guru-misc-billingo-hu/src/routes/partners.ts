import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AddressSchema, PartnerListSchema, PartnerSchema, PartnerUpsertSchema } from '../components'

const t = initTRPC.create()

export const partnersRouter = t.router({
  getPartners: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(PartnerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartners: t.procedure
    .input(PartnerUpsertSchema)
    .output(PartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartnersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPartnersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'account_number?': 'string',
        address: AddressSchema,
        'emails?': 'string[]',
        'general_ledger_number?': 'string',
        'iban?': 'string',
        name: 'string',
        'phone?': 'string',
        'swift?': 'string',
        'taxcode?': 'string',
      }),
    )
    .output(PartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePartnersId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
