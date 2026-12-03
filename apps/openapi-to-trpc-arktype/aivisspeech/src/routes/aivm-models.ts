import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AivmInfoSchema } from '../components'

const t = initTRPC.create()

export const aivmModelsRouter = t.router({
  getAivmModels: t.procedure.output(type({ '[string]': AivmInfoSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAivmModelsInstall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAivmModelsAivmModelUuid: t.procedure
    .input(
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
    )
    .output(AivmInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAivmModelsAivmModelUuidLoad: t.procedure
    .input(
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAivmModelsAivmModelUuidUnload: t.procedure
    .input(
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAivmModelsAivmModelUuidUpdate: t.procedure
    .input(
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAivmModelsAivmModelUuidUninstall: t.procedure
    .input(
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
