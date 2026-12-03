import { t, type UnwrapSchema } from 'elysia'

export const EmulationOutputModel = {
  emulationOutputBody: t.Form({ file: t.File({ description: 'file' }) }),
} as const

export type EmulationOutputModel = {
  [k in keyof typeof EmulationOutputModel]: UnwrapSchema<(typeof EmulationOutputModel)[k]>
}
