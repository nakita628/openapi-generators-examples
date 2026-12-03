import { t, type UnwrapSchema } from 'elysia'

export const BoxModel = {
  getBoxMenusResponse200: t.Object({
    Menus: t.Optional(
      t.Array(
        t.Object({
          Class: t.Optional(t.String({ example: 'Customer' })),
          Id: t.Optional(t.String({ example: '/F/Piozhgzihgiahgoi' })),
          Name: t.Optional(t.String({ example: 'My Folder' })),
        }),
      ),
    ),
    SpaceId: t.Optional(t.String({ example: 'PFHIAH4684' })),
    SpaceName: t.Optional(t.String({ example: 'Mon entreprise' })),
  }),
} as const

export type BoxModel = { [k in keyof typeof BoxModel]: UnwrapSchema<(typeof BoxModel)[k]> }
