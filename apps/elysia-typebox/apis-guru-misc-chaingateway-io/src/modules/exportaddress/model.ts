import { t, type UnwrapSchema } from 'elysia'

export const ExportaddressModel = {
  exportAddressHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type ExportaddressModel = {
  [k in keyof typeof ExportaddressModel]: UnwrapSchema<(typeof ExportaddressModel)[k]>
}
