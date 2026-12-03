import { t } from 'elysia'

export const CertificateInfoSchema = t.Object(
  {
    sha256Fingerprint: t.Optional(
      t.String({
        description:
          'The uppercase SHA-265 fingerprint of the certificate. From the PEM certificate, it can be acquired like this: $ keytool -printcert -file $CERTFILE | grep SHA256: SHA256: 14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83: \\ 42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5 or like this: $ openssl x509 -in $CERTFILE -noout -fingerprint -sha256 SHA256 Fingerprint=14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64: \\ 16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5 In this example, the contents of this field would be `14:6D:E9:83:C5:73: 06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF: 44:E5`. If these tools are not available to you, you can convert the PEM certificate into the DER format, compute the SHA-256 hash of that string and represent the result as a hexstring (that is, uppercase hexadecimal representations of each octet, separated by colons).',
      }),
    ),
  },
  { description: 'Describes an X509 certificate.' },
)

export const AndroidAppAssetSchema = t.Object(
  {
    certificate: t.Optional(CertificateInfoSchema),
    packageName: t.Optional(
      t.String({
        description:
          'Android App assets are naturally identified by their Java package name. For example, the Google Maps app uses the package name `com.google.android.apps.maps`. REQUIRED',
      }),
    ),
  },
  { description: 'Describes an android app asset.' },
)

export const WebAssetSchema = t.Object(
  {
    site: t.Optional(
      t.String({
        description:
          'Web assets are identified by a URL that contains only the scheme, hostname and port parts. The format is http[s]://[:] Hostnames must be fully qualified: they must end in a single period ("`.`"). Only the schemes "http" and "https" are currently allowed. Port numbers are given as a decimal number, and they must be omitted if the standard port numbers are used: 80 for http and 443 for https. We call this limited URL the "site". All URLs that share the same scheme, hostname and port are considered to be a part of the site and thus belong to the web asset. Example: the asset with the site `https://www.google.com` contains all these URLs: * `https://www.google.com/` * `https://www.google.com:443/` * `https://www.google.com/foo` * `https://www.google.com/foo?bar` * `https://www.google.com/foo#bar` * `https://user@password:www.google.com/` But it does not contain these URLs: * `http://www.google.com/` (wrong scheme) * `https://google.com/` (hostname does not match) * `https://www.google.com:444/` (port does not match) REQUIRED',
      }),
    ),
  },
  { description: 'Describes a web asset.' },
)

export const AssetSchema = t.Object(
  { androidApp: t.Optional(AndroidAppAssetSchema), web: t.Optional(WebAssetSchema) },
  {
    description:
      'Uniquely identifies an asset. A digital asset is an identifiable and addressable online entity that typically provides some service or content. Examples of assets are websites, Android apps, Twitter feeds, and Plus Pages.',
  },
)

export const StatementTemplateSchema = t.Object(
  {
    relation: t.Optional(
      t.String({
        description:
          'The relationship being asserted between the source and target. If omitted, you must specify a BulkCheckRequest.default_relation value to use here.',
      }),
    ),
    source: t.Optional(AssetSchema),
    target: t.Optional(AssetSchema),
  },
  {
    description:
      'A single statement to check in a bulk call using BulkCheck. See CheckRequest for details about each field.',
  },
)

export const BulkCheckRequestSchema = t.Object(
  {
    allowGoogleInternalDataSources: t.Optional(
      t.Boolean({
        description:
          'Same configuration as in Check request, all statements checks will use same configurations.',
      }),
    ),
    defaultRelation: t.Optional(
      t.String({
        description:
          'If specified, will be used in any given template statement that doesn’t specify a relation.',
      }),
    ),
    defaultSource: t.Optional(AssetSchema),
    defaultTarget: t.Optional(AssetSchema),
    skipCacheLookup: t.Optional(
      t.Boolean({
        description:
          'Same configuration as in Check request, all statements checks will use same configurations.',
      }),
    ),
    statements: t.Optional(
      t.Array(StatementTemplateSchema, {
        description:
          'List of statements to check. For each statement, you can omit a field if the corresponding default_* field below was supplied. Minimum 1 statement; maximum 1,000 statements. Any additional statements will be ignored.',
      }),
    ),
  },
  {
    description:
      'Message used to check for the existence of multiple digital asset links within a single RPC.',
  },
)

export const CheckResponseSchema = t.Object(
  {
    debugString: t.Optional(
      t.String({
        description:
          'Human-readable message containing information intended to help end users understand, reproduce and debug the result. The message will be in English and we are currently not planning to offer any translations. Please note that no guarantees are made about the contents or format of this string. Any aspect of it may be subject to change without notice. You should not attempt to programmatically parse this data. For programmatic access, use the error_code field below.',
      }),
    ),
    errorCode: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ERROR_CODE_UNSPECIFIED',
            'ERROR_CODE_INVALID_QUERY',
            'ERROR_CODE_FETCH_ERROR',
            'ERROR_CODE_FAILED_SSL_VALIDATION',
            'ERROR_CODE_REDIRECT',
            'ERROR_CODE_TOO_LARGE',
            'ERROR_CODE_MALFORMED_HTTP_RESPONSE',
            'ERROR_CODE_WRONG_CONTENT_TYPE',
            'ERROR_CODE_MALFORMED_CONTENT',
            'ERROR_CODE_SECURE_ASSET_INCLUDES_INSECURE',
            'ERROR_CODE_FETCH_BUDGET_EXHAUSTED',
          ],
          { default: undefined },
        ),
        { description: 'Error codes that describe the result of the Check operation.' },
      ),
    ),
    linked: t.Optional(
      t.Boolean({
        description:
          'Set to true if the assets specified in the request are linked by the relation specified in the request.',
      }),
    ),
    maxAge: t.Optional(
      t.String({
        description:
          'From serving time, how much longer the response should be considered valid barring further updates. REQUIRED',
      }),
    ),
  },
  { description: 'Response message for the CheckAssetLinks call.' },
)

export const BulkCheckResponseSchema = t.Object(
  {
    bulkErrorCode: t.Optional(
      t.UnionEnum(
        [
          'ERROR_CODE_UNSPECIFIED',
          'ERROR_CODE_INVALID_QUERY',
          'ERROR_CODE_FETCH_ERROR',
          'ERROR_CODE_FAILED_SSL_VALIDATION',
          'ERROR_CODE_REDIRECT',
          'ERROR_CODE_TOO_LARGE',
          'ERROR_CODE_MALFORMED_HTTP_RESPONSE',
          'ERROR_CODE_WRONG_CONTENT_TYPE',
          'ERROR_CODE_MALFORMED_CONTENT',
          'ERROR_CODE_SECURE_ASSET_INCLUDES_INSECURE',
          'ERROR_CODE_FETCH_BUDGET_EXHAUSTED',
        ],
        {
          description:
            'Error code for the entire request. Present only if the entire request failed. Individual check errors will not trigger the presence of this field.',
          default: undefined,
        },
      ),
    ),
    checkResults: t.Optional(
      t.Array(CheckResponseSchema, {
        description:
          'List of results for each check request. Results are returned in the same order in which they were sent in the request.',
      }),
    ),
  },
  {
    description:
      'Response for BulkCheck call. Results are sent in a list in the same order in which they were sent. Individual check errors are described in the appropriate check_results entry. If the entire call fails, the response will include a bulk_error_code field describing the error.',
  },
)

export const StatementSchema = t.Object(
  {
    relation: t.Optional(
      t.String({
        description:
          "The relation identifies the use of the statement as intended by the source asset's owner (that is, the person or entity who issued the statement). Every complete statement has a relation. We identify relations with strings of the format `/`, where `` must be one of a set of pre-defined purpose categories, and `` is a free-form lowercase alphanumeric string that describes the specific use case of the statement. Refer to [our API documentation](/digital-asset-links/v1/relation-strings) for the current list of supported relations. Example: `delegate_permission/common.handle_all_urls` REQUIRED",
      }),
    ),
    source: t.Optional(AssetSchema),
    target: t.Optional(AssetSchema),
  },
  {
    description:
      'Describes a reliable statement that has been made about the relationship between a source asset and a target asset. Statements are always made by the source asset, either directly or by delegating to a statement list that is stored elsewhere. For more detailed definitions of statements and assets, please refer to our [API documentation landing page](/digital-asset-links/v1/getting-started).',
  },
)

export const ListResponseSchema = t.Object(
  {
    debugString: t.Optional(
      t.String({
        description:
          'Human-readable message containing information intended to help end users understand, reproduce and debug the result. The message will be in English and we are currently not planning to offer any translations. Please note that no guarantees are made about the contents or format of this string. Any aspect of it may be subject to change without notice. You should not attempt to programmatically parse this data. For programmatic access, use the error_code field below.',
      }),
    ),
    errorCode: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ERROR_CODE_UNSPECIFIED',
            'ERROR_CODE_INVALID_QUERY',
            'ERROR_CODE_FETCH_ERROR',
            'ERROR_CODE_FAILED_SSL_VALIDATION',
            'ERROR_CODE_REDIRECT',
            'ERROR_CODE_TOO_LARGE',
            'ERROR_CODE_MALFORMED_HTTP_RESPONSE',
            'ERROR_CODE_WRONG_CONTENT_TYPE',
            'ERROR_CODE_MALFORMED_CONTENT',
            'ERROR_CODE_SECURE_ASSET_INCLUDES_INSECURE',
            'ERROR_CODE_FETCH_BUDGET_EXHAUSTED',
          ],
          { default: undefined },
        ),
        { description: 'Error codes that describe the result of the List operation.' },
      ),
    ),
    maxAge: t.Optional(
      t.String({
        description:
          'From serving time, how much longer the response should be considered valid barring further updates. REQUIRED',
      }),
    ),
    statements: t.Optional(
      t.Array(StatementSchema, {
        description: 'A list of all the matching statements that have been found.',
      }),
    ),
  },
  { description: 'Response message for the List call.' },
)
