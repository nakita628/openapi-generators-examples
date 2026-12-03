import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomPageSchema } from '../components'

const t = initTRPC.create()

export const custompagesRouter = t.router({
  getCustompages: t.procedure
    .input(
      type({
        'perPage?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustompages: t.procedure.input(CustomPageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustompagesSlug: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCustompagesSlug: t.procedure
    .input(
      type({
        slug: 'string',
        title: type('string').describe('Title of the custom page.'),
        'body?': type('string').describe('Body formatted in Markdown (displayed by default).'),
        'html?': type('string').describe(
          'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
        ),
        'htmlmode?': type('boolean').describe(
          '**true** if `html` should be displayed, **false** if `body` should be displayed.',
        ),
        'hidden?': type('boolean').describe('Visibility of the custom page.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustompagesSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
