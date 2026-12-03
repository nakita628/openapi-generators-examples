import { t, type UnwrapSchema } from 'elysia'
import { DisplayPreferencesDtoSchema } from '../../components/schemas'

export const DisplaypreferencesModel = {
  GetDisplayPreferencesParams: t.Object({ displayPreferencesId: t.String() }),
  GetDisplayPreferencesQuery: t.Object({
    userId: t.Optional(t.String({ format: 'uuid' })),
    client: t.String(),
  }),
  UpdateDisplayPreferencesParams: t.Object({ displayPreferencesId: t.String() }),
  UpdateDisplayPreferencesQuery: t.Object({
    userId: t.Optional(t.String({ format: 'uuid' })),
    client: t.String(),
  }),
  UpdateDisplayPreferencesBody: DisplayPreferencesDtoSchema,
} as const

export type DisplaypreferencesModel = {
  [k in keyof typeof DisplaypreferencesModel]: UnwrapSchema<(typeof DisplaypreferencesModel)[k]>
}
