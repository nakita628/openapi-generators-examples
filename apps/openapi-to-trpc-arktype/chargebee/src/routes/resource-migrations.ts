import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResourceMigrationSchema } from '../components'

const t = initTRPC.create()

export const resourceMigrationsRouter = t.router({
  getResourceMigrationsRetrieveLatest: t.procedure
    .input(
      type({
        from_site: type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        entity_type: "'customer'",
        entity_id: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    )
    .output(
      type({
        resource_migration: ResourceMigrationSchema.describe(
          'Resource object representing resource_migration\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
