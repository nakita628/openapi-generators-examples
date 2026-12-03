import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImportPlaybackKeyPairResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const ImportPlaybackKeyPairRouter = t.router({
  postImportPlaybackKeyPair: t.procedure
    .input(
      type({
        'name?': type('string')
          .and(/^[a-zA-Z0-9-_]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Playback-key-pair name. The value does not need to be unique.'),
        publicKeyMaterial: type('string').describe(
          'The public portion of a customer-generated key pair.',
        ),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        ),
      }),
    )
    .output(ImportPlaybackKeyPairResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
