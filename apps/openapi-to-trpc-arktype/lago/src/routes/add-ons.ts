import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddOnBaseInputSchema,
  AddOnCreateInputSchema,
  AddOnSchema,
  AddOnsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const addOnsRouter = t.router({
  getAddOns: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(AddOnsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddOns: t.procedure
    .input(AddOnCreateInputSchema)
    .output(AddOnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddOnsCode: t.procedure
    .input(type({ code: 'string' }))
    .output(AddOnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAddOnsCode: t.procedure
    .input(type({ code: 'string', add_on: AddOnBaseInputSchema }))
    .output(AddOnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddOnsCode: t.procedure
    .input(type({ code: 'string' }))
    .output(AddOnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
