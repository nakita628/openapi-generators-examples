import { t, type UnwrapSchema } from 'elysia'

export const V2beta1Model = {
  getAccountActivityEventParams: t.Object({
    account_id: t.String({ format: 'uuid' }),
    event_id: t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' }),
  }),
  subscribeToActivitiesSSEQuery: t.Object({
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    since_id: t.Optional(t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' })),
    until_id: t.Optional(t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' })),
  }),
} as const

export type V2beta1Model = {
  [k in keyof typeof V2beta1Model]: UnwrapSchema<(typeof V2beta1Model)[k]>
}
