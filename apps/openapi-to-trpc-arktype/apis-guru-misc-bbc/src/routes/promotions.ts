import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const promotionsRouter = t.router({
  getPromotions: t.procedure
    .input(
      type({
        'mixin?': "'related_links'[]",
        'context?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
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
        'pid?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'promoted_by?': 'string[]',
        'promoted_for?': 'string[]',
        'q?': 'string',
        'status?': "'current'[]",
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
