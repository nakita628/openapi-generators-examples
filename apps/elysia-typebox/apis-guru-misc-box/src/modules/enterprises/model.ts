import { t, type UnwrapSchema } from 'elysia'

export const EnterprisesModel = {
  get_enterprises_id_device_pinnersParams: t.Object({ enterprise_id: t.String() }),
  get_enterprises_id_device_pinnersQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    direction: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
  }),
} as const

export type EnterprisesModel = {
  [k in keyof typeof EnterprisesModel]: UnwrapSchema<(typeof EnterprisesModel)[k]>
}
