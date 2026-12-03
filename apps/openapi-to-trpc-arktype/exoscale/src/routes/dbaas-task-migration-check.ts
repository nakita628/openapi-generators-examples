import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasServiceNameSchema, EnumMigrationMethodSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasTaskMigrationCheckRouter = t.router({
  postDbaasTaskMigrationCheckService: t.procedure
    .input(
      type({
        service: DbaasServiceNameSchema,
        'source-service-uri': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
          ),
        'method?': EnumMigrationMethodSchema.describe(
          'The migration method to be used (currently supported only by MySQL service type)',
        ),
        'ignore-dbs?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
