import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  API2ControllersWebAPIMeControllerPreferenceOptionsSchema,
  API2ModelsBigOvenUserSchema,
  API2ModelsPersonalSchema,
  API2ModelsPreferenceSchema,
  API2ModelsProfileSchema,
} from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMe: t.procedure
    .input(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema))
    .output(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMePersonal: t.procedure
    .input(Schema.toStandardSchemaV1(API2ModelsPersonalSchema))
    .output(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMePreferences: t.procedure
    .input(Schema.toStandardSchemaV1(API2ModelsPreferenceSchema))
    .output(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePreferencesOptions: t.procedure
    .output(Schema.toStandardSchemaV1(API2ControllersWebAPIMeControllerPreferenceOptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeProfile: t.procedure
    .input(Schema.toStandardSchemaV1(API2ModelsProfileSchema))
    .output(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeSkinny: t.procedure
    .output(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
