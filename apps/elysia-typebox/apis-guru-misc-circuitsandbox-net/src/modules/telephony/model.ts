import { t, type UnwrapSchema } from 'elysia'
import { ConversationItemSchema } from '../../components/schemas'

export const TelephonyModel = {
  getJournalEntriesParams: t.Object({ telephonyConversationId: t.String({ maxLength: 2048 }) }),
  getJournalEntriesQuery: t.Object({
    timestamp: t.Optional(
      t.Number({ format: 'int64', minimum: 0, maximum: 9223372036854776000, default: 0 }),
    ),
    numberOfEntries: t.Optional(
      t.Number({ format: 'int32', minimum: 1, maximum: 100, default: 25 }),
    ),
    direction: t.Optional(t.UnionEnum(['AFTER', 'BEFORE', 'BOTH'], { default: 'AFTER' })),
    journalFilter: t.Optional(
      t.UnionEnum(
        ['ALL', 'MISSED', 'DIALED', 'RECEIVED', 'DIVERTED', 'VOICEMAILS', 'UNHERAD_VOICEMAILS'],
        { default: 'ALL' },
      ),
    ),
  }),
  getJournalEntriesResponse200: t.Array(ConversationItemSchema),
} as const

export type TelephonyModel = {
  [k in keyof typeof TelephonyModel]: UnwrapSchema<(typeof TelephonyModel)[k]>
}
