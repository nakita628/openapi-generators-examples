import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AmpUrlSchema = v.pipe(
  v.partial(
    v.object({
      ampUrl: v.pipe(
        v.string(),
        v.description("The AMP URL pointing to the publisher's web server."),
      ),
      cdnAmpUrl: v.pipe(
        v.string(),
        v.description(
          'The [AMP Cache URL](/amp/cache/overview#amp-cache-url-format) pointing to the cached document in the Google AMP Cache.',
        ),
      ),
      originalUrl: v.pipe(v.string(), v.description('The original non-AMP URL.')),
    }),
  ),
  v.description('AMP URL response for a requested URL.'),
)

export type AmpUrl = v.InferOutput<typeof AmpUrlSchema>

export const AmpUrlErrorSchema = v.pipe(
  v.partial(
    v.object({
      errorCode: v.pipe(
        v.picklist([
          'ERROR_CODE_UNSPECIFIED',
          'INPUT_URL_NOT_FOUND',
          'NO_AMP_URL',
          'APPLICATION_ERROR',
          'URL_IS_VALID_AMP',
          'URL_IS_INVALID_AMP',
        ]),
        v.description('The error code of an API call.'),
      ),
      errorMessage: v.pipe(v.string(), v.description('An optional descriptive error message.')),
      originalUrl: v.pipe(v.string(), v.description('The original non-AMP URL.')),
    }),
  ),
  v.description("AMP URL Error resource for a requested URL that couldn't be found."),
)

export type AmpUrlError = v.InferOutput<typeof AmpUrlErrorSchema>

export const BatchGetAmpUrlsRequestSchema = v.pipe(
  v.partial(
    v.object({
      lookupStrategy: v.pipe(
        v.picklist(['FETCH_LIVE_DOC', 'IN_INDEX_DOC']),
        v.description('The lookup_strategy being requested.'),
      ),
      urls: v.pipe(
        v.array(v.string()),
        v.description(
          'List of URLs to look up for the paired AMP URLs. The URLs are case-sensitive. Up to 50 URLs per lookup (see [Usage Limits](/amp/cache/reference/limits)).',
        ),
      ),
    }),
  ),
  v.description('AMP URL request for a batch of URLs.'),
)

export type BatchGetAmpUrlsRequest = v.InferOutput<typeof BatchGetAmpUrlsRequestSchema>

export const BatchGetAmpUrlsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ampUrls: v.pipe(
        v.array(AmpUrlSchema),
        v.description(
          'For each URL in BatchAmpUrlsRequest, the URL response. The response might not be in the same order as URLs in the batch request. If BatchAmpUrlsRequest contains duplicate URLs, AmpUrl is generated only once.',
        ),
      ),
      urlErrors: v.pipe(
        v.array(AmpUrlErrorSchema),
        v.description('The errors for requested URLs that have no AMP URL.'),
      ),
    }),
  ),
  v.description('Batch AMP URL response.'),
)

export type BatchGetAmpUrlsResponse = v.InferOutput<typeof BatchGetAmpUrlsResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const postV1AmpUrlsBatchGetHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchGetAmpUrlsRequestSchema,
  response: BatchGetAmpUrlsResponseSchema,
})
