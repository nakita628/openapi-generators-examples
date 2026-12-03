import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateRegionResponseSchema,
  CreateRegionSchema,
  RegenerateApiKeyResponseSchema,
  RegionSchema,
  SnapshotManagerCredentialsSchema,
} from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure.output(type(RegionSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRegions: t.procedure
    .input(CreateRegionSchema)
    .output(CreateRegionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(RegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegionsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRegionsId: t.procedure
    .input(
      type({
        id: 'string',
        'proxyUrl?': type('string | null').describe('Proxy URL for the region'),
        'sshGatewayUrl?': type('string | null').describe('SSH Gateway URL for the region'),
        'snapshotManagerUrl?': type('string | null').describe(
          'Snapshot Manager URL for the region',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegionsIdRegenerateProxyApiKey: t.procedure
    .input(type({ id: 'string' }))
    .output(RegenerateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegionsIdRegenerateSshGatewayApiKey: t.procedure
    .input(type({ id: 'string' }))
    .output(RegenerateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegionsIdRegenerateSnapshotManagerCredentials: t.procedure
    .input(type({ id: 'string' }))
    .output(SnapshotManagerCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
