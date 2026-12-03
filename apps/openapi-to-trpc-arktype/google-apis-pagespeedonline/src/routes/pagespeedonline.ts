import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PagespeedApiPagespeedResponseV5Schema } from '../components'

const t = initTRPC.create()

export const pagespeedonlineRouter = t.router({
  getPagespeedonlineV5RunPagespeed: t.procedure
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
        url: 'string',
        'captchaToken?': 'string',
        'category?': type(
          "'CATEGORY_UNSPECIFIED' | 'ACCESSIBILITY' | 'BEST_PRACTICES' | 'PERFORMANCE' | 'PWA' | 'SEO'",
        ).array(),
        'locale?': 'string',
        'strategy?': "'STRATEGY_UNSPECIFIED' | 'DESKTOP' | 'MOBILE'",
        'utm_campaign?': 'string',
        'utm_source?': 'string',
      }),
    )
    .output(PagespeedApiPagespeedResponseV5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
