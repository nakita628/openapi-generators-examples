import { t, type UnwrapSchema } from 'elysia'
import { ConferenceSchema } from '../../components/schemas'

export const ConferencesModel = { getConferencesResponse200: t.Array(ConferenceSchema) } as const

export type ConferencesModel = {
  [k in keyof typeof ConferencesModel]: UnwrapSchema<(typeof ConferencesModel)[k]>
}
