import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ViewsPublishModel = {
  views_publishQuery: t.Object({
    user_id: t.String(),
    view: t.String(),
    hash: t.Optional(t.String()),
  }),
  views_publishHeaders: t.Object({ token: t.String() }),
  views_publishResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  views_publishResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type ViewsPublishModel = {
  [k in keyof typeof ViewsPublishModel]: UnwrapSchema<(typeof ViewsPublishModel)[k]>
}
