import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FragmentNumberStringSchema, GetMediaForFragmentListOutputSchema } from '../components'

const t = initTRPC.create()

export const getMediaForFragmentListRouter = t.router({
  postGetMediaForFragmentList: t.procedure
    .input(
      type({
        'StreamName?': type('string')
          .and(/[a-zA-Z0-9_.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The name of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamARN</code> parameter.',
          ),
        'StreamARN?': type('string')
          .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamName</code> parameter.',
          ),
        Fragments: type(type(FragmentNumberStringSchema).array())
          .and(type('1 <= unknown[] <= 1000'))
          .describe(
            'A list of the numbers of fragments for which to retrieve media. You retrieve these values with <a>ListFragments</a>.',
          ),
      }),
    )
    .output(GetMediaForFragmentListOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
