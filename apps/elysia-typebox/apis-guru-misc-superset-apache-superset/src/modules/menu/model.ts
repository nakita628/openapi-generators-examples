import { t, type UnwrapSchema } from 'elysia'

export const MenuModel = {
  getMenuResponse200: t.Object({
    result: t.Optional(
      t.Array(
        t.Object({
          childs: t.Optional(t.Array(t.Object({}))),
          icon: t.Optional(t.String({ description: 'Icon name to show for this menu item' })),
          label: t.Optional(t.String({ description: 'Pretty name for the menu item' })),
          name: t.Optional(
            t.String({ description: 'The internal menu item name, maps to permission_name' }),
          ),
          url: t.Optional(t.String({ description: 'The URL for the menu item' })),
        }),
        { description: 'Menu items in a forest like data structure' },
      ),
    ),
  }),
  getMenuResponse401: t.Object({ message: t.Optional(t.String()) }),
} as const

export type MenuModel = { [k in keyof typeof MenuModel]: UnwrapSchema<(typeof MenuModel)[k]> }
