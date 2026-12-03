import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CertificateInfoSchema = v.pipe(
  v.partial(
    v.object({
      sha256Fingerprint: v.pipe(
        v.string(),
        v.description(
          'The uppercase SHA-265 fingerprint of the certificate. From the PEM certificate, it can be acquired like this: $ keytool -printcert -file $CERTFILE | grep SHA256: SHA256: 14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83: \\ 42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5 or like this: $ openssl x509 -in $CERTFILE -noout -fingerprint -sha256 SHA256 Fingerprint=14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64: \\ 16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5 In this example, the contents of this field would be `14:6D:E9:83:C5:73: 06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF: 44:E5`. If these tools are not available to you, you can convert the PEM certificate into the DER format, compute the SHA-256 hash of that string and represent the result as a hexstring (that is, uppercase hexadecimal representations of each octet, separated by colons).',
        ),
      ),
    }),
  ),
  v.description('Describes an X509 certificate.'),
)

export type CertificateInfo = v.InferOutput<typeof CertificateInfoSchema>

export const AndroidAppAssetSchema = v.pipe(
  v.partial(
    v.object({
      certificate: v.pipe(
        CertificateInfoSchema,
        v.description(
          "Because there is no global enforcement of package name uniqueness, we also require a signing certificate, which in combination with the package name uniquely identifies an app. Some apps' signing keys are rotated, so they may be signed by different keys over time. We treat these as distinct assets, since we use (package name, cert) as the unique ID. This should not normally pose any problems as both versions of the app will make the same or similar statements. Other assets making statements about the app will have to be updated when a key is rotated, however. (Note that the syntaxes for publishing and querying for statements contain syntactic sugar to easily let you specify apps that are known by multiple certificates.) REQUIRED",
        ),
      ),
      packageName: v.pipe(
        v.string(),
        v.description(
          'Android App assets are naturally identified by their Java package name. For example, the Google Maps app uses the package name `com.google.android.apps.maps`. REQUIRED',
        ),
      ),
    }),
  ),
  v.description('Describes an android app asset.'),
)

export type AndroidAppAsset = v.InferOutput<typeof AndroidAppAssetSchema>

export const WebAssetSchema = v.pipe(
  v.partial(
    v.object({
      site: v.pipe(
        v.string(),
        v.description(
          'Web assets are identified by a URL that contains only the scheme, hostname and port parts. The format is http[s]://[:] Hostnames must be fully qualified: they must end in a single period ("`.`"). Only the schemes "http" and "https" are currently allowed. Port numbers are given as a decimal number, and they must be omitted if the standard port numbers are used: 80 for http and 443 for https. We call this limited URL the "site". All URLs that share the same scheme, hostname and port are considered to be a part of the site and thus belong to the web asset. Example: the asset with the site `https://www.google.com` contains all these URLs: * `https://www.google.com/` * `https://www.google.com:443/` * `https://www.google.com/foo` * `https://www.google.com/foo?bar` * `https://www.google.com/foo#bar` * `https://user@password:www.google.com/` But it does not contain these URLs: * `http://www.google.com/` (wrong scheme) * `https://google.com/` (hostname does not match) * `https://www.google.com:444/` (port does not match) REQUIRED',
        ),
      ),
    }),
  ),
  v.description('Describes a web asset.'),
)

export type WebAsset = v.InferOutput<typeof WebAssetSchema>

export const AssetSchema = v.pipe(
  v.partial(
    v.object({
      androidApp: v.pipe(
        AndroidAppAssetSchema,
        v.description('Set if this is an Android App asset.'),
      ),
      web: v.pipe(WebAssetSchema, v.description('Set if this is a web asset.')),
    }),
  ),
  v.description(
    'Uniquely identifies an asset. A digital asset is an identifiable and addressable online entity that typically provides some service or content. Examples of assets are websites, Android apps, Twitter feeds, and Plus Pages.',
  ),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const StatementTemplateSchema = v.pipe(
  v.partial(
    v.object({
      relation: v.pipe(
        v.string(),
        v.description(
          'The relationship being asserted between the source and target. If omitted, you must specify a BulkCheckRequest.default_relation value to use here.',
        ),
      ),
      source: v.pipe(
        AssetSchema,
        v.description(
          'The source asset that is asserting the statement. If omitted, you must specify a BulkCheckRequest.default_source value to use here.',
        ),
      ),
      target: v.pipe(
        AssetSchema,
        v.description(
          'The target that the source is declaring the relationship with. If omitted, you must specify a BulkCheckRequest.default_target to use here.',
        ),
      ),
    }),
  ),
  v.description(
    'A single statement to check in a bulk call using BulkCheck. See CheckRequest for details about each field.',
  ),
)

export type StatementTemplate = v.InferOutput<typeof StatementTemplateSchema>

export const BulkCheckRequestSchema = v.pipe(
  v.partial(
    v.object({
      allowGoogleInternalDataSources: v.pipe(
        v.boolean(),
        v.description(
          'Same configuration as in Check request, all statements checks will use same configurations.',
        ),
      ),
      defaultRelation: v.pipe(
        v.string(),
        v.description(
          'If specified, will be used in any given template statement that doesn’t specify a relation.',
        ),
      ),
      defaultSource: v.pipe(
        AssetSchema,
        v.description(
          'If specified, will be used in any given template statement that doesn’t specify a source.',
        ),
      ),
      defaultTarget: v.pipe(
        AssetSchema,
        v.description(
          'If specified, will be used in any given template statement that doesn’t specify a target.',
        ),
      ),
      skipCacheLookup: v.pipe(
        v.boolean(),
        v.description(
          'Same configuration as in Check request, all statements checks will use same configurations.',
        ),
      ),
      statements: v.pipe(
        v.array(StatementTemplateSchema),
        v.description(
          'List of statements to check. For each statement, you can omit a field if the corresponding default_* field below was supplied. Minimum 1 statement; maximum 1,000 statements. Any additional statements will be ignored.',
        ),
      ),
    }),
  ),
  v.description(
    'Message used to check for the existence of multiple digital asset links within a single RPC.',
  ),
)

export type BulkCheckRequest = v.InferOutput<typeof BulkCheckRequestSchema>

export const CheckResponseSchema = v.pipe(
  v.partial(
    v.object({
      debugString: v.pipe(
        v.string(),
        v.description(
          'Human-readable message containing information intended to help end users understand, reproduce and debug the result. The message will be in English and we are currently not planning to offer any translations. Please note that no guarantees are made about the contents or format of this string. Any aspect of it may be subject to change without notice. You should not attempt to programmatically parse this data. For programmatic access, use the error_code field below.',
        ),
      ),
      errorCode: v.pipe(
        v.array(
          v.picklist([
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
          ]),
        ),
        v.description('Error codes that describe the result of the Check operation.'),
      ),
      linked: v.pipe(
        v.boolean(),
        v.description(
          'Set to true if the assets specified in the request are linked by the relation specified in the request.',
        ),
      ),
      maxAge: v.pipe(
        v.string(),
        v.description(
          'From serving time, how much longer the response should be considered valid barring further updates. REQUIRED',
        ),
      ),
    }),
  ),
  v.description('Response message for the CheckAssetLinks call.'),
)

export type CheckResponse = v.InferOutput<typeof CheckResponseSchema>

export const BulkCheckResponseSchema = v.pipe(
  v.partial(
    v.object({
      bulkErrorCode: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Error code for the entire request. Present only if the entire request failed. Individual check errors will not trigger the presence of this field.',
        ),
      ),
      checkResults: v.pipe(
        v.array(CheckResponseSchema),
        v.description(
          'List of results for each check request. Results are returned in the same order in which they were sent in the request.',
        ),
      ),
    }),
  ),
  v.description(
    'Response for BulkCheck call. Results are sent in a list in the same order in which they were sent. Individual check errors are described in the appropriate check_results entry. If the entire call fails, the response will include a bulk_error_code field describing the error.',
  ),
)

export type BulkCheckResponse = v.InferOutput<typeof BulkCheckResponseSchema>

export const StatementSchema = v.pipe(
  v.partial(
    v.object({
      relation: v.pipe(
        v.string(),
        v.description(
          "The relation identifies the use of the statement as intended by the source asset's owner (that is, the person or entity who issued the statement). Every complete statement has a relation. We identify relations with strings of the format `/`, where `` must be one of a set of pre-defined purpose categories, and `` is a free-form lowercase alphanumeric string that describes the specific use case of the statement. Refer to [our API documentation](/digital-asset-links/v1/relation-strings) for the current list of supported relations. Example: `delegate_permission/common.handle_all_urls` REQUIRED",
        ),
      ),
      source: v.pipe(AssetSchema, v.description('Every statement has a source asset. REQUIRED')),
      target: v.pipe(AssetSchema, v.description('Every statement has a target asset. REQUIRED')),
    }),
  ),
  v.description(
    'Describes a reliable statement that has been made about the relationship between a source asset and a target asset. Statements are always made by the source asset, either directly or by delegating to a statement list that is stored elsewhere. For more detailed definitions of statements and assets, please refer to our [API documentation landing page](/digital-asset-links/v1/getting-started).',
  ),
)

export type Statement = v.InferOutput<typeof StatementSchema>

export const ListResponseSchema = v.pipe(
  v.partial(
    v.object({
      debugString: v.pipe(
        v.string(),
        v.description(
          'Human-readable message containing information intended to help end users understand, reproduce and debug the result. The message will be in English and we are currently not planning to offer any translations. Please note that no guarantees are made about the contents or format of this string. Any aspect of it may be subject to change without notice. You should not attempt to programmatically parse this data. For programmatic access, use the error_code field below.',
        ),
      ),
      errorCode: v.pipe(
        v.array(
          v.picklist([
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
          ]),
        ),
        v.description('Error codes that describe the result of the List operation.'),
      ),
      maxAge: v.pipe(
        v.string(),
        v.description(
          'From serving time, how much longer the response should be considered valid barring further updates. REQUIRED',
        ),
      ),
      statements: v.pipe(
        v.array(StatementSchema),
        v.description('A list of all the matching statements that have been found.'),
      ),
    }),
  ),
  v.description('Response message for the List call.'),
)

export type ListResponse = v.InferOutput<typeof ListResponseSchema>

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

export const postV1AssetlinksBulkCheckHandler = defineHandler({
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
  json: BulkCheckRequestSchema,
  response: BulkCheckResponseSchema,
})

export const getV1AssetlinksCheckHandler = defineHandler({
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
      relation: v.string(),
      'source.androidApp.certificate.sha256Fingerprint': v.string(),
      'source.androidApp.packageName': v.string(),
      'source.web.site': v.string(),
      'target.androidApp.certificate.sha256Fingerprint': v.string(),
      'target.androidApp.packageName': v.string(),
      'target.web.site': v.string(),
    }),
  ),
  response: CheckResponseSchema,
})

export const getV1StatementsListHandler = defineHandler({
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
      relation: v.string(),
      'source.androidApp.certificate.sha256Fingerprint': v.string(),
      'source.androidApp.packageName': v.string(),
      'source.web.site': v.string(),
    }),
  ),
  response: ListResponseSchema,
})
