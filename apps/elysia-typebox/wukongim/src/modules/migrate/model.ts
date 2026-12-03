import { t, type UnwrapSchema } from 'elysia'

export const MigrateModel = {
  getMigrateResultResponse200: t.Object({
    status: t.Optional(t.String({ description: 'Migration status' })),
    message: t.Optional(t.String({ description: 'Migration message' })),
  }),
} as const

export type MigrateModel = {
  [k in keyof typeof MigrateModel]: UnwrapSchema<(typeof MigrateModel)[k]>
}
