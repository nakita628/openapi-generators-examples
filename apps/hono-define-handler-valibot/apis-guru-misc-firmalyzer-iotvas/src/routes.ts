import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ConfigIssueSchema = v.partial(
  v.object({
    config_file: v.string(),
    issues: v.nullable(v.array(v.string())),
    service_name: v.nullable(v.string()),
    suggestions: v.nullable(v.array(v.string())),
  }),
)

export type ConfigIssue = v.InferOutput<typeof ConfigIssueSchema>

export const CryptoKeySchema = v.partial(
  v.object({
    algorithm: v.nullable(v.string()),
    bits: v.nullable(v.pipe(v.number(), v.integer())),
    file_hash: v.string(),
    file_name: v.string(),
    pem_type: v.nullable(v.string()),
  }),
)

export type CryptoKey = v.InferOutput<typeof CryptoKeySchema>

export const DefaultAccountSchema = v.partial(
  v.object({
    gid: v.nullable(v.pipe(v.number(), v.integer())),
    hash_algorithm: v.nullable(v.string()),
    home_dir: v.nullable(v.string()),
    name: v.string(),
    pwd_hash: v.nullable(v.string()),
    shell: v.nullable(v.string()),
    uid: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type DefaultAccount = v.InferOutput<typeof DefaultAccountSchema>

export const DeviceFeaturesSchema = v.pipe(
  v.object({
    ftp_banner: v.optional(v.string(), ''),
    hostname: v.optional(v.string(), ''),
    http_response: v.optional(v.string(), ''),
    https_response: v.optional(v.string(), ''),
    nic_mac: v.optional(v.string(), ''),
    snmp_sysdescr: v.optional(v.string(), ''),
    snmp_sysoid: v.optional(v.string(), ''),
    telnet_banner: v.optional(v.string(), ''),
    upnp_response: v.optional(v.string(), ''),
  }),
  v.metadata({
    examples: [
      {
        ftp_banner: 'AXIS P3346 Fixed Dome Network Camera 5.20 (2017) ready.',
        hostname: '',
        http_response: '',
        https_response: '',
        nic_mac: '',
        snmp_sysdescr: '',
        snmp_sysoid: '',
        telnet_banner: '',
        upnp_response: '',
      },
    ],
  }),
)

export type DeviceFeatures = v.InferOutput<typeof DeviceFeaturesSchema>

export const VulnerabilitySchema = v.partial(v.object({ cve_id: v.string(), cvss: v.number() }))

export type Vulnerability = v.InferOutput<typeof VulnerabilitySchema>

export const FirmwareInfoSchema = v.partial(
  v.object({
    download_url: v.nullable(v.string()),
    name: v.nullable(v.string()),
    release_date: v.nullable(v.string()),
    sha2: v.nullable(v.string()),
    version: v.nullable(v.string()),
  }),
)

export type FirmwareInfo = v.InferOutput<typeof FirmwareInfoSchema>

export const DeviceInfoSchema = v.partial(
  v.object({
    cve_list: v.nullable(v.array(VulnerabilitySchema)),
    device_type: v.nullable(v.string()),
    firmware_info: v.nullable(FirmwareInfoSchema),
    firmware_version: v.nullable(v.string()),
    is_discontinued: v.nullable(v.boolean()),
    latest_firmware_info: v.nullable(FirmwareInfoSchema),
    manufacturer: v.nullable(v.string()),
    model_name: v.nullable(v.string()),
  }),
)

export type DeviceInfo = v.InferOutput<typeof DeviceInfoSchema>

export const PublicKeySchema = v.partial(
  v.object({ algorithm: v.string(), bits: v.nullable(v.pipe(v.number(), v.integer())) }),
)

export type PublicKey = v.InferOutput<typeof PublicKeySchema>

export const ExpiredCertSchema = v.partial(
  v.object({
    file_hash: v.string(),
    file_name: v.string(),
    public_key: v.nullable(PublicKeySchema),
    subject_name: v.nullable(v.string()),
    thumb_print: v.nullable(v.string()),
    valid_from: v.nullable(v.string()),
    valid_to: v.nullable(v.string()),
  }),
)

export type ExpiredCert = v.InferOutput<typeof ExpiredCertSchema>

export const RiskSummarySchema = v.partial(
  v.object({
    client_tools_risk: v.string(),
    crypto_risk: v.string(),
    kernel_risk: v.string(),
    net_services_risk: v.string(),
  }),
)

export type RiskSummary = v.InferOutput<typeof RiskSummarySchema>

export const VulnerableComponentSchema = v.partial(
  v.object({
    category: v.string(),
    cvss_max: v.number(),
    name: v.string(),
    version: v.string(),
    vulnerabilities: v.array(VulnerabilitySchema),
  }),
)

export type VulnerableComponent = v.InferOutput<typeof VulnerableComponentSchema>

export const FirmwareRiskSchema = v.partial(
  v.object({
    risk_summary: RiskSummarySchema,
    vulnerable_components: v.array(VulnerableComponentSchema),
  }),
)

export type FirmwareRisk = v.InferOutput<typeof FirmwareRiskSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.string()),
  msg: v.string(),
  type: v.string(),
})

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const WeakCertSchema = v.partial(
  v.object({
    file_hash: v.string(),
    file_name: v.string(),
    sign_algorithm: v.nullable(v.string()),
    subject_name: v.nullable(v.string()),
    thumb_print: v.nullable(v.string()),
    valid_from: v.nullable(v.string()),
    valid_to: v.nullable(v.string()),
  }),
)

export type WeakCert = v.InferOutput<typeof WeakCertSchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const postDeviceDetectHandler = defineHandler({
  json: DeviceFeaturesSchema,
  response: DeviceInfoSchema,
})

export const getFirmwareFirmwareHashAccountsHandler = defineHandler({
  param: v.object({
    firmware_hash: v.pipe(
      v.string(),
      v.description('SHA2 hash of device firmware'),
      v.metadata({
        examples: ['af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175'],
      }),
    ),
  }),
  response: v.array(DefaultAccountSchema),
})

export const getFirmwareFirmwareHashConfigIssuesHandler = defineHandler({
  param: v.object({
    firmware_hash: v.pipe(
      v.string(),
      v.description('SHA2 hash of device firmware'),
      v.metadata({
        examples: ['aa96e4d41a4b0ceb3f1ae4d94f3cb445621b9501e3a9c69e6b9eb37c5888a03c'],
      }),
    ),
  }),
  response: v.array(ConfigIssueSchema),
})

export const getFirmwareFirmwareHashExpiredCertsHandler = defineHandler({
  param: v.object({
    firmware_hash: v.pipe(
      v.string(),
      v.description('SHA2 hash of device firmware'),
      v.metadata({
        examples: ['ac7c090c34338ea6a3b335004755e24578e7e4eee739c5c33736f0822b64907e'],
      }),
    ),
  }),
  response: v.array(ExpiredCertSchema),
})

export const getFirmwareFirmwareHashPrivateKeysHandler = defineHandler({
  param: v.object({
    firmware_hash: v.pipe(
      v.string(),
      v.description('SHA2 hash of device firmware'),
      v.metadata({
        examples: ['90e3e68e1c61850f20c50e551816d47d484d7feb46890f5bc0a0e0dab3e3ba0b'],
      }),
    ),
  }),
  response: v.array(CryptoKeySchema),
})

export const getFirmwareFirmwareHashRiskHandler = defineHandler({
  param: v.object({
    firmware_hash: v.pipe(
      v.string(),
      v.description('SHA2 hash of device firmware'),
      v.metadata({
        examples: ['af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175'],
      }),
    ),
  }),
  response: FirmwareRiskSchema,
})

export const getFirmwareFirmwareHashWeakCertsHandler = defineHandler({
  param: v.object({
    firmware_hash: v.pipe(
      v.string(),
      v.description('SHA2 hash of device firmware'),
      v.metadata({
        examples: ['52841661d61e00649451cc471e9b56d169df8041926b1252bb3fd0710c27b12c'],
      }),
    ),
  }),
  response: v.array(WeakCertSchema),
})

export const getFirmwareFirmwareHashWeakKeysHandler = defineHandler({
  param: v.object({
    firmware_hash: v.pipe(
      v.string(),
      v.description('SHA2 hash of device firmware'),
      v.metadata({
        examples: ['852031776c09f8152c90496f2c3fac85b46a938d20612d7fc03eea8aab46f23e'],
      }),
    ),
  }),
  response: v.array(CryptoKeySchema),
})
