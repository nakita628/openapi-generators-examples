import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  get_source_infoParams: t.Object({ source_ids: t.String() }),
  get_tileParams: t.Object({
    source_ids: t.String(),
    z: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    x: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    y: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
