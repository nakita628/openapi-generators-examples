import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClientIDTypeSchema, TagSchema, ThumbprintTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateOpenIDConnectProviderRouter = t.router({
  getActionCreateOpenIDConnectProvider: t.procedure
    .input(
      type({
        Url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Contains a URL that specifies the endpoint for an OpenID Connect provider.'),
        'ClientIDList?': type(ClientIDTypeSchema).array(),
        ThumbprintList: type(ThumbprintTypeSchema)
          .array()
          .describe('Contains a list of thumbprints of identity provider server certificates.'),
        'Tags?': type(type(TagSchema).array()).and(type('unknown[] <= 50')),
        Action: "'CreateOpenIDConnectProvider'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateOpenIDConnectProvider: t.procedure
    .input(type({ Action: "'CreateOpenIDConnectProvider'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
