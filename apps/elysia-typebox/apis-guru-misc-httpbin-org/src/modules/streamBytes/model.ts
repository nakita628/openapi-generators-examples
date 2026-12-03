import { t, type UnwrapSchema } from 'elysia'

export const StreamBytesModel = {
  getStreamBytesByNParams: t.Object({ n: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type StreamBytesModel = {
  [k in keyof typeof StreamBytesModel]: UnwrapSchema<(typeof StreamBytesModel)[k]>
}
