import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Pc2MigrationSchema } from '../components'

const t = initTRPC.create()

export const pc2MigrationsRouter = t.router({
  postPc2MigrationsPc2MigrationIdContactSupport: t.procedure
    .input(type({ 'pc2-migration-id': 'string' }))
    .output(
      type({
        pc2_migration: Pc2MigrationSchema.describe('Resource object representing pc2_migration'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationsPc2MigrationId: t.procedure
    .input(type({ 'pc2-migration-id': 'string' }))
    .output(
      type({
        pc2_migration: Pc2MigrationSchema.describe('Resource object representing pc2_migration'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2Migrations: t.procedure
    .output(
      type({
        pc2_migration: Pc2MigrationSchema.describe('Resource object representing pc2_migration'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationsPc2MigrationIdInitiate: t.procedure
    .input(type({ 'pc2-migration-id': 'string' }))
    .output(
      type({
        pc2_migration: Pc2MigrationSchema.describe('Resource object representing pc2_migration'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
