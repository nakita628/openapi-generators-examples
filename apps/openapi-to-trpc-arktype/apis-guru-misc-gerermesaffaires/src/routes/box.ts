import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const boxRouter = t.router({
  getBoxMenus: t.procedure
    .output(
      type({
        'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
        'SpaceId?': 'string',
        'SpaceName?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
