import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSAMLProviderRouter = t.router({
  getActionCreateSAMLProvider: t.procedure
    .input(
      type({
        SAMLMetadataDocument: type('string')
          .narrow((data, ctx) => [...data].length >= 1000 || ctx.mustBe('at least 1000 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'),
          ),
        Name: type('string')
          .and(/[\w._-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'Tags?': type(type(TagSchema).array()).and(type('unknown[] <= 50')),
        Action: "'CreateSAMLProvider'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSAMLProvider: t.procedure
    .input(type({ Action: "'CreateSAMLProvider'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
