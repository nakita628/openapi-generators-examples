import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CRMResponseSchema } from '../components'

const t = initTRPC.create()

export const crmCheckRouter = t.router({
  getCrmCheckCarVin: t.procedure
    .input(
      type({
        'api_key?': 'string',
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
        sale_date: type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    )
    .output(CRMResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
