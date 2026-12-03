import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InspectUrlIndexResponseSchema, RunMobileFriendlyTestResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1UrlInspectionIndexInspect: t.procedure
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
        'inspectionUrl?': type('string').describe(
          'Required. URL to inspect. Must be under the property specified in "site_url".',
        ),
        'languageCode?': type('string').describe(
          'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
        ),
        'siteUrl?': type('string').describe(
          'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
        ),
      }),
    )
    .output(InspectUrlIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UrlTestingToolsMobileFriendlyTestRun: t.procedure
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
        'requestScreenshot?': type('boolean').describe(
          'Whether or not screenshot is requested. Default is false.',
        ),
        'url?': type('string').describe('URL for inspection.'),
      }),
    )
    .output(RunMobileFriendlyTestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
