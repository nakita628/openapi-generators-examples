import { Effect, Schema } from 'effect'

export const ConfigIssueSchema = Schema.Struct({
  config_file: Schema.optionalKey(Schema.String),
  issues: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  service_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  suggestions: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
}).annotate({ identifier: 'ConfigIssue' })

export type ConfigIssue = Schema.Schema.Type<typeof ConfigIssueSchema>

export const CryptoKeySchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.NullOr(Schema.String)),
  bits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  file_hash: Schema.optionalKey(Schema.String),
  file_name: Schema.optionalKey(Schema.String),
  pem_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'CryptoKey' })

export type CryptoKey = Schema.Schema.Type<typeof CryptoKeySchema>

export const DefaultAccountSchema = Schema.Struct({
  gid: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  hash_algorithm: Schema.optionalKey(Schema.NullOr(Schema.String)),
  home_dir: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  pwd_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  shell: Schema.optionalKey(Schema.NullOr(Schema.String)),
  uid: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'DefaultAccount' })

export type DefaultAccount = Schema.Schema.Type<typeof DefaultAccountSchema>

export const DeviceFeaturesSchema = Schema.Struct({
  ftp_banner: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  hostname: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  http_response: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  https_response: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  nic_mac: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  snmp_sysdescr: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  snmp_sysoid: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  telnet_banner: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  upnp_response: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'DeviceFeatures' })

export type DeviceFeatures = Schema.Schema.Type<typeof DeviceFeaturesSchema>

export const VulnerabilitySchema = Schema.Struct({
  cve_id: Schema.optionalKey(Schema.String),
  cvss: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'Vulnerability' })

export type Vulnerability = Schema.Schema.Type<typeof VulnerabilitySchema>

export const FirmwareInfoSchema = Schema.Struct({
  download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  release_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sha2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  version: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'FirmwareInfo' })

export type FirmwareInfo = Schema.Schema.Type<typeof FirmwareInfoSchema>

export const DeviceInfoSchema = Schema.Struct({
  cve_list: Schema.optionalKey(Schema.NullOr(Schema.Array(VulnerabilitySchema))),
  device_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  firmware_info: Schema.optionalKey(Schema.NullOr(FirmwareInfoSchema)),
  firmware_version: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_discontinued: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  latest_firmware_info: Schema.optionalKey(Schema.NullOr(FirmwareInfoSchema)),
  manufacturer: Schema.optionalKey(Schema.NullOr(Schema.String)),
  model_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'DeviceInfo' })

export type DeviceInfo = Schema.Schema.Type<typeof DeviceInfoSchema>

export const PublicKeySchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.String),
  bits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'PublicKey' })

export type PublicKey = Schema.Schema.Type<typeof PublicKeySchema>

export const ExpiredCertSchema = Schema.Struct({
  file_hash: Schema.optionalKey(Schema.String),
  file_name: Schema.optionalKey(Schema.String),
  public_key: Schema.optionalKey(Schema.NullOr(PublicKeySchema)),
  subject_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  thumb_print: Schema.optionalKey(Schema.NullOr(Schema.String)),
  valid_from: Schema.optionalKey(Schema.NullOr(Schema.String)),
  valid_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ExpiredCert' })

export type ExpiredCert = Schema.Schema.Type<typeof ExpiredCertSchema>

export const RiskSummarySchema = Schema.Struct({
  client_tools_risk: Schema.optionalKey(Schema.String),
  crypto_risk: Schema.optionalKey(Schema.String),
  kernel_risk: Schema.optionalKey(Schema.String),
  net_services_risk: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RiskSummary' })

export type RiskSummary = Schema.Schema.Type<typeof RiskSummarySchema>

export const VulnerableComponentSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  cvss_max: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
  vulnerabilities: Schema.optionalKey(Schema.Array(VulnerabilitySchema)),
}).annotate({ identifier: 'VulnerableComponent' })

export type VulnerableComponent = Schema.Schema.Type<typeof VulnerableComponentSchema>

export const FirmwareRiskSchema = Schema.Struct({
  risk_summary: Schema.optionalKey(RiskSummarySchema),
  vulnerable_components: Schema.optionalKey(Schema.Array(VulnerableComponentSchema)),
}).annotate({ identifier: 'FirmwareRisk' })

export type FirmwareRisk = Schema.Schema.Type<typeof FirmwareRiskSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
}).annotate({ identifier: 'HTTPValidationError' })

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const WeakCertSchema = Schema.Struct({
  file_hash: Schema.optionalKey(Schema.String),
  file_name: Schema.optionalKey(Schema.String),
  sign_algorithm: Schema.optionalKey(Schema.NullOr(Schema.String)),
  subject_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  thumb_print: Schema.optionalKey(Schema.NullOr(Schema.String)),
  valid_from: Schema.optionalKey(Schema.NullOr(Schema.String)),
  valid_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'WeakCert' })

export type WeakCert = Schema.Schema.Type<typeof WeakCertSchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
