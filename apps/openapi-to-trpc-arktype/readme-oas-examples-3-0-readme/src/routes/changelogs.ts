import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChangelogSchema } from '../components'

const t = initTRPC.create()

export const changelogsRouter = t.router({
  getChangelogs: t.procedure
    .input(
      type({
        'perPage?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangelogs: t.procedure.input(ChangelogSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChangelogsSlug: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putChangelogsSlug: t.procedure
    .input(
      type({
        slug: 'string',
        title: type('string').describe('Title of the changelog.'),
        'type?': "'' | 'added' | 'fixed' | 'improved' | 'deprecated' | 'removed'",
        body: type('string').describe('Body content of the changelog.'),
        'hidden?': type('boolean').describe('Visibility of the changelog.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChangelogsSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
