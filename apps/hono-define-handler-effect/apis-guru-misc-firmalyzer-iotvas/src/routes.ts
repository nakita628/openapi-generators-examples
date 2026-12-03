import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ConfigIssueSchema = Schema.Struct({
  config_file: Schema.optionalKey(Schema.String),
  issues: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  service_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  suggestions: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
})

export type ConfigIssue = Schema.Schema.Type<typeof ConfigIssueSchema>

export const CryptoKeySchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.NullOr(Schema.String)),
  bits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  file_hash: Schema.optionalKey(Schema.String),
  file_name: Schema.optionalKey(Schema.String),
  pem_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type CryptoKey = Schema.Schema.Type<typeof CryptoKeySchema>

export const DefaultAccountSchema = Schema.Struct({
  gid: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  hash_algorithm: Schema.optionalKey(Schema.NullOr(Schema.String)),
  home_dir: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  pwd_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  shell: Schema.optionalKey(Schema.NullOr(Schema.String)),
  uid: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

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
}).annotate({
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

export type DeviceFeatures = Schema.Schema.Type<typeof DeviceFeaturesSchema>

export const VulnerabilitySchema = Schema.Struct({
  cve_id: Schema.optionalKey(Schema.String),
  cvss: Schema.optionalKey(Schema.Number),
})

export type Vulnerability = Schema.Schema.Type<typeof VulnerabilitySchema>

export const FirmwareInfoSchema = Schema.Struct({
  download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  release_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sha2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  version: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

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
})

export type DeviceInfo = Schema.Schema.Type<typeof DeviceInfoSchema>

export const PublicKeySchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.String),
  bits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type PublicKey = Schema.Schema.Type<typeof PublicKeySchema>

export const ExpiredCertSchema = Schema.Struct({
  file_hash: Schema.optionalKey(Schema.String),
  file_name: Schema.optionalKey(Schema.String),
  public_key: Schema.optionalKey(Schema.NullOr(PublicKeySchema)),
  subject_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  thumb_print: Schema.optionalKey(Schema.NullOr(Schema.String)),
  valid_from: Schema.optionalKey(Schema.NullOr(Schema.String)),
  valid_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ExpiredCert = Schema.Schema.Type<typeof ExpiredCertSchema>

export const RiskSummarySchema = Schema.Struct({
  client_tools_risk: Schema.optionalKey(Schema.String),
  crypto_risk: Schema.optionalKey(Schema.String),
  kernel_risk: Schema.optionalKey(Schema.String),
  net_services_risk: Schema.optionalKey(Schema.String),
})

export type RiskSummary = Schema.Schema.Type<typeof RiskSummarySchema>

export const VulnerableComponentSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  cvss_max: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
  vulnerabilities: Schema.optionalKey(Schema.Array(VulnerabilitySchema)),
})

export type VulnerableComponent = Schema.Schema.Type<typeof VulnerableComponentSchema>

export const FirmwareRiskSchema = Schema.Struct({
  risk_summary: Schema.optionalKey(RiskSummarySchema),
  vulnerable_components: Schema.optionalKey(Schema.Array(VulnerableComponentSchema)),
})

export type FirmwareRisk = Schema.Schema.Type<typeof FirmwareRiskSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const WeakCertSchema = Schema.Struct({
  file_hash: Schema.optionalKey(Schema.String),
  file_name: Schema.optionalKey(Schema.String),
  sign_algorithm: Schema.optionalKey(Schema.NullOr(Schema.String)),
  subject_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  thumb_print: Schema.optionalKey(Schema.NullOr(Schema.String)),
  valid_from: Schema.optionalKey(Schema.NullOr(Schema.String)),
  valid_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type WeakCert = Schema.Schema.Type<typeof WeakCertSchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const postDeviceDetectHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeviceFeaturesSchema),
  response: Schema.toStandardSchemaV1(DeviceInfoSchema),
})

export const getFirmwareFirmwareHashAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      firmware_hash: Schema.String.annotate({
        description: 'SHA2 hash of device firmware',
        jsonSchemaExamples: ['af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DefaultAccountSchema)),
})

export const getFirmwareFirmwareHashConfigIssuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      firmware_hash: Schema.String.annotate({
        description: 'SHA2 hash of device firmware',
        jsonSchemaExamples: ['aa96e4d41a4b0ceb3f1ae4d94f3cb445621b9501e3a9c69e6b9eb37c5888a03c'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ConfigIssueSchema)),
})

export const getFirmwareFirmwareHashExpiredCertsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      firmware_hash: Schema.String.annotate({
        description: 'SHA2 hash of device firmware',
        jsonSchemaExamples: ['ac7c090c34338ea6a3b335004755e24578e7e4eee739c5c33736f0822b64907e'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ExpiredCertSchema)),
})

export const getFirmwareFirmwareHashPrivateKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      firmware_hash: Schema.String.annotate({
        description: 'SHA2 hash of device firmware',
        jsonSchemaExamples: ['90e3e68e1c61850f20c50e551816d47d484d7feb46890f5bc0a0e0dab3e3ba0b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CryptoKeySchema)),
})

export const getFirmwareFirmwareHashRiskHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      firmware_hash: Schema.String.annotate({
        description: 'SHA2 hash of device firmware',
        jsonSchemaExamples: ['af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FirmwareRiskSchema),
})

export const getFirmwareFirmwareHashWeakCertsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      firmware_hash: Schema.String.annotate({
        description: 'SHA2 hash of device firmware',
        jsonSchemaExamples: ['52841661d61e00649451cc471e9b56d169df8041926b1252bb3fd0710c27b12c'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WeakCertSchema)),
})

export const getFirmwareFirmwareHashWeakKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      firmware_hash: Schema.String.annotate({
        description: 'SHA2 hash of device firmware',
        jsonSchemaExamples: ['852031776c09f8152c90496f2c3fac85b46a938d20612d7fc03eea8aab46f23e'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CryptoKeySchema)),
})
