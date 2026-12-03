import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigIssueSchema,
  CryptoKeySchema,
  DefaultAccountSchema,
  ExpiredCertSchema,
  FirmwareRiskSchema,
  WeakCertSchema,
} from '../components'

const t = initTRPC.create()

export const firmwareRouter = t.router({
  getFirmwareFirmwareHashAccounts: t.procedure
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(type(DefaultAccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFirmwareFirmwareHashConfigIssues: t.procedure
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(type(ConfigIssueSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFirmwareFirmwareHashExpiredCerts: t.procedure
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(type(ExpiredCertSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFirmwareFirmwareHashPrivateKeys: t.procedure
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(type(CryptoKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFirmwareFirmwareHashRisk: t.procedure
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(FirmwareRiskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFirmwareFirmwareHashWeakCerts: t.procedure
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(type(WeakCertSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFirmwareFirmwareHashWeakKeys: t.procedure
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(type(CryptoKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
