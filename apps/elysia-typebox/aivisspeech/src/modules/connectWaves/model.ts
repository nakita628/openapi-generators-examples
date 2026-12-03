import { t, type UnwrapSchema } from 'elysia'

export const ConnectWavesModel = {
  connect_wavesBody: t.Array(t.String(), { title: 'Waves' }),
} as const

export type ConnectWavesModel = {
  [k in keyof typeof ConnectWavesModel]: UnwrapSchema<(typeof ConnectWavesModel)[k]>
}
