import * as v from 'valibot'

export const ConfigIssueSchema = v.pipe(
  v.partial(
    v.object({
      config_file: v.string(),
      issues: v.nullable(v.array(v.string())),
      service_name: v.nullable(v.string()),
      suggestions: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'ConfigIssue' }),
)

export type ConfigIssue = v.InferOutput<typeof ConfigIssueSchema>

export const CryptoKeySchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.nullable(v.string()),
      bits: v.nullable(v.pipe(v.number(), v.integer())),
      file_hash: v.string(),
      file_name: v.string(),
      pem_type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CryptoKey' }),
)

export type CryptoKey = v.InferOutput<typeof CryptoKeySchema>

export const DefaultAccountSchema = v.pipe(
  v.partial(
    v.object({
      gid: v.nullable(v.pipe(v.number(), v.integer())),
      hash_algorithm: v.nullable(v.string()),
      home_dir: v.nullable(v.string()),
      name: v.string(),
      pwd_hash: v.nullable(v.string()),
      shell: v.nullable(v.string()),
      uid: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'DefaultAccount' }),
)

export type DefaultAccount = v.InferOutput<typeof DefaultAccountSchema>

export const DeviceFeaturesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeviceFeatures' }),
)

export type DeviceFeatures = v.InferOutput<typeof DeviceFeaturesSchema>

export const VulnerabilitySchema = v.pipe(
  v.partial(v.object({ cve_id: v.string(), cvss: v.number() })),
  v.metadata({ ref: 'Vulnerability' }),
)

export type Vulnerability = v.InferOutput<typeof VulnerabilitySchema>

export const FirmwareInfoSchema = v.pipe(
  v.partial(
    v.object({
      download_url: v.nullable(v.string()),
      name: v.nullable(v.string()),
      release_date: v.nullable(v.string()),
      sha2: v.nullable(v.string()),
      version: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'FirmwareInfo' }),
)

export type FirmwareInfo = v.InferOutput<typeof FirmwareInfoSchema>

export const DeviceInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DeviceInfo' }),
)

export type DeviceInfo = v.InferOutput<typeof DeviceInfoSchema>

export const PublicKeySchema = v.pipe(
  v.partial(v.object({ algorithm: v.string(), bits: v.nullable(v.pipe(v.number(), v.integer())) })),
  v.metadata({ ref: 'PublicKey' }),
)

export type PublicKey = v.InferOutput<typeof PublicKeySchema>

export const ExpiredCertSchema = v.pipe(
  v.partial(
    v.object({
      file_hash: v.string(),
      file_name: v.string(),
      public_key: v.nullable(PublicKeySchema),
      subject_name: v.nullable(v.string()),
      thumb_print: v.nullable(v.string()),
      valid_from: v.nullable(v.string()),
      valid_to: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ExpiredCert' }),
)

export type ExpiredCert = v.InferOutput<typeof ExpiredCertSchema>

export const RiskSummarySchema = v.pipe(
  v.partial(
    v.object({
      client_tools_risk: v.string(),
      crypto_risk: v.string(),
      kernel_risk: v.string(),
      net_services_risk: v.string(),
    }),
  ),
  v.metadata({ ref: 'RiskSummary' }),
)

export type RiskSummary = v.InferOutput<typeof RiskSummarySchema>

export const VulnerableComponentSchema = v.pipe(
  v.partial(
    v.object({
      category: v.string(),
      cvss_max: v.number(),
      name: v.string(),
      version: v.string(),
      vulnerabilities: v.array(VulnerabilitySchema),
    }),
  ),
  v.metadata({ ref: 'VulnerableComponent' }),
)

export type VulnerableComponent = v.InferOutput<typeof VulnerableComponentSchema>

export const FirmwareRiskSchema = v.pipe(
  v.partial(
    v.object({
      risk_summary: RiskSummarySchema,
      vulnerable_components: v.array(VulnerableComponentSchema),
    }),
  ),
  v.metadata({ ref: 'FirmwareRisk' }),
)

export type FirmwareRisk = v.InferOutput<typeof FirmwareRiskSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({ loc: v.array(v.string()), msg: v.string(), type: v.string() }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const WeakCertSchema = v.pipe(
  v.partial(
    v.object({
      file_hash: v.string(),
      file_name: v.string(),
      sign_algorithm: v.nullable(v.string()),
      subject_name: v.nullable(v.string()),
      thumb_print: v.nullable(v.string()),
      valid_from: v.nullable(v.string()),
      valid_to: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'WeakCert' }),
)

export type WeakCert = v.InferOutput<typeof WeakCertSchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
