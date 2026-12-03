import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocSchemaPostSchema, DocSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocsSlug: t.procedure
    .input(type({ slug: 'string' }))
    .output(DocSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDocsSlug: t.procedure
    .input(
      type({
        slug: 'string',
        'title?': type('string').describe('Title of the page.'),
        'type?': type("'basic' | 'error' | 'link'").describe(
          'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
        ),
        'body?': type('string').describe(
          'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
        ),
        'category?': type('string').describe(
          'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
        ),
        'hidden?': type('boolean').describe('Visibility of the page.'),
        'order?': type('number.integer').describe(
          'The position of the page in your project sidebar.',
        ),
        'parentDoc?': type('string').describe("The parent doc's ID, if the page is a subpage."),
        'error?': type({
          'code?': type('string').describe('The error code for docs with the "error" type.'),
        }),
        'categorySlug?': type('string').describe(
          'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
        ),
        'parentDocSlug?': type('string').describe(
          'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
        ),
      }),
    )
    .output(DocSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocsSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsSlugProduction: t.procedure
    .input(type({ slug: 'string' }))
    .output(DocSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocs: t.procedure
    .input(DocSchemaPostSchema)
    .output(DocSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocsSearch: t.procedure.input(type({ search: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
