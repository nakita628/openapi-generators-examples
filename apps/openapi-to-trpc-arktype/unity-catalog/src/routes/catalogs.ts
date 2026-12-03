import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogInfoSchema,
  CreateCatalogSchema,
  ListCatalogsResponseSchema,
  SecurablePropertiesMapSchema,
} from '../components'

const t = initTRPC.create()

export const catalogsRouter = t.router({
  getCatalogs: t.procedure
    .input(
      type({
        'page_token?': 'string',
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        'include_browse?': 'boolean',
      }),
    )
    .output(ListCatalogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogs: t.procedure
    .input(CreateCatalogSchema)
    .output(CatalogInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsName: t.procedure
    .input(type({ name: 'string', 'include_browse?': 'boolean' }))
    .output(CatalogInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsName: t.procedure
    .input(type({ name: 'string', 'force?': 'boolean' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsName: t.procedure
    .input(
      type({
        name: 'string',
        'owner?': type('string').describe(
          'Username of the new owner. The user must already exist.',
        ),
        'comment?': type('string').describe('User-provided free-form text description.'),
        'properties?': SecurablePropertiesMapSchema,
        'new_name?': type('string').describe('New name for the catalog.'),
      }),
    )
    .output(CatalogInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
