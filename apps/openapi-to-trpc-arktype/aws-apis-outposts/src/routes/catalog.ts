import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogItemClassSchema,
  FamilySchema,
  GetCatalogItemOutputSchema,
  ListCatalogItemsOutputSchema,
  SupportedStorageEnumSchema,
} from '../components'

const t = initTRPC.create()

export const catalogRouter = t.router({
  getCatalogItemCatalogItemId: t.procedure
    .input(
      type({
        CatalogItemId: type('string')
          .and(/OR-[A-Z0-9]{7}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
      }),
    )
    .output(GetCatalogItemOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogItems: t.procedure
    .input(
      type({
        'NextToken?': type('string')
          .and(/^(\d+)##(\S+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The pagination token.'),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum page size.',
        ),
        'ItemClassFilter?': type(CatalogItemClassSchema).array(),
        'SupportedStorageFilter?': type(SupportedStorageEnumSchema).array(),
        'EC2FamilyFilter?': type(FamilySchema).array(),
      }),
    )
    .output(ListCatalogItemsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
