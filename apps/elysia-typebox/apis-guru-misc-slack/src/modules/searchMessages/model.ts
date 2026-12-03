import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const SearchMessagesModel = {
  search_messagesQuery: t.Object({
    token: t.String(),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    highlight: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    query: t.String(),
    sort: t.Optional(t.String()),
    sort_dir: t.Optional(t.String()),
  }),
  search_messagesResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  search_messagesResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type SearchMessagesModel = {
  [k in keyof typeof SearchMessagesModel]: UnwrapSchema<(typeof SearchMessagesModel)[k]>
}
