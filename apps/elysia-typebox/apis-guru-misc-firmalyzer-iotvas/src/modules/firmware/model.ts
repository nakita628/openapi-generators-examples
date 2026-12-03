import { t, type UnwrapSchema } from 'elysia'
import {
  ConfigIssueSchema,
  CryptoKeySchema,
  DefaultAccountSchema,
  ExpiredCertSchema,
  WeakCertSchema,
} from '../../components/schemas'

export const FirmwareModel = {
  get_accountsParams: t.Object({
    firmware_hash: t.String({
      example: 'af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175',
      title: 'Firmware Hash',
      description: 'SHA2 hash of device firmware',
    }),
  }),
  get_accountsResponse200: t.Array(DefaultAccountSchema, {
    title: 'Response Firmware Accounts Firmware  Firmware Hash  Accounts Get',
  }),
  get_config_issuesParams: t.Object({
    firmware_hash: t.String({
      example: 'aa96e4d41a4b0ceb3f1ae4d94f3cb445621b9501e3a9c69e6b9eb37c5888a03c',
      title: 'Firmware Hash',
      description: 'SHA2 hash of device firmware',
    }),
  }),
  get_config_issuesResponse200: t.Array(ConfigIssueSchema, {
    title: 'Response Firmware Config Issues Firmware  Firmware Hash  Config Issues Get',
  }),
  get_expired_certsParams: t.Object({
    firmware_hash: t.String({
      example: 'ac7c090c34338ea6a3b335004755e24578e7e4eee739c5c33736f0822b64907e',
      title: 'Firmware Hash',
      description: 'SHA2 hash of device firmware',
    }),
  }),
  get_expired_certsResponse200: t.Array(ExpiredCertSchema, {
    title: 'Response Firmware Expired Certs Firmware  Firmware Hash  Expired Certs Get',
  }),
  get_private_keysParams: t.Object({
    firmware_hash: t.String({
      example: '90e3e68e1c61850f20c50e551816d47d484d7feb46890f5bc0a0e0dab3e3ba0b',
      title: 'Firmware Hash',
      description: 'SHA2 hash of device firmware',
    }),
  }),
  get_private_keysResponse200: t.Array(CryptoKeySchema, {
    title: 'Response Firmware Private Keys Firmware  Firmware Hash  Private Keys Get',
  }),
  get_riskParams: t.Object({
    firmware_hash: t.String({
      example: 'af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175',
      title: 'Firmware Hash',
      description: 'SHA2 hash of device firmware',
    }),
  }),
  get_weak_certsParams: t.Object({
    firmware_hash: t.String({
      example: '52841661d61e00649451cc471e9b56d169df8041926b1252bb3fd0710c27b12c',
      title: 'Firmware Hash',
      description: 'SHA2 hash of device firmware',
    }),
  }),
  get_weak_certsResponse200: t.Array(WeakCertSchema, {
    title: 'Response Firmware Weak Certs Firmware  Firmware Hash  Weak Certs Get',
  }),
  get_weak_keysParams: t.Object({
    firmware_hash: t.String({
      example: '852031776c09f8152c90496f2c3fac85b46a938d20612d7fc03eea8aab46f23e',
      title: 'Firmware Hash',
      description: 'SHA2 hash of device firmware',
    }),
  }),
  get_weak_keysResponse200: t.Array(CryptoKeySchema, {
    title: 'Response Firmware Weak Keys Firmware  Firmware Hash  Weak Keys Get',
  }),
} as const

export type FirmwareModel = {
  [k in keyof typeof FirmwareModel]: UnwrapSchema<(typeof FirmwareModel)[k]>
}
