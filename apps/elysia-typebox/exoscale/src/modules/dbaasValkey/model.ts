import { t, type UnwrapSchema } from 'elysia'
import {
  DbaasServiceNameSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  DbaasValkeyUserAccessControlSchema,
  EnumMigrationMethodSchema,
  JsonSchemaValkeySchema,
} from '../../components/schemas'

export const DbaasValkeyModel = {
  stopDbaasValkeyMigrationParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  resetDbaasValkeyUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  resetDbaasValkeyUserPasswordBody: t.Object({ password: t.Optional(DbaasUserPasswordSchema) }),
  updateDbaasValkeyUserAccessControlParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  updateDbaasValkeyUserAccessControlBody: t.Object({
    'access-control': t.Optional(DbaasValkeyUserAccessControlSchema),
  }),
  deleteDbaasValkeyUserParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  getDbaasServiceValkeyParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceValkeyParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceValkeyBody: t.Object({
    maintenance: t.Optional(
      t.Object(
        {
          dow: t.UnionEnum(
            ['saturday', 'tuesday', 'never', 'wednesday', 'sunday', 'friday', 'monday', 'thursday'],
            { description: 'Day of week for installing updates', default: undefined },
          ),
          time: t.String({
            minLength: 8,
            maxLength: 8,
            description: 'Time for installing updates, UTC',
          }),
        },
        { description: 'Automatic maintenance settings' },
      ),
    ),
    plan: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' })),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'ip-filter': t.Optional(
      t.Array(t.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    migration: t.Optional(
      t.Object(
        {
          host: t.String({
            minLength: 1,
            maxLength: 255,
            description: 'Hostname or IP address of the server where to migrate data from',
          }),
          port: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 65535,
            description: 'Port number of the server where to migrate data from',
          }),
          password: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 255,
              description: 'Password for authentication with the server where to migrate data from',
            }),
          ),
          ssl: t.Optional(
            t.Boolean({ description: 'The server where to migrate data from is secured with SSL' }),
          ),
          username: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 255,
              description:
                'User name for authentication with the server where to migrate data from',
            }),
          ),
          dbname: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 63,
              description: 'Database name for bootstrapping the initial connection',
            }),
          ),
          'ignore-dbs': t.Optional(
            t.String({
              minLength: 1,
              maxLength: 2048,
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            }),
          ),
          method: t.Optional(EnumMigrationMethodSchema),
        },
        { description: 'Migrate data from existing server' },
      ),
    ),
    version: t.Optional(t.String({ minLength: 1, description: 'Valkey major version' })),
    'valkey-settings': t.Optional(JsonSchemaValkeySchema),
  }),
  createDbaasServiceValkeyParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  createDbaasServiceValkeyBody: t.Object({
    'valkey-settings': t.Optional(JsonSchemaValkeySchema),
    'ip-filter': t.Optional(
      t.Array(t.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'fork-from-service': t.Optional(DbaasServiceNameSchema),
    maintenance: t.Optional(
      t.Object(
        {
          dow: t.UnionEnum(
            ['saturday', 'tuesday', 'never', 'wednesday', 'sunday', 'friday', 'monday', 'thursday'],
            { description: 'Day of week for installing updates', default: undefined },
          ),
          time: t.String({
            minLength: 8,
            maxLength: 8,
            description: 'Time for installing updates, UTC',
          }),
        },
        { description: 'Automatic maintenance settings' },
      ),
    ),
    version: t.Optional(t.String({ minLength: 1, description: 'Valkey major version' })),
    'recovery-backup-name': t.Optional(
      t.String({
        minLength: 1,
        description: 'Name of a backup to recover from for services that support backup names',
      }),
    ),
    plan: t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
    migration: t.Optional(
      t.Object(
        {
          host: t.String({
            minLength: 1,
            maxLength: 255,
            description: 'Hostname or IP address of the server where to migrate data from',
          }),
          port: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 65535,
            description: 'Port number of the server where to migrate data from',
          }),
          password: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 255,
              description: 'Password for authentication with the server where to migrate data from',
            }),
          ),
          ssl: t.Optional(
            t.Boolean({ description: 'The server where to migrate data from is secured with SSL' }),
          ),
          username: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 255,
              description:
                'User name for authentication with the server where to migrate data from',
            }),
          ),
          dbname: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 63,
              description: 'Database name for bootstrapping the initial connection',
            }),
          ),
          'ignore-dbs': t.Optional(
            t.String({
              minLength: 1,
              maxLength: 2048,
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            }),
          ),
          method: t.Optional(EnumMigrationMethodSchema),
        },
        { description: 'Migrate data from existing server' },
      ),
    ),
  }),
  deleteDbaasServiceValkeyParams: t.Object({ name: t.String() }),
  startDbaasValkeyMaintenanceParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  revealDbaasValkeyUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  listDbaasValkeyUsersParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasValkeyUserParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasValkeyUserBody: t.Object({
    username: DbaasUserUsernameSchema,
    'access-control': t.Optional(DbaasValkeyUserAccessControlSchema),
  }),
} as const

export type DbaasValkeyModel = {
  [k in keyof typeof DbaasValkeyModel]: UnwrapSchema<(typeof DbaasValkeyModel)[k]>
}
