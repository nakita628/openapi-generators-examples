import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const developersRouter = t.router({
  getDevelopers: t.procedure
    .input(
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevelopersDeveloperId: t.procedure.input(type({ developerId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDevelopersDeveloperId: t.procedure
    .input(
      type({
        developerId: 'string',
        'type?': 'string',
        'email?': 'string',
        'username?': 'string',
        'name?': 'string',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevelopersDeveloperId: t.procedure.input(type({ developerId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDevelopersDeveloperId: t.procedure
    .input(
      type({
        developerId: 'string',
        'type?': 'string',
        'email?': 'string',
        'username?': 'string',
        'name?': 'string',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
