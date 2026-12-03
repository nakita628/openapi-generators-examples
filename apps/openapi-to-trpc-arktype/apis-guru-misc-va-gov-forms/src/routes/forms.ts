import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormShowSchema, FormsIndexSchema } from '../components'

const t = initTRPC.create()

export const formsRouter = t.router({
  getForms: t.procedure
    .input(type({ 'query?': 'string' }))
    .output(type({ data: type(FormsIndexSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormsFormName: t.procedure
    .input(type({ form_name: 'string' }))
    .output(type({ data: FormShowSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
