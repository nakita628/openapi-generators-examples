import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchGrantPermissionsResponseSchema,
  BatchPermissionsRequestEntrySchema,
} from '../components'

const t = initTRPC.create()

export const BatchGrantPermissionsRouter = t.router({
  postBatchGrantPermissions: t.procedure
    .input(
      type({
        'CatalogId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        Entries: type(BatchPermissionsRequestEntrySchema)
          .array()
          .describe(
            'A list of up to 20 entries for resource permissions to be granted by batch operation to the principal.',
          ),
      }),
    )
    .output(BatchGrantPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
