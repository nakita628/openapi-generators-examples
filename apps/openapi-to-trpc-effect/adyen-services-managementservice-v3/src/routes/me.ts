import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AllowedOriginSchema,
  AllowedOriginsResponseSchema,
  CreateAllowedOriginRequestSchema,
  GenerateClientKeyResponseSchema,
  MeApiCredentialSchema,
} from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(Schema.toStandardSchemaV1(MeApiCredentialSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeAllowedOrigins: t.procedure
    .output(Schema.toStandardSchemaV1(AllowedOriginsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeAllowedOrigins: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAllowedOriginRequestSchema))
    .output(Schema.toStandardSchemaV1(AllowedOriginSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAllowedOriginsOriginId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ originId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AllowedOriginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeAllowedOriginsOriginId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ originId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeGenerateClientKey: t.procedure
    .output(Schema.toStandardSchemaV1(GenerateClientKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
