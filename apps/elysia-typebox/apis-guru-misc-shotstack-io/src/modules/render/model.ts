import { t, type UnwrapSchema } from 'elysia'

export const RenderModel = {
  getRenderParams: t.Object({
    id: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
} as const

export type RenderModel = { [k in keyof typeof RenderModel]: UnwrapSchema<(typeof RenderModel)[k]> }
