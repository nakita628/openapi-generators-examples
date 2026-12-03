import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ViewsPushModel = {
  views_pushQuery: t.Object({ trigger_id: t.String(), view: t.String() }),
  views_pushHeaders: t.Object({ token: t.String() }),
  views_pushResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  views_pushResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type ViewsPushModel = {
  [k in keyof typeof ViewsPushModel]: UnwrapSchema<(typeof ViewsPushModel)[k]>
}
