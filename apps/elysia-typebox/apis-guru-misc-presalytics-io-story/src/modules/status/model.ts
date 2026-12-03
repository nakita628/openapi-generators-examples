import { t, type UnwrapSchema } from 'elysia'

export const StatusModel = {
  story_id_status_getParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type StatusModel = { [k in keyof typeof StatusModel]: UnwrapSchema<(typeof StatusModel)[k]> }
