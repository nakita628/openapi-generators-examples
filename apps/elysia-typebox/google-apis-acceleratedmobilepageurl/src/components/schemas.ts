import { t } from 'elysia'

export const AmpUrlSchema = t.Object(
  {
    ampUrl: t.Optional(
      t.String({ description: "The AMP URL pointing to the publisher's web server." }),
    ),
    cdnAmpUrl: t.Optional(
      t.String({
        description:
          'The [AMP Cache URL](/amp/cache/overview#amp-cache-url-format) pointing to the cached document in the Google AMP Cache.',
      }),
    ),
    originalUrl: t.Optional(t.String({ description: 'The original non-AMP URL.' })),
  },
  { description: 'AMP URL response for a requested URL.' },
)

export const AmpUrlErrorSchema = t.Object(
  {
    errorCode: t.Optional(
      t.UnionEnum(
        [
          'ERROR_CODE_UNSPECIFIED',
          'INPUT_URL_NOT_FOUND',
          'NO_AMP_URL',
          'APPLICATION_ERROR',
          'URL_IS_VALID_AMP',
          'URL_IS_INVALID_AMP',
        ],
        { description: 'The error code of an API call.', default: undefined },
      ),
    ),
    errorMessage: t.Optional(t.String({ description: 'An optional descriptive error message.' })),
    originalUrl: t.Optional(t.String({ description: 'The original non-AMP URL.' })),
  },
  { description: "AMP URL Error resource for a requested URL that couldn't be found." },
)

export const BatchGetAmpUrlsRequestSchema = t.Object(
  {
    lookupStrategy: t.Optional(
      t.UnionEnum(['FETCH_LIVE_DOC', 'IN_INDEX_DOC'], {
        description: 'The lookup_strategy being requested.',
        default: undefined,
      }),
    ),
    urls: t.Optional(
      t.Array(t.String(), {
        description:
          'List of URLs to look up for the paired AMP URLs. The URLs are case-sensitive. Up to 50 URLs per lookup (see [Usage Limits](/amp/cache/reference/limits)).',
      }),
    ),
  },
  { description: 'AMP URL request for a batch of URLs.' },
)

export const BatchGetAmpUrlsResponseSchema = t.Object(
  {
    ampUrls: t.Optional(
      t.Array(AmpUrlSchema, {
        description:
          'For each URL in BatchAmpUrlsRequest, the URL response. The response might not be in the same order as URLs in the batch request. If BatchAmpUrlsRequest contains duplicate URLs, AmpUrl is generated only once.',
      }),
    ),
    urlErrors: t.Optional(
      t.Array(AmpUrlErrorSchema, {
        description: 'The errors for requested URLs that have no AMP URL.',
      }),
    ),
  },
  { description: 'Batch AMP URL response.' },
)
