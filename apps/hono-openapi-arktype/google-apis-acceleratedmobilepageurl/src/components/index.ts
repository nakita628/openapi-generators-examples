import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AmpUrlSchema = type({
  'ampUrl?': type('string').describe("The AMP URL pointing to the publisher's web server."),
  'cdnAmpUrl?': type('string').describe(
    'The [AMP Cache URL](/amp/cache/overview#amp-cache-url-format) pointing to the cached document in the Google AMP Cache.',
  ),
  'originalUrl?': type('string').describe('The original non-AMP URL.'),
})
  .describe('AMP URL response for a requested URL.')
  .configure({ ref: 'AmpUrl' })

export type AmpUrl = typeof AmpUrlSchema.infer

export const AmpUrlErrorSchema = type({
  'errorCode?': type(
    "'ERROR_CODE_UNSPECIFIED' | 'INPUT_URL_NOT_FOUND' | 'NO_AMP_URL' | 'APPLICATION_ERROR' | 'URL_IS_VALID_AMP' | 'URL_IS_INVALID_AMP'",
  ).describe('The error code of an API call.'),
  'errorMessage?': type('string').describe('An optional descriptive error message.'),
  'originalUrl?': type('string').describe('The original non-AMP URL.'),
})
  .describe("AMP URL Error resource for a requested URL that couldn't be found.")
  .configure({ ref: 'AmpUrlError' })

export type AmpUrlError = typeof AmpUrlErrorSchema.infer

export const BatchGetAmpUrlsRequestSchema = type({
  'lookupStrategy?': type("'FETCH_LIVE_DOC' | 'IN_INDEX_DOC'").describe(
    'The lookup_strategy being requested.',
  ),
  'urls?': type('string[]').describe(
    'List of URLs to look up for the paired AMP URLs. The URLs are case-sensitive. Up to 50 URLs per lookup (see [Usage Limits](/amp/cache/reference/limits)).',
  ),
})
  .describe('AMP URL request for a batch of URLs.')
  .configure({ ref: 'BatchGetAmpUrlsRequest' })

export type BatchGetAmpUrlsRequest = typeof BatchGetAmpUrlsRequestSchema.infer

export const BatchGetAmpUrlsResponseSchema = type({
  'ampUrls?': type(AmpUrlSchema)
    .array()
    .describe(
      'For each URL in BatchAmpUrlsRequest, the URL response. The response might not be in the same order as URLs in the batch request. If BatchAmpUrlsRequest contains duplicate URLs, AmpUrl is generated only once.',
    ),
  'urlErrors?': type(AmpUrlErrorSchema)
    .array()
    .describe('The errors for requested URLs that have no AMP URL.'),
})
  .describe('Batch AMP URL response.')
  .configure({ ref: 'BatchGetAmpUrlsResponse' })

export type BatchGetAmpUrlsResponse = typeof BatchGetAmpUrlsResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))
