import { t, type UnwrapSchema } from 'elysia'

export const ConfigurationsModel = {
  configurations_listQuery: t.Object({
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type ConfigurationsModel = {
  [k in keyof typeof ConfigurationsModel]: UnwrapSchema<(typeof ConfigurationsModel)[k]>
}
