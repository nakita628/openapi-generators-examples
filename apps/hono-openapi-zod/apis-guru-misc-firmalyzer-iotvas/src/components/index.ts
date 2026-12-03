import * as z from 'zod'

export const ConfigIssueSchema = z
  .object({
    config_file: z.string().exactOptional(),
    issues: z.array(z.string()).nullable().exactOptional(),
    service_name: z.string().nullable().exactOptional(),
    suggestions: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'ConfigIssue' })

export type ConfigIssue = z.infer<typeof ConfigIssueSchema>

export const CryptoKeySchema = z
  .object({
    algorithm: z.string().nullable().exactOptional(),
    bits: z.int().nullable().exactOptional(),
    file_hash: z.string().exactOptional(),
    file_name: z.string().exactOptional(),
    pem_type: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'CryptoKey' })

export type CryptoKey = z.infer<typeof CryptoKeySchema>

export const DefaultAccountSchema = z
  .object({
    gid: z.int().nullable().exactOptional(),
    hash_algorithm: z.string().nullable().exactOptional(),
    home_dir: z.string().nullable().exactOptional(),
    name: z.string().exactOptional(),
    pwd_hash: z.string().nullable().exactOptional(),
    shell: z.string().nullable().exactOptional(),
    uid: z.int().nullable().exactOptional(),
  })
  .meta({ ref: 'DefaultAccount' })

export type DefaultAccount = z.infer<typeof DefaultAccountSchema>

export const DeviceFeaturesSchema = z
  .object({
    ftp_banner: z.string().default('').exactOptional(),
    hostname: z.string().default('').exactOptional(),
    http_response: z.string().default('').exactOptional(),
    https_response: z.string().default('').exactOptional(),
    nic_mac: z.string().default('').exactOptional(),
    snmp_sysdescr: z.string().default('').exactOptional(),
    snmp_sysoid: z.string().default('').exactOptional(),
    telnet_banner: z.string().default('').exactOptional(),
    upnp_response: z.string().default('').exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DeviceFeatures' })

export type DeviceFeatures = z.infer<typeof DeviceFeaturesSchema>

export const VulnerabilitySchema = z
  .object({ cve_id: z.string().exactOptional(), cvss: z.number().exactOptional() })
  .meta({ ref: 'Vulnerability' })

export type Vulnerability = z.infer<typeof VulnerabilitySchema>

export const FirmwareInfoSchema = z
  .object({
    download_url: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    release_date: z.string().nullable().exactOptional(),
    sha2: z.string().nullable().exactOptional(),
    version: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'FirmwareInfo' })

export type FirmwareInfo = z.infer<typeof FirmwareInfoSchema>

export const DeviceInfoSchema = z
  .object({
    cve_list: z.array(VulnerabilitySchema).nullable().exactOptional(),
    device_type: z.string().nullable().exactOptional(),
    firmware_info: FirmwareInfoSchema.nullable().exactOptional(),
    firmware_version: z.string().nullable().exactOptional(),
    is_discontinued: z.boolean().nullable().exactOptional(),
    latest_firmware_info: FirmwareInfoSchema.nullable().exactOptional(),
    manufacturer: z.string().nullable().exactOptional(),
    model_name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'DeviceInfo' })

export type DeviceInfo = z.infer<typeof DeviceInfoSchema>

export const PublicKeySchema = z
  .object({ algorithm: z.string().exactOptional(), bits: z.int().nullable().exactOptional() })
  .meta({ ref: 'PublicKey' })

export type PublicKey = z.infer<typeof PublicKeySchema>

export const ExpiredCertSchema = z
  .object({
    file_hash: z.string().exactOptional(),
    file_name: z.string().exactOptional(),
    public_key: PublicKeySchema.nullable().exactOptional(),
    subject_name: z.string().nullable().exactOptional(),
    thumb_print: z.string().nullable().exactOptional(),
    valid_from: z.string().nullable().exactOptional(),
    valid_to: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ExpiredCert' })

export type ExpiredCert = z.infer<typeof ExpiredCertSchema>

export const RiskSummarySchema = z
  .object({
    client_tools_risk: z.string().exactOptional(),
    crypto_risk: z.string().exactOptional(),
    kernel_risk: z.string().exactOptional(),
    net_services_risk: z.string().exactOptional(),
  })
  .meta({ ref: 'RiskSummary' })

export type RiskSummary = z.infer<typeof RiskSummarySchema>

export const VulnerableComponentSchema = z
  .object({
    category: z.string().exactOptional(),
    cvss_max: z.number().exactOptional(),
    name: z.string().exactOptional(),
    version: z.string().exactOptional(),
    vulnerabilities: z.array(VulnerabilitySchema).exactOptional(),
  })
  .meta({ ref: 'VulnerableComponent' })

export type VulnerableComponent = z.infer<typeof VulnerableComponentSchema>

export const FirmwareRiskSchema = z
  .object({
    risk_summary: RiskSummarySchema.exactOptional(),
    vulnerable_components: z.array(VulnerableComponentSchema).exactOptional(),
  })
  .meta({ ref: 'FirmwareRisk' })

export type FirmwareRisk = z.infer<typeof FirmwareRiskSchema>

export const ValidationErrorSchema = z
  .object({ loc: z.array(z.string()), msg: z.string(), type: z.string() })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z
  .object({ detail: z.array(ValidationErrorSchema).exactOptional() })
  .meta({ ref: 'HTTPValidationError' })

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const WeakCertSchema = z
  .object({
    file_hash: z.string().exactOptional(),
    file_name: z.string().exactOptional(),
    sign_algorithm: z.string().nullable().exactOptional(),
    subject_name: z.string().nullable().exactOptional(),
    thumb_print: z.string().nullable().exactOptional(),
    valid_from: z.string().nullable().exactOptional(),
    valid_to: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'WeakCert' })

export type WeakCert = z.infer<typeof WeakCertSchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
