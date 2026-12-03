import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WebfontListSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Webfonts: t.procedure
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
        'capability?': type("'CAPABILITY_UNSPECIFIED' | 'WOFF2' | 'VF'").array(),
        'family?': 'string[]',
        'sort?': "'SORT_UNDEFINED' | 'ALPHA' | 'DATE' | 'POPULARITY' | 'STYLE' | 'TRENDING'",
        'subset?': 'string',
      }),
    )
    .output(WebfontListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
