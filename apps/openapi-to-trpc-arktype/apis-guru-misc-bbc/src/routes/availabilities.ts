import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const availabilitiesRouter = t.router({
  getAvailabilities: t.procedure
    .input(
      type({
        'sort?': "'scheduled_start'",
        'sort_direction?': "'ascending' | 'descending'",
        'availability?': "'available'[]",
        'descendants_of?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'media_set?': 'string[]',
        'page?': 'number.integer >= 1',
        'page_size?': 'number.integer <= 300',
        'territory?': type("'uk' | 'nonuk' | 'world'").array(),
        'debug?': 'boolean',
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
