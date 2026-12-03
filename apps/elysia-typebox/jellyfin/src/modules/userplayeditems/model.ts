import { t, type UnwrapSchema } from 'elysia'

export const UserplayeditemsModel = {
  MarkPlayedItemParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  MarkPlayedItemQuery: t.Object({
    userId: t.Optional(t.String({ format: 'uuid' })),
    datePlayed: t.Optional(t.Date()),
  }),
  MarkUnplayedItemParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  MarkUnplayedItemQuery: t.Object({ userId: t.Optional(t.String({ format: 'uuid' })) }),
} as const

export type UserplayeditemsModel = {
  [k in keyof typeof UserplayeditemsModel]: UnwrapSchema<(typeof UserplayeditemsModel)[k]>
}
