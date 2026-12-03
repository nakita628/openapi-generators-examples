import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IntegrationModelGetSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIntegrations: t.procedure.input(IntegrationModelGetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIntegrationsIntegrationId: t.procedure.input(type({ integration_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIntegrationsIntegrationId: t.procedure
    .input(type({ integration_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntegrationsIntegrationId: t.procedure
    .input(
      type({
        integration_id: 'string',
        'type?':
          "'webhook' | 'dropbox' | 'office365' | 'email' | 'imap' | 'sftp' | 'smtp' | 'service_bus'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsIntegrationIdActivate: t.procedure
    .input(type({ integration_id: 'string', secret: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
