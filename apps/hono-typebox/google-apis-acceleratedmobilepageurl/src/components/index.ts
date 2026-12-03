import { Type, Codec, type Static } from 'typebox'

export const AmpUrlSchema = Type.Object(
  {
    ampUrl: Type.Optional(
      Type.String({ description: "The AMP URL pointing to the publisher's web server." }),
    ),
    cdnAmpUrl: Type.Optional(
      Type.String({
        description:
          'The [AMP Cache URL](/amp/cache/overview#amp-cache-url-format) pointing to the cached document in the Google AMP Cache.',
      }),
    ),
    originalUrl: Type.Optional(Type.String({ description: 'The original non-AMP URL.' })),
  },
  { description: 'AMP URL response for a requested URL.' },
)

export type AmpUrl = Static<typeof AmpUrlSchema>

export const AmpUrlErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ERROR_CODE_UNSPECIFIED'),
          Type.Literal('INPUT_URL_NOT_FOUND'),
          Type.Literal('NO_AMP_URL'),
          Type.Literal('APPLICATION_ERROR'),
          Type.Literal('URL_IS_VALID_AMP'),
          Type.Literal('URL_IS_INVALID_AMP'),
        ],
        { description: 'The error code of an API call.' },
      ),
    ),
    errorMessage: Type.Optional(
      Type.String({ description: 'An optional descriptive error message.' }),
    ),
    originalUrl: Type.Optional(Type.String({ description: 'The original non-AMP URL.' })),
  },
  { description: "AMP URL Error resource for a requested URL that couldn't be found." },
)

export type AmpUrlError = Static<typeof AmpUrlErrorSchema>

export const BatchGetAmpUrlsRequestSchema = Type.Object(
  {
    lookupStrategy: Type.Optional(
      Type.Union([Type.Literal('FETCH_LIVE_DOC'), Type.Literal('IN_INDEX_DOC')], {
        description: 'The lookup_strategy being requested.',
      }),
    ),
    urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of URLs to look up for the paired AMP URLs. The URLs are case-sensitive. Up to 50 URLs per lookup (see [Usage Limits](/amp/cache/reference/limits)).',
      }),
    ),
  },
  { description: 'AMP URL request for a batch of URLs.' },
)

export type BatchGetAmpUrlsRequest = Static<typeof BatchGetAmpUrlsRequestSchema>

export const BatchGetAmpUrlsResponseSchema = Type.Object(
  {
    ampUrls: Type.Optional(
      Type.Array(AmpUrlSchema, {
        description:
          'For each URL in BatchAmpUrlsRequest, the URL response. The response might not be in the same order as URLs in the batch request. If BatchAmpUrlsRequest contains duplicate URLs, AmpUrl is generated only once.',
      }),
    ),
    urlErrors: Type.Optional(
      Type.Array(AmpUrlErrorSchema, {
        description: 'The errors for requested URLs that have no AMP URL.',
      }),
    ),
  },
  { description: 'Batch AMP URL response.' },
)

export type BatchGetAmpUrlsResponse = Static<typeof BatchGetAmpUrlsResponseSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()
