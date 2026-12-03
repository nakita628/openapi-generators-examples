import { Type, type Static } from 'typebox'

export const ConfigIssueSchema = Type.Object(
  {
    config_file: Type.Optional(Type.String()),
    issues: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    service_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    suggestions: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'ConfigIssue' },
)

export type ConfigIssue = Static<typeof ConfigIssueSchema>

export const CryptoKeySchema = Type.Object(
  {
    algorithm: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bits: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    file_hash: Type.Optional(Type.String()),
    file_name: Type.Optional(Type.String()),
    pem_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CryptoKey' },
)

export type CryptoKey = Static<typeof CryptoKeySchema>

export const DefaultAccountSchema = Type.Object(
  {
    gid: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hash_algorithm: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    home_dir: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.String()),
    pwd_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    shell: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uid: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'DefaultAccount' },
)

export type DefaultAccount = Static<typeof DefaultAccountSchema>

export const DeviceFeaturesSchema = Type.Object(
  {
    ftp_banner: Type.Optional(Type.String({ default: '' })),
    hostname: Type.Optional(Type.String({ default: '' })),
    http_response: Type.Optional(Type.String({ default: '' })),
    https_response: Type.Optional(Type.String({ default: '' })),
    nic_mac: Type.Optional(Type.String({ default: '' })),
    snmp_sysdescr: Type.Optional(Type.String({ default: '' })),
    snmp_sysoid: Type.Optional(Type.String({ default: '' })),
    telnet_banner: Type.Optional(Type.String({ default: '' })),
    upnp_response: Type.Optional(Type.String({ default: '' })),
  },
  {
    ref: 'DeviceFeatures',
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
  },
)

export type DeviceFeatures = Static<typeof DeviceFeaturesSchema>

export const VulnerabilitySchema = Type.Object(
  { cve_id: Type.Optional(Type.String()), cvss: Type.Optional(Type.Number()) },
  { ref: 'Vulnerability' },
)

export type Vulnerability = Static<typeof VulnerabilitySchema>

export const FirmwareInfoSchema = Type.Object(
  {
    download_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    release_date: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sha2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'FirmwareInfo' },
)

export type FirmwareInfo = Static<typeof FirmwareInfoSchema>

export const DeviceInfoSchema = Type.Object(
  {
    cve_list: Type.Optional(Type.Union([Type.Array(VulnerabilitySchema), Type.Null()])),
    device_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    firmware_info: Type.Optional(Type.Union([FirmwareInfoSchema, Type.Null()])),
    firmware_version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_discontinued: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    latest_firmware_info: Type.Optional(Type.Union([FirmwareInfoSchema, Type.Null()])),
    manufacturer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    model_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DeviceInfo' },
)

export type DeviceInfo = Static<typeof DeviceInfoSchema>

export const PublicKeySchema = Type.Object(
  {
    algorithm: Type.Optional(Type.String()),
    bits: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'PublicKey' },
)

export type PublicKey = Static<typeof PublicKeySchema>

export const ExpiredCertSchema = Type.Object(
  {
    file_hash: Type.Optional(Type.String()),
    file_name: Type.Optional(Type.String()),
    public_key: Type.Optional(Type.Union([PublicKeySchema, Type.Null()])),
    subject_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    thumb_print: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    valid_from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    valid_to: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ExpiredCert' },
)

export type ExpiredCert = Static<typeof ExpiredCertSchema>

export const RiskSummarySchema = Type.Object(
  {
    client_tools_risk: Type.Optional(Type.String()),
    crypto_risk: Type.Optional(Type.String()),
    kernel_risk: Type.Optional(Type.String()),
    net_services_risk: Type.Optional(Type.String()),
  },
  { ref: 'RiskSummary' },
)

export type RiskSummary = Static<typeof RiskSummarySchema>

export const VulnerableComponentSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    cvss_max: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
    vulnerabilities: Type.Optional(Type.Array(VulnerabilitySchema)),
  },
  { ref: 'VulnerableComponent' },
)

export type VulnerableComponent = Static<typeof VulnerableComponentSchema>

export const FirmwareRiskSchema = Type.Object(
  {
    risk_summary: Type.Optional(RiskSummarySchema),
    vulnerable_components: Type.Optional(Type.Array(VulnerableComponentSchema)),
  },
  { ref: 'FirmwareRisk' },
)

export type FirmwareRisk = Static<typeof FirmwareRiskSchema>

export const ValidationErrorSchema = Type.Object(
  { loc: Type.Array(Type.String()), msg: Type.String(), type: Type.String() },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const WeakCertSchema = Type.Object(
  {
    file_hash: Type.Optional(Type.String()),
    file_name: Type.Optional(Type.String()),
    sign_algorithm: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subject_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    thumb_print: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    valid_from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    valid_to: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'WeakCert' },
)

export type WeakCert = Static<typeof WeakCertSchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
