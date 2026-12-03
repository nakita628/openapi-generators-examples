import { t, type UnwrapSchema } from 'elysia'

export const MenusModel = {
  getMenusResponse200: t.Object({
    Label: t.Optional(t.String({ example: 'Dossier banque' })),
    MenuId: t.Optional(t.String({ example: 'PFHIAH4684' })),
    Pictogram: t.Optional(t.String({ example: 'KPFJAPFJKA' })),
    SubMenus: t.Optional(
      t.Array(
        t.Object({
          Label: t.Optional(t.String({ example: 'Dossier banque' })),
          MenuId: t.Optional(t.String({ example: '/F/Piozhgzihgiahgoi' })),
          Pictogram: t.Optional(t.String({ example: 'KPFJAPFJKA' })),
        }),
      ),
    ),
  }),
  postMenusByMenuIdDocumentsParams: t.Object({ menuId: t.String({ example: 'P156HUFHA476' }) }),
  postMenusByMenuIdDocumentsBody: t.Object({
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    File: t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
      Name: t.Optional(t.String({ example: 'Mon Document' })),
    }),
    Title: t.String({ example: 'Facture décembre' }),
  }),
  postMenusByMenuIdDocumentsResponse201: t.Object({
    Report: t.Optional(t.Object({}, { example: 'T1234' })),
  }),
} as const

export type MenusModel = { [k in keyof typeof MenusModel]: UnwrapSchema<(typeof MenusModel)[k]> }
