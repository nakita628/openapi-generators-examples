import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const menuRouter = t.router({
  getMenu: t.procedure
    .output(
      type({
        'result?': type(
          type({
            'childs?': type(type({})).array(),
            'icon?': type('string').describe('Icon name to show for this menu item'),
            'label?': type('string').describe('Pretty name for the menu item'),
            'name?': type('string').describe(
              'The internal menu item name, maps to permission_name',
            ),
            'url?': type('string').describe('The URL for the menu item'),
          }),
        )
          .array()
          .describe('Menu items in a forest like data structure'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
