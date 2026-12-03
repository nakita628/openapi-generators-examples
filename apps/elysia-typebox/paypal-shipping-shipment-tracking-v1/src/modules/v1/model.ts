import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  trackersBatchGetQuery: t.Object({
    transaction_id: t.String(),
    tracking_number: t.Optional(t.String()),
    account_id: t.Optional(
      t.String({ pattern: '^[2-9A-HJ-NP-Z]{13}$', minLength: 13, maxLength: 13 }),
    ),
  }),
  trackersGetParams: t.Object({
    id: t.String({ pattern: '^[a-zA-Z0-9-_]*$', minLength: 1, maxLength: 100 }),
  }),
  trackersGetQuery: t.Object({
    account_id: t.Optional(
      t.String({ pattern: '^[2-9A-HJ-NP-Z]{13}$', minLength: 13, maxLength: 13 }),
    ),
  }),
  trackersPutParams: t.Object({
    id: t.String({ pattern: '^[a-zA-Z0-9-_]*$', minLength: 1, maxLength: 100 }),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
