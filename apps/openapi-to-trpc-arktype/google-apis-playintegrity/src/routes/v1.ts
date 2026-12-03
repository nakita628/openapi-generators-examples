import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DecodeIntegrityTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1PackageNameDecodeIntegrityToken: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        'integrityToken?': type('string').describe('Encoded integrity token.'),
      }),
    )
    .output(DecodeIntegrityTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
