import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  getEventsQuery: t.Object({
    event_type: t.Optional(
      t.UnionEnum(
        [
          'USER_STATUS',
          'USER_UPDATE',
          'USER_BILLING_UPDATE',
          'USER_CREATE',
          'USER_LOGIN',
          'USER_LOGOUT',
          'USER_PRODUCT_SEARCH',
          'USER_API_KEYS_UPDATE',
          'ACCOUNT_SECRET_DELETE',
          'ACCOUNT_SECRET_CREATE',
          'ACCOUNT_UPDATE_SPAMMER',
          'ACCOUNT_UPDATE_SETTINGS_API',
          'NUMBER_ASSIGN',
          'NUMBER_UPDATED',
          'NUMBER_RELEASE',
          'NUMBER_LINKED',
          'NUMBER_UNLINKED',
          'APP_CREATE',
          'APP_UPDATE',
          'APP_DELETE',
          'APP_DISABLE',
          'APP_ENABLE',
          'IP_WHITELIST_CREATE',
          'IP_WHITELIST_DELETE',
          'AUTORELOAD_ENABLE',
          'AUTORELOAD_UPDATE',
          'AUTORELOAD_DISABLE',
        ],
        { example: 'APP_CREATE', description: 'The type of the audit event.', default: undefined },
      ),
    ),
    date_from: t.Optional(t.String()),
    date_to: t.Optional(t.String()),
    search_text: t.Optional(t.String()),
    page: t.Optional(t.String()),
    size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 30 })),
  }),
  getEventParams: t.Object({ id: t.String() }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
