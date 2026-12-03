import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TaskSchema, TermsOfServiceSchema, TermsOfServicesSchema } from '../components'

const t = initTRPC.create()

export const termsOfServicesRouter = t.router({
  getTermsOfServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tos_type: Schema.optionalKey(Schema.Literals(['external', 'managed'])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TermsOfServicesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTermsOfServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['enabled', 'disabled']).annotate({
            description: 'Whether this terms of service is active.',
            jsonSchemaExamples: ['enabled'],
          }),
          text: Schema.String.annotate({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            jsonSchemaExamples: ['By collaborating on this file you are accepting...'],
          }),
          tos_type: Schema.optionalKey(
            Schema.Literals(['external', 'managed']).annotate({
              description: 'The type of user to set the terms of\nservice for.',
              jsonSchemaExamples: ['managed'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTermsOfServicesTermsOfServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ terms_of_service_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TermsOfServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTermsOfServicesTermsOfServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          terms_of_service_id: Schema.String,
          status: Schema.Literals(['enabled', 'disabled']).annotate({
            description: 'Whether this terms of service is active.',
            jsonSchemaExamples: ['enabled'],
          }),
          text: Schema.String.annotate({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            jsonSchemaExamples: ['By collaborating on this file you are accepting...'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TermsOfServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
