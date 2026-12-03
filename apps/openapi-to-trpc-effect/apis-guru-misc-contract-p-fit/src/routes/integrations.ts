import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IntegrationModelGetSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIntegrations: t.procedure
    .input(Schema.toStandardSchemaV1(IntegrationModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsIntegrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsIntegrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntegrationsIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integration_id: Schema.String,
          type: Schema.optionalKey(
            Schema.Literals([
              'webhook',
              'dropbox',
              'office365',
              'email',
              'imap',
              'sftp',
              'smtp',
              'service_bus',
            ]).annotate({ jsonSchemaExamples: ['webhook'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsIntegrationIdActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, secret: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
