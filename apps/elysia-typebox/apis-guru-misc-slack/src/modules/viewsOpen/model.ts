import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ViewsOpenModel = {
  views_openQuery: t.Object({ trigger_id: t.String(), view: t.String() }),
  views_openHeaders: t.Object({ token: t.String() }),
  views_openResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  views_openResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type ViewsOpenModel = {
  [k in keyof typeof ViewsOpenModel]: UnwrapSchema<(typeof ViewsOpenModel)[k]>
}
