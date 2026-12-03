import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DevicePairingCapabilitiesSchema,
  DevicePairingClaimSchema,
  DevicePairingProofSchema,
  DevicePairingStateSchema,
} from '../components'

const t = initTRPC.create()

export const devicePairingRouter = t.router({
  getDevicePairingCapabilities: t.procedure.output(DevicePairingCapabilitiesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDevicePairingCredentialStatus: t.procedure
    .input(type({ token: type('string').and(/^[a-f0-9]{64}$/) }))
    .output(
      type({
        credential_id: 'number.integer',
        state: "'active' | 'pending' | 'suspended' | 'invalidated'",
        reason:
          "'revoked' | 'expired' | 'access_removed' | 'keys_changed' | 'not_confirmed' | null",
        expires_at: 'number.integer | null',
        server_time: 'number.integer',
        server_url: 'string.url',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicePairingClaim: t.procedure
    .input(DevicePairingClaimSchema)
    .output(DevicePairingStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicePairingStatus: t.procedure
    .input(DevicePairingProofSchema)
    .output(DevicePairingStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicePairingConsume: t.procedure
    .input(DevicePairingProofSchema)
    .output(DevicePairingStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
