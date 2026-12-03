import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AivmInfoSchema } from '../components'

const t = initTRPC.create()

export const aivmModelsRouter = t.router({
  getAivmModels: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, AivmInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAivmModelsInstall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAivmModelsAivmModelUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aivm_model_uuid: Schema.String.annotate({
            description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AivmInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAivmModelsAivmModelUuidLoad: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aivm_model_uuid: Schema.String.annotate({
            description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAivmModelsAivmModelUuidUnload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aivm_model_uuid: Schema.String.annotate({
            description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAivmModelsAivmModelUuidUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aivm_model_uuid: Schema.String.annotate({
            description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAivmModelsAivmModelUuidUninstall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aivm_model_uuid: Schema.String.annotate({
            description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
