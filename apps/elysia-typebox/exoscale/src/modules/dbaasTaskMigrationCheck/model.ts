import { t, type UnwrapSchema } from 'elysia'
import { EnumMigrationMethodSchema } from '../../components/schemas'

export const DbaasTaskMigrationCheckModel = {
  createDbaasTaskMigrationCheckParams: t.Object({
    service: t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasTaskMigrationCheckBody: t.Object({
    'source-service-uri': t.String({
      minLength: 1,
      maxLength: 512,
      description: 'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
    }),
    method: t.Optional(EnumMigrationMethodSchema),
    'ignore-dbs': t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2048,
        description:
          'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
      }),
    ),
  }),
} as const

export type DbaasTaskMigrationCheckModel = {
  [k in keyof typeof DbaasTaskMigrationCheckModel]: UnwrapSchema<
    (typeof DbaasTaskMigrationCheckModel)[k]
  >
}
