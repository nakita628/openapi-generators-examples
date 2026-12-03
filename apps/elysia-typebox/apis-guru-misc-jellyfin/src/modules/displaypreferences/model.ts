import { t, type UnwrapSchema } from 'elysia'

export const DisplaypreferencesModel = {
  GetDisplayPreferencesParams: t.Object({
    displayPreferencesId: t.String({ description: 'Display preferences id.' }),
  }),
  GetDisplayPreferencesQuery: t.Object({
    userId: t.String({ format: 'uuid', description: 'User id.' }),
    client: t.String({ description: 'Client.' }),
  }),
  UpdateDisplayPreferencesParams: t.Object({
    displayPreferencesId: t.String({ description: 'Display preferences id.' }),
  }),
  UpdateDisplayPreferencesQuery: t.Object({
    userId: t.String({ format: 'uuid', description: 'User Id.' }),
    client: t.String({ description: 'Client.' }),
  }),
} as const

export type DisplaypreferencesModel = {
  [k in keyof typeof DisplaypreferencesModel]: UnwrapSchema<(typeof DisplaypreferencesModel)[k]>
}
