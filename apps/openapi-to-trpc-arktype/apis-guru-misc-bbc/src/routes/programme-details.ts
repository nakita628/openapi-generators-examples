import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const programmeDetailsRouter = t.router({
  getProgrammeDetails: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'page_size?': 'number.integer <= 300',
        'partner_pid?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'pid?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
