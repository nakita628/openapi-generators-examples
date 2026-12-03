import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const DndTeaminfoModel = {
  dnd_teamInfoQuery: t.Object({ token: t.Optional(t.String()), users: t.Optional(t.String()) }),
  dnd_teamInfoResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  dnd_teamInfoResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type DndTeaminfoModel = {
  [k in keyof typeof DndTeaminfoModel]: UnwrapSchema<(typeof DndTeaminfoModel)[k]>
}
