import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CertificateInfoSchema = Type.Object(
  {
    sha256Fingerprint: Type.Optional(
      Type.String({
        description:
          'The uppercase SHA-265 fingerprint of the certificate. From the PEM certificate, it can be acquired like this: $ keytool -printcert -file $CERTFILE | grep SHA256: SHA256: 14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83: \\ 42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5 or like this: $ openssl x509 -in $CERTFILE -noout -fingerprint -sha256 SHA256 Fingerprint=14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64: \\ 16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5 In this example, the contents of this field would be `14:6D:E9:83:C5:73: 06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF: 44:E5`. If these tools are not available to you, you can convert the PEM certificate into the DER format, compute the SHA-256 hash of that string and represent the result as a hexstring (that is, uppercase hexadecimal representations of each octet, separated by colons).',
      }),
    ),
  },
  { ref: 'CertificateInfo', description: 'Describes an X509 certificate.' },
)

export type CertificateInfo = Static<typeof CertificateInfoSchema>

export const AndroidAppAssetSchema = Type.Object(
  {
    certificate: Type.Optional(CertificateInfoSchema),
    packageName: Type.Optional(
      Type.String({
        description:
          'Android App assets are naturally identified by their Java package name. For example, the Google Maps app uses the package name `com.google.android.apps.maps`. REQUIRED',
      }),
    ),
  },
  { ref: 'AndroidAppAsset', description: 'Describes an android app asset.' },
)

export type AndroidAppAsset = Static<typeof AndroidAppAssetSchema>

export const WebAssetSchema = Type.Object(
  {
    site: Type.Optional(
      Type.String({
        description:
          'Web assets are identified by a URL that contains only the scheme, hostname and port parts. The format is http[s]://[:] Hostnames must be fully qualified: they must end in a single period ("`.`"). Only the schemes "http" and "https" are currently allowed. Port numbers are given as a decimal number, and they must be omitted if the standard port numbers are used: 80 for http and 443 for https. We call this limited URL the "site". All URLs that share the same scheme, hostname and port are considered to be a part of the site and thus belong to the web asset. Example: the asset with the site `https://www.google.com` contains all these URLs: * `https://www.google.com/` * `https://www.google.com:443/` * `https://www.google.com/foo` * `https://www.google.com/foo?bar` * `https://www.google.com/foo#bar` * `https://user@password:www.google.com/` But it does not contain these URLs: * `http://www.google.com/` (wrong scheme) * `https://google.com/` (hostname does not match) * `https://www.google.com:444/` (port does not match) REQUIRED',
      }),
    ),
  },
  { ref: 'WebAsset', description: 'Describes a web asset.' },
)

export type WebAsset = Static<typeof WebAssetSchema>

export const AssetSchema = Type.Object(
  { androidApp: Type.Optional(AndroidAppAssetSchema), web: Type.Optional(WebAssetSchema) },
  {
    ref: 'Asset',
    description:
      'Uniquely identifies an asset. A digital asset is an identifiable and addressable online entity that typically provides some service or content. Examples of assets are websites, Android apps, Twitter feeds, and Plus Pages.',
  },
)

export type Asset = Static<typeof AssetSchema>

export const StatementTemplateSchema = Type.Object(
  {
    relation: Type.Optional(
      Type.String({
        description:
          'The relationship being asserted between the source and target. If omitted, you must specify a BulkCheckRequest.default_relation value to use here.',
      }),
    ),
    source: Type.Optional(AssetSchema),
    target: Type.Optional(AssetSchema),
  },
  {
    ref: 'StatementTemplate',
    description:
      'A single statement to check in a bulk call using BulkCheck. See CheckRequest for details about each field.',
  },
)

export type StatementTemplate = Static<typeof StatementTemplateSchema>

export const BulkCheckRequestSchema = Type.Object(
  {
    allowGoogleInternalDataSources: Type.Optional(
      Type.Boolean({
        description:
          'Same configuration as in Check request, all statements checks will use same configurations.',
      }),
    ),
    defaultRelation: Type.Optional(
      Type.String({
        description:
          'If specified, will be used in any given template statement that doesn’t specify a relation.',
      }),
    ),
    defaultSource: Type.Optional(AssetSchema),
    defaultTarget: Type.Optional(AssetSchema),
    skipCacheLookup: Type.Optional(
      Type.Boolean({
        description:
          'Same configuration as in Check request, all statements checks will use same configurations.',
      }),
    ),
    statements: Type.Optional(
      Type.Array(StatementTemplateSchema, {
        description:
          'List of statements to check. For each statement, you can omit a field if the corresponding default_* field below was supplied. Minimum 1 statement; maximum 1,000 statements. Any additional statements will be ignored.',
      }),
    ),
  },
  {
    ref: 'BulkCheckRequest',
    description:
      'Message used to check for the existence of multiple digital asset links within a single RPC.',
  },
)

export type BulkCheckRequest = Static<typeof BulkCheckRequestSchema>

export const CheckResponseSchema = Type.Object(
  {
    debugString: Type.Optional(
      Type.String({
        description:
          'Human-readable message containing information intended to help end users understand, reproduce and debug the result. The message will be in English and we are currently not planning to offer any translations. Please note that no guarantees are made about the contents or format of this string. Any aspect of it may be subject to change without notice. You should not attempt to programmatically parse this data. For programmatic access, use the error_code field below.',
      }),
    ),
    errorCode: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ERROR_CODE_UNSPECIFIED'),
          Type.Literal('ERROR_CODE_INVALID_QUERY'),
          Type.Literal('ERROR_CODE_FETCH_ERROR'),
          Type.Literal('ERROR_CODE_FAILED_SSL_VALIDATION'),
          Type.Literal('ERROR_CODE_REDIRECT'),
          Type.Literal('ERROR_CODE_TOO_LARGE'),
          Type.Literal('ERROR_CODE_MALFORMED_HTTP_RESPONSE'),
          Type.Literal('ERROR_CODE_WRONG_CONTENT_TYPE'),
          Type.Literal('ERROR_CODE_MALFORMED_CONTENT'),
          Type.Literal('ERROR_CODE_SECURE_ASSET_INCLUDES_INSECURE'),
          Type.Literal('ERROR_CODE_FETCH_BUDGET_EXHAUSTED'),
        ]),
        { description: 'Error codes that describe the result of the Check operation.' },
      ),
    ),
    linked: Type.Optional(
      Type.Boolean({
        description:
          'Set to true if the assets specified in the request are linked by the relation specified in the request.',
      }),
    ),
    maxAge: Type.Optional(
      Type.String({
        description:
          'From serving time, how much longer the response should be considered valid barring further updates. REQUIRED',
      }),
    ),
  },
  { ref: 'CheckResponse', description: 'Response message for the CheckAssetLinks call.' },
)

export type CheckResponse = Static<typeof CheckResponseSchema>

export const BulkCheckResponseSchema = Type.Object(
  {
    bulkErrorCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ERROR_CODE_UNSPECIFIED'),
          Type.Literal('ERROR_CODE_INVALID_QUERY'),
          Type.Literal('ERROR_CODE_FETCH_ERROR'),
          Type.Literal('ERROR_CODE_FAILED_SSL_VALIDATION'),
          Type.Literal('ERROR_CODE_REDIRECT'),
          Type.Literal('ERROR_CODE_TOO_LARGE'),
          Type.Literal('ERROR_CODE_MALFORMED_HTTP_RESPONSE'),
          Type.Literal('ERROR_CODE_WRONG_CONTENT_TYPE'),
          Type.Literal('ERROR_CODE_MALFORMED_CONTENT'),
          Type.Literal('ERROR_CODE_SECURE_ASSET_INCLUDES_INSECURE'),
          Type.Literal('ERROR_CODE_FETCH_BUDGET_EXHAUSTED'),
        ],
        {
          description:
            'Error code for the entire request. Present only if the entire request failed. Individual check errors will not trigger the presence of this field.',
        },
      ),
    ),
    checkResults: Type.Optional(
      Type.Array(CheckResponseSchema, {
        description:
          'List of results for each check request. Results are returned in the same order in which they were sent in the request.',
      }),
    ),
  },
  {
    ref: 'BulkCheckResponse',
    description:
      'Response for BulkCheck call. Results are sent in a list in the same order in which they were sent. Individual check errors are described in the appropriate check_results entry. If the entire call fails, the response will include a bulk_error_code field describing the error.',
  },
)

export type BulkCheckResponse = Static<typeof BulkCheckResponseSchema>

export const StatementSchema = Type.Object(
  {
    relation: Type.Optional(
      Type.String({
        description:
          "The relation identifies the use of the statement as intended by the source asset's owner (that is, the person or entity who issued the statement). Every complete statement has a relation. We identify relations with strings of the format `/`, where `` must be one of a set of pre-defined purpose categories, and `` is a free-form lowercase alphanumeric string that describes the specific use case of the statement. Refer to [our API documentation](/digital-asset-links/v1/relation-strings) for the current list of supported relations. Example: `delegate_permission/common.handle_all_urls` REQUIRED",
      }),
    ),
    source: Type.Optional(AssetSchema),
    target: Type.Optional(AssetSchema),
  },
  {
    ref: 'Statement',
    description:
      'Describes a reliable statement that has been made about the relationship between a source asset and a target asset. Statements are always made by the source asset, either directly or by delegating to a statement list that is stored elsewhere. For more detailed definitions of statements and assets, please refer to our [API documentation landing page](/digital-asset-links/v1/getting-started).',
  },
)

export type Statement = Static<typeof StatementSchema>

export const ListResponseSchema = Type.Object(
  {
    debugString: Type.Optional(
      Type.String({
        description:
          'Human-readable message containing information intended to help end users understand, reproduce and debug the result. The message will be in English and we are currently not planning to offer any translations. Please note that no guarantees are made about the contents or format of this string. Any aspect of it may be subject to change without notice. You should not attempt to programmatically parse this data. For programmatic access, use the error_code field below.',
      }),
    ),
    errorCode: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ERROR_CODE_UNSPECIFIED'),
          Type.Literal('ERROR_CODE_INVALID_QUERY'),
          Type.Literal('ERROR_CODE_FETCH_ERROR'),
          Type.Literal('ERROR_CODE_FAILED_SSL_VALIDATION'),
          Type.Literal('ERROR_CODE_REDIRECT'),
          Type.Literal('ERROR_CODE_TOO_LARGE'),
          Type.Literal('ERROR_CODE_MALFORMED_HTTP_RESPONSE'),
          Type.Literal('ERROR_CODE_WRONG_CONTENT_TYPE'),
          Type.Literal('ERROR_CODE_MALFORMED_CONTENT'),
          Type.Literal('ERROR_CODE_SECURE_ASSET_INCLUDES_INSECURE'),
          Type.Literal('ERROR_CODE_FETCH_BUDGET_EXHAUSTED'),
        ]),
        { description: 'Error codes that describe the result of the List operation.' },
      ),
    ),
    maxAge: Type.Optional(
      Type.String({
        description:
          'From serving time, how much longer the response should be considered valid barring further updates. REQUIRED',
      }),
    ),
    statements: Type.Optional(
      Type.Array(StatementSchema, {
        description: 'A list of all the matching statements that have been found.',
      }),
    ),
  },
  { ref: 'ListResponse', description: 'Response message for the List call.' },
)

export type ListResponse = Static<typeof ListResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
