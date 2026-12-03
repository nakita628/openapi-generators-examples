import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AppResponseSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAccountIdApps: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AppResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          apnsCertificate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The Apple Push Notification service certificate.',
            }),
          ),
          apnsPrivateKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The Apple Push Notification service private key.',
            }),
          ),
          apnsUseSandboxEndpoint: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'The Apple Push Notification service sandbox endpoint.',
            }),
          ),
          fcmKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The Firebase Cloud Messaging key.',
              jsonSchemaExamples: [false],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the application for your reference only.',
            jsonSchemaExamples: ['My App'],
          }),
          status: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description:
                'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
              jsonSchemaExamples: ['enabled'],
            }),
          ),
          tlsOnly: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Enforce TLS for all connections.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
