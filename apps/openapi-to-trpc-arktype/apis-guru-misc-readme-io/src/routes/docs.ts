import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocSchema } from '../components'

const t = initTRPC.create()

export const docsRouter = t.router({
  postDocs: t.procedure.input(DocSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDocsSearch: t.procedure.input(type({ search: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsSlug: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putDocsSlug: t.procedure
    .input(
      type({
        slug: 'string',
        'body?': type('string').describe(
          'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
        ),
        category: type('string').describe(
          'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
        ),
        'hidden?': type('boolean').describe('Visibility of the page'),
        'parentDoc?': type('string').describe(
          'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
        ),
        title: type('string').describe('Title of the page'),
        'type?': type("'basic' | 'error' | 'link'").describe(
          'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocsSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
