import { t, type UnwrapSchema } from 'elysia'

export const LprModel = {
  reprocess_license_plate_lpr_reprocess_putQuery: t.Object({
    event_id: t.String({ title: 'Event Id' }),
  }),
  reprocess_license_plate_lpr_reprocess_putResponse200: t.Unknown(),
} as const

export type LprModel = { [k in keyof typeof LprModel]: UnwrapSchema<(typeof LprModel)[k]> }
