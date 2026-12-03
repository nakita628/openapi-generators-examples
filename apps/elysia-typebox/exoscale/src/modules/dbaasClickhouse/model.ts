import { t, type UnwrapSchema } from 'elysia'
import {
  DbaasClickhouseUserRoleInputSchema,
  DbaasServiceNameSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  JsonSchemaClickhouseSchema,
} from '../../components/schemas'

export const DbaasClickhouseModel = {
  getDbaasServiceClickhouseParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceClickhouseParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceClickhouseBody: t.Object({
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
    version: t.Optional(t.String({ minLength: 1, description: 'ClickHouse major version' })),
    'ip-filter': t.Optional(
      t.Array(t.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    'clickhouse-settings': t.Optional(JsonSchemaClickhouseSchema),
  }),
  createDbaasServiceClickhouseParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  createDbaasServiceClickhouseBody: t.Object({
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
    plan: t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    version: t.Optional(t.String({ minLength: 1, description: 'ClickHouse major version' })),
    'ip-filter': t.Optional(
      t.Array(t.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    'clickhouse-settings': t.Optional(JsonSchemaClickhouseSchema),
    'fork-from-service': t.Optional(DbaasServiceNameSchema),
    'recovery-backup-name': t.Optional(
      t.String({
        minLength: 1,
        description: 'Name of a backup to recover from for services that support backup names',
      }),
    ),
  }),
  deleteDbaasServiceClickhouseParams: t.Object({ name: t.String() }),
  listDbaasClickhouseRolesParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  deleteDbaasClickhouseRoleParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    'role-uuid': t.String({ format: 'uuid' }),
  }),
  resetDbaasClickhouseUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  resetDbaasClickhouseUserPasswordBody: t.Object({ password: t.Optional(DbaasUserPasswordSchema) }),
  getDbaasClickhouseAclConfigParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  listDbaasClickhouseUsersParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasClickhouseUserParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasClickhouseUserBody: t.Object({
    username: DbaasUserUsernameSchema,
    password: t.Optional(DbaasUserPasswordSchema),
    roles: t.Optional(
      t.Array(DbaasClickhouseUserRoleInputSchema, {
        description: 'ClickHouse roles to grant to the user',
      }),
    ),
  }),
  revealDbaasClickhouseUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  deleteDbaasClickhouseUserParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    'user-uuid': t.String({ format: 'uuid' }),
  }),
  startDbaasClickhouseMaintenanceParams: t.Object({
    name: t.String({ minLength: 0, maxLength: 63 }),
  }),
} as const

export type DbaasClickhouseModel = {
  [k in keyof typeof DbaasClickhouseModel]: UnwrapSchema<(typeof DbaasClickhouseModel)[k]>
}
