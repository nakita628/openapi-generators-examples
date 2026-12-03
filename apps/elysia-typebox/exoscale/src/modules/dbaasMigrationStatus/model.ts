import { t, type UnwrapSchema } from 'elysia'

export const DbaasMigrationStatusModel = {
  getDbaasMigrationStatusParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
} as const

export type DbaasMigrationStatusModel = {
  [k in keyof typeof DbaasMigrationStatusModel]: UnwrapSchema<(typeof DbaasMigrationStatusModel)[k]>
}
