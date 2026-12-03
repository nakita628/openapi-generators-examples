import { defineHandler } from 'hono/factory'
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
}).annotate({ description: 'AMP URL response for a requested URL.' })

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
}).annotate({ description: "AMP URL Error resource for a requested URL that couldn't be found." })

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
}).annotate({ description: 'AMP URL request for a batch of URLs.' })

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
}).annotate({ description: 'Batch AMP URL response.' })

export type BatchGetAmpUrlsResponse = Schema.Schema.Type<typeof BatchGetAmpUrlsResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const postV1AmpUrlsBatchGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchGetAmpUrlsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchGetAmpUrlsResponseSchema),
})
