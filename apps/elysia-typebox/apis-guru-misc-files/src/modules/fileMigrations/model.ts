import { t, type UnwrapSchema } from 'elysia'

export const FileMigrationsModel = {
  GetFileMigrationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type FileMigrationsModel = {
  [k in keyof typeof FileMigrationsModel]: UnwrapSchema<(typeof FileMigrationsModel)[k]>
}
