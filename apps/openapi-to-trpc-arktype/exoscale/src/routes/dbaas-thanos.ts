import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DbaasServiceNameSchema,
  DbaasServiceThanosSchema,
  DbaasUserThanosSecretsSchema,
  DbaasUserUsernameSchema,
  JsonSchemaThanosSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasThanosRouter = t.router({
  putDbaasThanosNameMaintenanceStart: t.procedure
    .input(type({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasThanosServiceNameUserUsernamePasswordReveal: t.procedure
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserThanosSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasThanosName: t.procedure
    .input(type({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceThanosSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasThanosName: t.procedure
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
        'ip-filter?': type('string[]').describe(
          'Allowed CIDR address blocks for incoming connections',
        ),
        'thanos-settings?': JsonSchemaThanosSchema.describe('Thanos specific settings'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasThanosName: t.procedure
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
        'ip-filter?': type('string[]').describe(
          'Allowed CIDR address blocks for incoming connections',
        ),
        'thanos-settings?': JsonSchemaThanosSchema.describe('Thanos specific settings'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasThanosName: t.procedure
    .input(type({ name: 'string' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
