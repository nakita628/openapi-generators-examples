import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConfigIssueSchema = type({
  'config_file?': 'string',
  'issues?': 'string[] | null',
  'service_name?': 'string | null',
  'suggestions?': 'string[] | null',
})

export type ConfigIssue = typeof ConfigIssueSchema.infer

export const CryptoKeySchema = type({
  'algorithm?': 'string | null',
  'bits?': 'number.integer | null',
  'file_hash?': 'string',
  'file_name?': 'string',
  'pem_type?': 'string | null',
})

export type CryptoKey = typeof CryptoKeySchema.infer

export const DefaultAccountSchema = type({
  'gid?': 'number.integer | null',
  'hash_algorithm?': 'string | null',
  'home_dir?': 'string | null',
  'name?': 'string',
  'pwd_hash?': 'string | null',
  'shell?': 'string | null',
  'uid?': 'number.integer | null',
})

export type DefaultAccount = typeof DefaultAccountSchema.infer

export const DeviceFeaturesSchema = type({
  'ftp_banner?': 'string',
  'hostname?': 'string',
  'http_response?': 'string',
  'https_response?': 'string',
  'nic_mac?': 'string',
  'snmp_sysdescr?': 'string',
  'snmp_sysoid?': 'string',
  'telnet_banner?': 'string',
  'upnp_response?': 'string',
})

export type DeviceFeatures = typeof DeviceFeaturesSchema.infer

export const VulnerabilitySchema = type({ 'cve_id?': 'string', 'cvss?': 'number' })

export type Vulnerability = typeof VulnerabilitySchema.infer

export const FirmwareInfoSchema = type({
  'download_url?': 'string | null',
  'name?': 'string | null',
  'release_date?': 'string | null',
  'sha2?': 'string | null',
  'version?': 'string | null',
})

export type FirmwareInfo = typeof FirmwareInfoSchema.infer

export const DeviceInfoSchema = type({
  'cve_list?': type(type(VulnerabilitySchema).array()).or('null'),
  'device_type?': 'string | null',
  'firmware_info?': type(FirmwareInfoSchema).or('null'),
  'firmware_version?': 'string | null',
  'is_discontinued?': 'boolean | null',
  'latest_firmware_info?': type(FirmwareInfoSchema).or('null'),
  'manufacturer?': 'string | null',
  'model_name?': 'string | null',
})

export type DeviceInfo = typeof DeviceInfoSchema.infer

export const PublicKeySchema = type({ 'algorithm?': 'string', 'bits?': 'number.integer | null' })

export type PublicKey = typeof PublicKeySchema.infer

export const ExpiredCertSchema = type({
  'file_hash?': 'string',
  'file_name?': 'string',
  'public_key?': type(PublicKeySchema).or('null'),
  'subject_name?': 'string | null',
  'thumb_print?': 'string | null',
  'valid_from?': 'string | null',
  'valid_to?': 'string | null',
})

export type ExpiredCert = typeof ExpiredCertSchema.infer

export const RiskSummarySchema = type({
  'client_tools_risk?': 'string',
  'crypto_risk?': 'string',
  'kernel_risk?': 'string',
  'net_services_risk?': 'string',
})

export type RiskSummary = typeof RiskSummarySchema.infer

export const VulnerableComponentSchema = type({
  'category?': 'string',
  'cvss_max?': 'number',
  'name?': 'string',
  'version?': 'string',
  'vulnerabilities?': type(VulnerabilitySchema).array(),
})

export type VulnerableComponent = typeof VulnerableComponentSchema.infer

export const FirmwareRiskSchema = type({
  'risk_summary?': RiskSummarySchema,
  'vulnerable_components?': type(VulnerableComponentSchema).array(),
})

export type FirmwareRisk = typeof FirmwareRiskSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const WeakCertSchema = type({
  'file_hash?': 'string',
  'file_name?': 'string',
  'sign_algorithm?': 'string | null',
  'subject_name?': 'string | null',
  'thumb_print?': 'string | null',
  'valid_from?': 'string | null',
  'valid_to?': 'string | null',
})

export type WeakCert = typeof WeakCertSchema.infer

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const postDeviceDetectHandler = defineHandler({
  json: { '~standard': DeviceFeaturesSchema['~standard'] },
  response: { '~standard': DeviceInfoSchema['~standard'] },
})

export const getFirmwareFirmwareHashAccountsHandler = defineHandler({
  param: {
    '~standard': type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') })[
      '~standard'
    ],
  },
  response: { '~standard': type(DefaultAccountSchema).array()['~standard'] },
})

export const getFirmwareFirmwareHashConfigIssuesHandler = defineHandler({
  param: {
    '~standard': type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') })[
      '~standard'
    ],
  },
  response: { '~standard': type(ConfigIssueSchema).array()['~standard'] },
})

export const getFirmwareFirmwareHashExpiredCertsHandler = defineHandler({
  param: {
    '~standard': type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') })[
      '~standard'
    ],
  },
  response: { '~standard': type(ExpiredCertSchema).array()['~standard'] },
})

export const getFirmwareFirmwareHashPrivateKeysHandler = defineHandler({
  param: {
    '~standard': type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') })[
      '~standard'
    ],
  },
  response: { '~standard': type(CryptoKeySchema).array()['~standard'] },
})

export const getFirmwareFirmwareHashRiskHandler = defineHandler({
  param: {
    '~standard': type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') })[
      '~standard'
    ],
  },
  response: { '~standard': FirmwareRiskSchema['~standard'] },
})

export const getFirmwareFirmwareHashWeakCertsHandler = defineHandler({
  param: {
    '~standard': type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') })[
      '~standard'
    ],
  },
  response: { '~standard': type(WeakCertSchema).array()['~standard'] },
})

export const getFirmwareFirmwareHashWeakKeysHandler = defineHandler({
  param: {
    '~standard': type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') })[
      '~standard'
    ],
  },
  response: { '~standard': type(CryptoKeySchema).array()['~standard'] },
})
