import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DbaasClickhouseAclConfigSchema,
  DbaasClickhouseRolesSchema,
  DbaasClickhouseUserRoleInputSchema,
  DbaasClickhouseUsersSchema,
  DbaasServiceClickhouseSchema,
  DbaasServiceNameSchema,
  DbaasUserClickhouseSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  JsonSchemaClickhouseSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasClickhouseRouter = t.router({
  getDbaasClickhouseName: t.procedure
    .input(type({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceClickhouseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasClickhouseName: t.procedure
    .input(
      type({
        name: DbaasServiceNameSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('ClickHouse major version'),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'clickhouse-settings?': JsonSchemaClickhouseSchema.describe('ClickHouse-specific settings'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasClickhouseName: t.procedure
    .input(
      type({
        name: DbaasServiceNameSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('ClickHouse major version'),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'clickhouse-settings?': JsonSchemaClickhouseSchema.describe('ClickHouse-specific settings'),
        'fork-from-service?': DbaasServiceNameSchema.describe('Service to fork from'),
        'recovery-backup-name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of a backup to recover from for services that support backup names'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasClickhouseName: t.procedure
    .input(type({ name: 'string' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameRole: t.procedure
    .input(type({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasClickhouseServiceNameRoleRoleUuid: t.procedure
    .input(type({ 'service-name': DbaasServiceNameSchema, 'role-uuid': 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasClickhouseServiceNameUserUsernamePasswordReset: t.procedure
    .input(
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'password?': DbaasUserPasswordSchema.describe('New password'),
      }),
    )
    .output(DbaasUserClickhouseSecretsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameAclConfig: t.procedure
    .input(type({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseAclConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameUser: t.procedure
    .input(type({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasClickhouseServiceNameUser: t.procedure
    .input(
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema.describe('Username'),
        'password?': DbaasUserPasswordSchema.describe('Password'),
        'roles?': type(DbaasClickhouseUserRoleInputSchema)
          .array()
          .describe('ClickHouse roles to grant to the user'),
      }),
    )
    .output(DbaasUserClickhouseSecretsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameUserUsernamePasswordReveal: t.procedure
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserClickhouseSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasClickhouseServiceNameUserUserUuid: t.procedure
    .input(type({ 'service-name': DbaasServiceNameSchema, 'user-uuid': 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasClickhouseNameMaintenanceStart: t.procedure
    .input(type({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
