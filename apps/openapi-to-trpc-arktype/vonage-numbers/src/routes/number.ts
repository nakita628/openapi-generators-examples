import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AvailableNumbersSchema, CountrySchema, ResponseSchema } from '../components'

const t = initTRPC.create()

export const numberRouter = t.router({
  postNumberBuy: t.procedure.output(ResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNumberCancel: t.procedure.output(ResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumberSearch: t.procedure
    .input(
      type({
        country: CountrySchema,
        'type?': "'landline' | 'mobile-lvn' | 'landline-toll-free'",
        'pattern?': 'string',
        'search_pattern?': '0 | 1 | 2',
        'features?':
          "'SMS' | 'VOICE' | 'SMS,VOICE' | 'MMS' | 'SMS,MMS' | 'VOICE,MMS' | 'SMS,MMS,VOICE'",
        'size?': 'number.integer <= 100',
        'index?': 'number.integer',
      }),
    )
    .output(AvailableNumbersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberUpdate: t.procedure.output(ResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
