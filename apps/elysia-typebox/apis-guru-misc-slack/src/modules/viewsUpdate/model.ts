import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ViewsUpdateModel = {
  views_updateQuery: t.Object({
    view_id: t.Optional(t.String()),
    external_id: t.Optional(t.String()),
    view: t.Optional(t.String()),
    hash: t.Optional(t.String()),
  }),
  views_updateHeaders: t.Object({ token: t.String() }),
  views_updateResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  views_updateResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type ViewsUpdateModel = {
  [k in keyof typeof ViewsUpdateModel]: UnwrapSchema<(typeof ViewsUpdateModel)[k]>
}
