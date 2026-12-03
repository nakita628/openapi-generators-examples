import { t, type UnwrapSchema } from 'elysia'

export const JournalsModel = {
  getJournalsQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    paymentsOnly: t.Optional(t.Boolean()),
  }),
  getJournalsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  getJournalParams: t.Object({ JournalNumber: t.String({ format: 'uuid' }) }),
  getJournalHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getJournalByNumberParams: t.Object({ JournalNumber: t.Integer({ maximum: 9007199254740991 }) }),
  getJournalByNumberHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type JournalsModel = {
  [k in keyof typeof JournalsModel]: UnwrapSchema<(typeof JournalsModel)[k]>
}
