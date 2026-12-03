import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  StatusOKSchema,
  TenantConfigSchema,
  TenantConfigV2Schema,
  TenantInputSchema,
  TenantInputV2Schema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const recipeRouter = t.router({
  postRecipeTotpDeviceImport: t.procedure
    .input(
      type({
        userId: UserIdSchema,
        'deviceName?': 'string',
        skew: 'number',
        period: 'number',
        secretKey: 'string',
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'deviceName?': 'string' })).or(
        type({ 'status?': "'DEVICE_ALREADY_EXISTS_ERROR'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyConnectionuridomain: t.procedure
    .input(type(type({ connectionUriDomain: 'string' })).and(TenantInputSchema))
    .output(type({ status: StatusOKSchema, createdNew: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyConnectionuridomainV2: t.procedure
    .input(type(type({ connectionUriDomain: 'string' })).and(TenantInputV2Schema))
    .output(type({ status: StatusOKSchema, createdNew: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeMultitenancyConnectionuridomainRemove: t.procedure
    .input(type({ connectionUriDomain: 'string' }))
    .output(type({ status: StatusOKSchema, didExist: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyConnectionuridomainList: t.procedure
    .output(
      type({
        status: StatusOKSchema,
        connectionUriDomains: type(
          type({
            'connectionUriDomain?': 'string',
            'apps?': type(
              type({ 'appId?': 'string', 'tenants?': type(TenantConfigSchema).array() }),
            ).array(),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyConnectionuridomainListV2: t.procedure
    .output(
      type({
        status: StatusOKSchema,
        connectionUriDomains: type(
          type({
            'connectionUriDomain?': 'string',
            'apps?': type(
              type({ 'appId?': 'string', 'tenants?': type(TenantConfigV2Schema).array() }),
            ).array(),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyApp: t.procedure
    .input(type(type({ appId: 'string' })).and(TenantInputSchema))
    .output(type({ status: StatusOKSchema, createdNew: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyAppV2: t.procedure
    .input(type(type({ appId: 'string' })).and(TenantInputV2Schema))
    .output(type({ status: StatusOKSchema, createdNew: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeMultitenancyAppRemove: t.procedure
    .input(type({ appId: 'string' }))
    .output(type({ status: StatusOKSchema, didExist: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyAppList: t.procedure
    .output(
      type({
        status: StatusOKSchema,
        apps: type(
          type({ 'appId?': 'string', 'tenants?': type(TenantConfigSchema).array() }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyAppListV2: t.procedure
    .output(
      type({
        status: StatusOKSchema,
        apps: type(
          type({ 'appId?': 'string', 'tenants?': type(TenantConfigV2Schema).array() }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
