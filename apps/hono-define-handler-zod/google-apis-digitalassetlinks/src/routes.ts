import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CertificateInfoSchema = z
  .object({
    sha256Fingerprint: z
      .string()
      .meta({
        description:
          'The uppercase SHA-265 fingerprint of the certificate. From the PEM certificate, it can be acquired like this: $ keytool -printcert -file $CERTFILE | grep SHA256: SHA256: 14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83: \\ 42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5 or like this: $ openssl x509 -in $CERTFILE -noout -fingerprint -sha256 SHA256 Fingerprint=14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64: \\ 16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5 In this example, the contents of this field would be `14:6D:E9:83:C5:73: 06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF: 44:E5`. If these tools are not available to you, you can convert the PEM certificate into the DER format, compute the SHA-256 hash of that string and represent the result as a hexstring (that is, uppercase hexadecimal representations of each octet, separated by colons).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes an X509 certificate.' })

export type CertificateInfo = z.infer<typeof CertificateInfoSchema>

export const AndroidAppAssetSchema = z
  .object({
    certificate: CertificateInfoSchema.meta({
      description:
        "Because there is no global enforcement of package name uniqueness, we also require a signing certificate, which in combination with the package name uniquely identifies an app. Some apps' signing keys are rotated, so they may be signed by different keys over time. We treat these as distinct assets, since we use (package name, cert) as the unique ID. This should not normally pose any problems as both versions of the app will make the same or similar statements. Other assets making statements about the app will have to be updated when a key is rotated, however. (Note that the syntaxes for publishing and querying for statements contain syntactic sugar to easily let you specify apps that are known by multiple certificates.) REQUIRED",
    }).exactOptional(),
    packageName: z
      .string()
      .meta({
        description:
          'Android App assets are naturally identified by their Java package name. For example, the Google Maps app uses the package name `com.google.android.apps.maps`. REQUIRED',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes an android app asset.' })

export type AndroidAppAsset = z.infer<typeof AndroidAppAssetSchema>

export const WebAssetSchema = z
  .object({
    site: z
      .string()
      .meta({
        description:
          'Web assets are identified by a URL that contains only the scheme, hostname and port parts. The format is http[s]://[:] Hostnames must be fully qualified: they must end in a single period ("`.`"). Only the schemes "http" and "https" are currently allowed. Port numbers are given as a decimal number, and they must be omitted if the standard port numbers are used: 80 for http and 443 for https. We call this limited URL the "site". All URLs that share the same scheme, hostname and port are considered to be a part of the site and thus belong to the web asset. Example: the asset with the site `https://www.google.com` contains all these URLs: * `https://www.google.com/` * `https://www.google.com:443/` * `https://www.google.com/foo` * `https://www.google.com/foo?bar` * `https://www.google.com/foo#bar` * `https://user@password:www.google.com/` But it does not contain these URLs: * `http://www.google.com/` (wrong scheme) * `https://google.com/` (hostname does not match) * `https://www.google.com:444/` (port does not match) REQUIRED',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a web asset.' })

export type WebAsset = z.infer<typeof WebAssetSchema>

export const AssetSchema = z
  .object({
    androidApp: AndroidAppAssetSchema.meta({
      description: 'Set if this is an Android App asset.',
    }).exactOptional(),
    web: WebAssetSchema.meta({ description: 'Set if this is a web asset.' }).exactOptional(),
  })
  .meta({
    description:
      'Uniquely identifies an asset. A digital asset is an identifiable and addressable online entity that typically provides some service or content. Examples of assets are websites, Android apps, Twitter feeds, and Plus Pages.',
  })

export type Asset = z.infer<typeof AssetSchema>

export const StatementTemplateSchema = z
  .object({
    relation: z
      .string()
      .meta({
        description:
          'The relationship being asserted between the source and target. If omitted, you must specify a BulkCheckRequest.default_relation value to use here.',
      })
      .exactOptional(),
    source: AssetSchema.meta({
      description:
        'The source asset that is asserting the statement. If omitted, you must specify a BulkCheckRequest.default_source value to use here.',
    }).exactOptional(),
    target: AssetSchema.meta({
      description:
        'The target that the source is declaring the relationship with. If omitted, you must specify a BulkCheckRequest.default_target to use here.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A single statement to check in a bulk call using BulkCheck. See CheckRequest for details about each field.',
  })

export type StatementTemplate = z.infer<typeof StatementTemplateSchema>

export const BulkCheckRequestSchema = z
  .object({
    allowGoogleInternalDataSources: z
      .boolean()
      .meta({
        description:
          'Same configuration as in Check request, all statements checks will use same configurations.',
      })
      .exactOptional(),
    defaultRelation: z
      .string()
      .meta({
        description:
          'If specified, will be used in any given template statement that doesn’t specify a relation.',
      })
      .exactOptional(),
    defaultSource: AssetSchema.meta({
      description:
        'If specified, will be used in any given template statement that doesn’t specify a source.',
    }).exactOptional(),
    defaultTarget: AssetSchema.meta({
      description:
        'If specified, will be used in any given template statement that doesn’t specify a target.',
    }).exactOptional(),
    skipCacheLookup: z
      .boolean()
      .meta({
        description:
          'Same configuration as in Check request, all statements checks will use same configurations.',
      })
      .exactOptional(),
    statements: z
      .array(StatementTemplateSchema)
      .meta({
        description:
          'List of statements to check. For each statement, you can omit a field if the corresponding default_* field below was supplied. Minimum 1 statement; maximum 1,000 statements. Any additional statements will be ignored.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Message used to check for the existence of multiple digital asset links within a single RPC.',
  })

export type BulkCheckRequest = z.infer<typeof BulkCheckRequestSchema>

export const CheckResponseSchema = z
  .object({
    debugString: z
      .string()
      .meta({
        description:
          'Human-readable message containing information intended to help end users understand, reproduce and debug the result. The message will be in English and we are currently not planning to offer any translations. Please note that no guarantees are made about the contents or format of this string. Any aspect of it may be subject to change without notice. You should not attempt to programmatically parse this data. For programmatic access, use the error_code field below.',
      })
      .exactOptional(),
    errorCode: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'Error codes that describe the result of the Check operation.' })
      .exactOptional(),
    linked: z
      .boolean()
      .meta({
        description:
          'Set to true if the assets specified in the request are linked by the relation specified in the request.',
      })
      .exactOptional(),
    maxAge: z
      .string()
      .meta({
        description:
          'From serving time, how much longer the response should be considered valid barring further updates. REQUIRED',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the CheckAssetLinks call.' })

export type CheckResponse = z.infer<typeof CheckResponseSchema>

export const BulkCheckResponseSchema = z
  .object({
    bulkErrorCode: z
      .enum([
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
      ])
      .meta({
        description:
          'Error code for the entire request. Present only if the entire request failed. Individual check errors will not trigger the presence of this field.',
      })
      .exactOptional(),
    checkResults: z
      .array(CheckResponseSchema)
      .meta({
        description:
          'List of results for each check request. Results are returned in the same order in which they were sent in the request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response for BulkCheck call. Results are sent in a list in the same order in which they were sent. Individual check errors are described in the appropriate check_results entry. If the entire call fails, the response will include a bulk_error_code field describing the error.',
  })

export type BulkCheckResponse = z.infer<typeof BulkCheckResponseSchema>

export const StatementSchema = z
  .object({
    relation: z
      .string()
      .meta({
        description:
          "The relation identifies the use of the statement as intended by the source asset's owner (that is, the person or entity who issued the statement). Every complete statement has a relation. We identify relations with strings of the format `/`, where `` must be one of a set of pre-defined purpose categories, and `` is a free-form lowercase alphanumeric string that describes the specific use case of the statement. Refer to [our API documentation](/digital-asset-links/v1/relation-strings) for the current list of supported relations. Example: `delegate_permission/common.handle_all_urls` REQUIRED",
      })
      .exactOptional(),
    source: AssetSchema.meta({
      description: 'Every statement has a source asset. REQUIRED',
    }).exactOptional(),
    target: AssetSchema.meta({
      description: 'Every statement has a target asset. REQUIRED',
    }).exactOptional(),
  })
  .meta({
    description:
      'Describes a reliable statement that has been made about the relationship between a source asset and a target asset. Statements are always made by the source asset, either directly or by delegating to a statement list that is stored elsewhere. For more detailed definitions of statements and assets, please refer to our [API documentation landing page](/digital-asset-links/v1/getting-started).',
  })

export type Statement = z.infer<typeof StatementSchema>

export const ListResponseSchema = z
  .object({
    debugString: z
      .string()
      .meta({
        description:
          'Human-readable message containing information intended to help end users understand, reproduce and debug the result. The message will be in English and we are currently not planning to offer any translations. Please note that no guarantees are made about the contents or format of this string. Any aspect of it may be subject to change without notice. You should not attempt to programmatically parse this data. For programmatic access, use the error_code field below.',
      })
      .exactOptional(),
    errorCode: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'Error codes that describe the result of the List operation.' })
      .exactOptional(),
    maxAge: z
      .string()
      .meta({
        description:
          'From serving time, how much longer the response should be considered valid barring further updates. REQUIRED',
      })
      .exactOptional(),
    statements: z
      .array(StatementSchema)
      .meta({ description: 'A list of all the matching statements that have been found.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the List call.' })

export type ListResponse = z.infer<typeof ListResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const postV1AssetlinksBulkCheckHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BulkCheckRequestSchema,
  response: BulkCheckResponseSchema,
})

export const getV1AssetlinksCheckHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    relation: z.string().exactOptional(),
    'source.androidApp.certificate.sha256Fingerprint': z.string().exactOptional(),
    'source.androidApp.packageName': z.string().exactOptional(),
    'source.web.site': z.string().exactOptional(),
    'target.androidApp.certificate.sha256Fingerprint': z.string().exactOptional(),
    'target.androidApp.packageName': z.string().exactOptional(),
    'target.web.site': z.string().exactOptional(),
  }),
  response: CheckResponseSchema,
})

export const getV1StatementsListHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    relation: z.string().exactOptional(),
    'source.androidApp.certificate.sha256Fingerprint': z.string().exactOptional(),
    'source.androidApp.packageName': z.string().exactOptional(),
    'source.web.site': z.string().exactOptional(),
  }),
  response: ListResponseSchema,
})
