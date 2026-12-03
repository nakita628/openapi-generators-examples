import { t, type UnwrapSchema } from 'elysia'

export const EmailModel = {
  queryHardBouncedEmailsQuery: t.Object({
    start_date: t.Optional(t.String({ example: '2019-01-01' })),
    end_date: t.Optional(t.String({ example: '2019-02-01' })),
    limit: t.Optional(t.String({ example: '100' })),
    offset: t.Optional(t.String({ example: '1' })),
    email: t.Optional(t.String({ example: 'example@braze.com' })),
  }),
  queryListOfUnsubscribedEmailAddressesQuery: t.Object({
    start_date: t.Optional(t.String({ example: '2020-01-01' })),
    end_date: t.Optional(t.String({ example: '2020-02-01' })),
    limit: t.Optional(t.String({ example: '1' })),
    offset: t.Optional(t.String({ example: '1' })),
    sort_direction: t.Optional(t.String({ example: 'desc' })),
    email: t.Optional(t.String({ example: 'example@braze.com' })),
  }),
} as const

export type EmailModel = { [k in keyof typeof EmailModel]: UnwrapSchema<(typeof EmailModel)[k]> }
