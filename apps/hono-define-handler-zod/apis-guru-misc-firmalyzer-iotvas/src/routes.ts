import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ConfigIssueSchema = z.object({
  config_file: z.string().exactOptional(),
  issues: z.array(z.string()).nullable().exactOptional(),
  service_name: z.string().nullable().exactOptional(),
  suggestions: z.array(z.string()).nullable().exactOptional(),
})

export type ConfigIssue = z.infer<typeof ConfigIssueSchema>

export const CryptoKeySchema = z.object({
  algorithm: z.string().nullable().exactOptional(),
  bits: z.int().nullable().exactOptional(),
  file_hash: z.string().exactOptional(),
  file_name: z.string().exactOptional(),
  pem_type: z.string().nullable().exactOptional(),
})

export type CryptoKey = z.infer<typeof CryptoKeySchema>

export const DefaultAccountSchema = z.object({
  gid: z.int().nullable().exactOptional(),
  hash_algorithm: z.string().nullable().exactOptional(),
  home_dir: z.string().nullable().exactOptional(),
  name: z.string().exactOptional(),
  pwd_hash: z.string().nullable().exactOptional(),
  shell: z.string().nullable().exactOptional(),
  uid: z.int().nullable().exactOptional(),
})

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

export type DeviceFeatures = z.infer<typeof DeviceFeaturesSchema>

export const VulnerabilitySchema = z.object({
  cve_id: z.string().exactOptional(),
  cvss: z.number().exactOptional(),
})

export type Vulnerability = z.infer<typeof VulnerabilitySchema>

export const FirmwareInfoSchema = z.object({
  download_url: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  release_date: z.string().nullable().exactOptional(),
  sha2: z.string().nullable().exactOptional(),
  version: z.string().nullable().exactOptional(),
})

export type FirmwareInfo = z.infer<typeof FirmwareInfoSchema>

export const DeviceInfoSchema = z.object({
  cve_list: z.array(VulnerabilitySchema).nullable().exactOptional(),
  device_type: z.string().nullable().exactOptional(),
  firmware_info: FirmwareInfoSchema.nullable().exactOptional(),
  firmware_version: z.string().nullable().exactOptional(),
  is_discontinued: z.boolean().nullable().exactOptional(),
  latest_firmware_info: FirmwareInfoSchema.nullable().exactOptional(),
  manufacturer: z.string().nullable().exactOptional(),
  model_name: z.string().nullable().exactOptional(),
})

export type DeviceInfo = z.infer<typeof DeviceInfoSchema>

export const PublicKeySchema = z.object({
  algorithm: z.string().exactOptional(),
  bits: z.int().nullable().exactOptional(),
})

export type PublicKey = z.infer<typeof PublicKeySchema>

export const ExpiredCertSchema = z.object({
  file_hash: z.string().exactOptional(),
  file_name: z.string().exactOptional(),
  public_key: PublicKeySchema.nullable().exactOptional(),
  subject_name: z.string().nullable().exactOptional(),
  thumb_print: z.string().nullable().exactOptional(),
  valid_from: z.string().nullable().exactOptional(),
  valid_to: z.string().nullable().exactOptional(),
})

export type ExpiredCert = z.infer<typeof ExpiredCertSchema>

export const RiskSummarySchema = z.object({
  client_tools_risk: z.string().exactOptional(),
  crypto_risk: z.string().exactOptional(),
  kernel_risk: z.string().exactOptional(),
  net_services_risk: z.string().exactOptional(),
})

export type RiskSummary = z.infer<typeof RiskSummarySchema>

export const VulnerableComponentSchema = z.object({
  category: z.string().exactOptional(),
  cvss_max: z.number().exactOptional(),
  name: z.string().exactOptional(),
  version: z.string().exactOptional(),
  vulnerabilities: z.array(VulnerabilitySchema).exactOptional(),
})

export type VulnerableComponent = z.infer<typeof VulnerableComponentSchema>

export const FirmwareRiskSchema = z.object({
  risk_summary: RiskSummarySchema.exactOptional(),
  vulnerable_components: z.array(VulnerableComponentSchema).exactOptional(),
})

export type FirmwareRisk = z.infer<typeof FirmwareRiskSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const WeakCertSchema = z.object({
  file_hash: z.string().exactOptional(),
  file_name: z.string().exactOptional(),
  sign_algorithm: z.string().nullable().exactOptional(),
  subject_name: z.string().nullable().exactOptional(),
  thumb_print: z.string().nullable().exactOptional(),
  valid_from: z.string().nullable().exactOptional(),
  valid_to: z.string().nullable().exactOptional(),
})

export type WeakCert = z.infer<typeof WeakCertSchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const postDeviceDetectHandler = defineHandler({
  json: DeviceFeaturesSchema,
  response: DeviceInfoSchema,
})

export const getFirmwareFirmwareHashAccountsHandler = defineHandler({
  param: z.object({
    firmware_hash: z
      .string()
      .meta({
        description: 'SHA2 hash of device firmware',
        examples: ['af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175'],
      }),
  }),
  response: z.array(DefaultAccountSchema),
})

export const getFirmwareFirmwareHashConfigIssuesHandler = defineHandler({
  param: z.object({
    firmware_hash: z
      .string()
      .meta({
        description: 'SHA2 hash of device firmware',
        examples: ['aa96e4d41a4b0ceb3f1ae4d94f3cb445621b9501e3a9c69e6b9eb37c5888a03c'],
      }),
  }),
  response: z.array(ConfigIssueSchema),
})

export const getFirmwareFirmwareHashExpiredCertsHandler = defineHandler({
  param: z.object({
    firmware_hash: z
      .string()
      .meta({
        description: 'SHA2 hash of device firmware',
        examples: ['ac7c090c34338ea6a3b335004755e24578e7e4eee739c5c33736f0822b64907e'],
      }),
  }),
  response: z.array(ExpiredCertSchema),
})

export const getFirmwareFirmwareHashPrivateKeysHandler = defineHandler({
  param: z.object({
    firmware_hash: z
      .string()
      .meta({
        description: 'SHA2 hash of device firmware',
        examples: ['90e3e68e1c61850f20c50e551816d47d484d7feb46890f5bc0a0e0dab3e3ba0b'],
      }),
  }),
  response: z.array(CryptoKeySchema),
})

export const getFirmwareFirmwareHashRiskHandler = defineHandler({
  param: z.object({
    firmware_hash: z
      .string()
      .meta({
        description: 'SHA2 hash of device firmware',
        examples: ['af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175'],
      }),
  }),
  response: FirmwareRiskSchema,
})

export const getFirmwareFirmwareHashWeakCertsHandler = defineHandler({
  param: z.object({
    firmware_hash: z
      .string()
      .meta({
        description: 'SHA2 hash of device firmware',
        examples: ['52841661d61e00649451cc471e9b56d169df8041926b1252bb3fd0710c27b12c'],
      }),
  }),
  response: z.array(WeakCertSchema),
})

export const getFirmwareFirmwareHashWeakKeysHandler = defineHandler({
  param: z.object({
    firmware_hash: z
      .string()
      .meta({
        description: 'SHA2 hash of device firmware',
        examples: ['852031776c09f8152c90496f2c3fac85b46a938d20612d7fc03eea8aab46f23e'],
      }),
  }),
  response: z.array(CryptoKeySchema),
})
