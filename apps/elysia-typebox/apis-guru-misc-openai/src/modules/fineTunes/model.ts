import { t, type UnwrapSchema } from 'elysia'

export const FineTunesModel = {
  retrieveFineTuneParams: t.Object({
    fine_tune_id: t.String({ example: 'ft-AF1WoRqd3aJAHsqc9NY7iL8F' }),
  }),
  cancelFineTuneParams: t.Object({
    fine_tune_id: t.String({ example: 'ft-AF1WoRqd3aJAHsqc9NY7iL8F' }),
  }),
  listFineTuneEventsParams: t.Object({
    fine_tune_id: t.String({ example: 'ft-AF1WoRqd3aJAHsqc9NY7iL8F' }),
  }),
  listFineTuneEventsQuery: t.Object({ stream: t.Optional(t.Boolean({ default: false })) }),
} as const

export type FineTunesModel = {
  [k in keyof typeof FineTunesModel]: UnwrapSchema<(typeof FineTunesModel)[k]>
}
