import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AmpUrlSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AmpUrl' }),
)

export type AmpUrl = v.InferOutput<typeof AmpUrlSchema>

export const AmpUrlErrorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AmpUrlError' }),
)

export type AmpUrlError = v.InferOutput<typeof AmpUrlErrorSchema>

export const BatchGetAmpUrlsRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchGetAmpUrlsRequest' }),
)

export type BatchGetAmpUrlsRequest = v.InferOutput<typeof BatchGetAmpUrlsRequestSchema>

export const BatchGetAmpUrlsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchGetAmpUrlsResponse' }),
)

export type BatchGetAmpUrlsResponse = v.InferOutput<typeof BatchGetAmpUrlsResponseSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())
