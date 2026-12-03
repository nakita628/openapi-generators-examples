import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NumberLookupRecordSchema } from '../components'

const t = initTRPC.create()

export const numberLookupRouter = t.router({
  getNumberLookupPhoneNumber: t.procedure
    .input(type({ phone_number: 'string', 'type?': "'carrier' | 'caller-name'" }))
    .output(type({ 'data?': NumberLookupRecordSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
