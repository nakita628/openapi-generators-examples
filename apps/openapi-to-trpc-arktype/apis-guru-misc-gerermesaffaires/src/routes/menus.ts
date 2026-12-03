import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const menusRouter = t.router({
  getMenus: t.procedure
    .output(
      type({
        'Label?': 'string',
        'MenuId?': 'string',
        'Pictogram?': 'string',
        'SubMenus?': type(
          type({ 'Label?': 'string', 'MenuId?': 'string', 'Pictogram?': 'string' }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMenusMenuIdDocuments: t.procedure
    .input(
      type({
        menuId: 'string',
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    )
    .output(type({ 'Report?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
