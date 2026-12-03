import { t, type UnwrapSchema } from 'elysia'

export const StudioModel = {
  getStudioByStudioIdParams: t.Object({ studioId: t.Number({ example: 2 }) }),
} as const

export type StudioModel = { [k in keyof typeof StudioModel]: UnwrapSchema<(typeof StudioModel)[k]> }
