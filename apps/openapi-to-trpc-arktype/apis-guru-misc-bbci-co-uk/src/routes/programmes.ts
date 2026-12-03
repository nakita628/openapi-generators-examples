import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const programmesRouter = t.router({
  getProgrammesPid: t.procedure
    .input(
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        initial_child_count: 'number.integer >= 1 & number.integer <= 4',
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProgrammesPidEpisodes: t.procedure
    .input(
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        initial_child_count: 'number.integer >= 1 & number.integer <= 4',
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
