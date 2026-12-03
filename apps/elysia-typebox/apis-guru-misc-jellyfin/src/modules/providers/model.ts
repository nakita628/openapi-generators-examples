import { t, type UnwrapSchema } from 'elysia'

export const ProvidersModel = {
  GetRemoteSubtitlesParams: t.Object({ id: t.String({ description: 'The item id.' }) }),
} as const

export type ProvidersModel = {
  [k in keyof typeof ProvidersModel]: UnwrapSchema<(typeof ProvidersModel)[k]>
}
