import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetDataLakeSettingsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetDataLakeSettingsRouter = t.router({
  postGetDataLakeSettings: t.procedure
    .input(
      type({
        'CatalogId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
      }),
    )
    .output(GetDataLakeSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
