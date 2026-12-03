import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AmpUrlSchema = Schema.Struct({
  ampUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "The AMP URL pointing to the publisher's web server." }),
  ),
  cdnAmpUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [AMP Cache URL](/amp/cache/overview#amp-cache-url-format) pointing to the cached document in the Google AMP Cache.',
    }),
  ),
  originalUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The original non-AMP URL.' }),
  ),
})
  .annotate({ description: 'AMP URL response for a requested URL.' })
  .annotate({ identifier: 'AmpUrl' })

export type AmpUrl = Schema.Schema.Type<typeof AmpUrlSchema>

export const AmpUrlErrorSchema = Schema.Struct({
  errorCode: Schema.optionalKey(
    Schema.Literals([
      'ERROR_CODE_UNSPECIFIED',
      'INPUT_URL_NOT_FOUND',
      'NO_AMP_URL',
      'APPLICATION_ERROR',
      'URL_IS_VALID_AMP',
      'URL_IS_INVALID_AMP',
    ]).annotate({ description: 'The error code of an API call.' }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional descriptive error message.' }),
  ),
  originalUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The original non-AMP URL.' }),
  ),
})
  .annotate({ description: "AMP URL Error resource for a requested URL that couldn't be found." })
  .annotate({ identifier: 'AmpUrlError' })

export type AmpUrlError = Schema.Schema.Type<typeof AmpUrlErrorSchema>

export const BatchGetAmpUrlsRequestSchema = Schema.Struct({
  lookupStrategy: Schema.optionalKey(
    Schema.Literals(['FETCH_LIVE_DOC', 'IN_INDEX_DOC']).annotate({
      description: 'The lookup_strategy being requested.',
    }),
  ),
  urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of URLs to look up for the paired AMP URLs. The URLs are case-sensitive. Up to 50 URLs per lookup (see [Usage Limits](/amp/cache/reference/limits)).',
    }),
  ),
})
  .annotate({ description: 'AMP URL request for a batch of URLs.' })
  .annotate({ identifier: 'BatchGetAmpUrlsRequest' })

export type BatchGetAmpUrlsRequest = Schema.Schema.Type<typeof BatchGetAmpUrlsRequestSchema>

export const BatchGetAmpUrlsResponseSchema = Schema.Struct({
  ampUrls: Schema.optionalKey(
    Schema.Array(AmpUrlSchema).annotate({
      description:
        'For each URL in BatchAmpUrlsRequest, the URL response. The response might not be in the same order as URLs in the batch request. If BatchAmpUrlsRequest contains duplicate URLs, AmpUrl is generated only once.',
    }),
  ),
  urlErrors: Schema.optionalKey(
    Schema.Array(AmpUrlErrorSchema).annotate({
      description: 'The errors for requested URLs that have no AMP URL.',
    }),
  ),
})
  .annotate({ description: 'Batch AMP URL response.' })
  .annotate({ identifier: 'BatchGetAmpUrlsResponse' })

export type BatchGetAmpUrlsResponse = Schema.Schema.Type<typeof BatchGetAmpUrlsResponseSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
