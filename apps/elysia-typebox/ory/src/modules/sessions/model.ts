import { t, type UnwrapSchema } from 'elysia'
import { SessionSchema } from '../../components/schemas'

export const SessionsModel = {
  listMySessionsQuery: t.Object({
    per_page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 250 })),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500, default: 250 })),
    page_token: t.Optional(t.String()),
  }),
  listMySessionsHeaders: t.Object({
    'x-session-token': t.Optional(t.String()),
    cookie: t.Optional(t.String()),
  }),
  listMySessionsResponse200: t.Array(SessionSchema),
  disableMyOtherSessionsHeaders: t.Object({
    'x-session-token': t.Optional(t.String()),
    cookie: t.Optional(t.String()),
  }),
  exchangeSessionTokenQuery: t.Object({ init_code: t.String(), return_to_code: t.String() }),
  toSessionQuery: t.Object({ tokenize_as: t.Optional(t.String()) }),
  toSessionHeaders: t.Object({
    'x-session-token': t.Optional(t.String()),
    cookie: t.Optional(t.String()),
  }),
  disableMySessionParams: t.Object({ id: t.String() }),
  disableMySessionHeaders: t.Object({
    'x-session-token': t.Optional(t.String()),
    cookie: t.Optional(t.String()),
  }),
} as const

export type SessionsModel = {
  [k in keyof typeof SessionsModel]: UnwrapSchema<(typeof SessionsModel)[k]>
}
