import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CategorySchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(
      type({
        'perPage?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategories: t.procedure.input(type(CategorySchema).and('unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCategoriesSlug: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCategoriesSlug: t.procedure
    .input(
      type({
        slug: 'string',
        'title?': type('string').describe(
          'A short title for the category. This is what will show in the sidebar.',
        ),
        'type?': type("'reference' | 'guide'").describe(
          'A category can be part of your reference or guide documentation, which is determined by this field.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCategoriesSlugDocs: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
