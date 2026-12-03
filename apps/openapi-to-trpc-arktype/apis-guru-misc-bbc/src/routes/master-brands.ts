import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const masterBrandsRouter = t.router({
  getMasterBrands: t.procedure
    .input(
      type({
        'sort?': "'mid'",
        'sort_direction?': "'ascending'",
        'mixin?': "'images'[]",
        'mid?': 'string[]',
        'page?': 'number.integer >= 1',
        'page_size?': 'number.integer <= 300',
        'partner_id?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'partner_pid?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'q?': 'string',
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
