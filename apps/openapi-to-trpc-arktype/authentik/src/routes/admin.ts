import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppSchema,
  FileListSchema,
  PatchedSettingsRequestSchema,
  SettingsRequestSchema,
  SettingsSchema,
  SystemInfoSchema,
  UsageEnumSchema,
  UsedBySchema,
  VersionHistorySchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminApps: t.procedure.output(type(AppSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminFile: t.procedure
    .input(type({ 'manageable_only?': 'boolean', 'search?': 'string', 'usage?': UsageEnumSchema }))
    .output(type(FileListSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminFile: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminFile: t.procedure
    .input(type({ 'name?': 'string', 'usage?': UsageEnumSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminFileUsedBy: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminModels: t.procedure
    .input(type({ 'filter_has_attributes?': 'boolean | null' }))
    .output(type(AppSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSettings: t.procedure.output(SettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdminSettings: t.procedure
    .input(SettingsRequestSchema)
    .output(SettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminSettings: t.procedure
    .input(PatchedSettingsRequestSchema)
    .output(SettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSystem: t.procedure.output(SystemInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminSystem: t.procedure.output(SystemInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminVersion: t.procedure.output(VersionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminVersionHistory: t.procedure
    .input(
      type({
        'build?': 'string',
        'ordering?': 'string',
        'search?': 'string',
        'version?': 'string',
      }),
    )
    .output(type(VersionHistorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminVersionHistoryId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(VersionHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
