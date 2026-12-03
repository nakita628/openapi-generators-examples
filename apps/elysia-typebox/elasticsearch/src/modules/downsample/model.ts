import { t, type UnwrapSchema } from 'elysia'

export const DownsampleModel = {
  indicesDownsampleParams: t.Object({ alias: t.String(), target_index: t.String() }),
  indicesDownsampleResponse200: t.Object({}),
} as const

export type DownsampleModel = {
  [k in keyof typeof DownsampleModel]: UnwrapSchema<(typeof DownsampleModel)[k]>
}
