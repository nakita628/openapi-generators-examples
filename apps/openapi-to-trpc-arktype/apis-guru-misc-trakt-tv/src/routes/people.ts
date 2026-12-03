import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeopleUpdatesIdStartDate: t.procedure.input(type({ start_date: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeopleUpdatesStartDate: t.procedure.input(type({ start_date: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeopleId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeopleIdListsTypeSort: t.procedure
    .input(
      type({
        id: 'string',
        type: "'all' | 'personal' | 'official'",
        sort: "'popular' | 'likes' | 'comments' | 'items' | 'added' | 'updated'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdMovies: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeopleIdShows: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
