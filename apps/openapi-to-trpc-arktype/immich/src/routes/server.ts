import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LicenseKeyDtoSchema,
  ServerAboutResponseDtoSchema,
  ServerApkLinksDtoSchema,
  ServerConfigDtoSchema,
  ServerFeaturesDtoSchema,
  ServerMediaTypesResponseDtoSchema,
  ServerPingResponseSchema,
  ServerStatsResponseDtoSchema,
  ServerStorageResponseDtoSchema,
  ServerVersionHistoryResponseDtoSchema,
  ServerVersionResponseDtoSchema,
  UserLicenseSchema,
  VersionCheckStateResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const serverRouter = t.router({
  getServerAbout: t.procedure.output(ServerAboutResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServerApkLinks: t.procedure.output(ServerApkLinksDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServerConfig: t.procedure.output(ServerConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServerFeatures: t.procedure.output(ServerFeaturesDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServerLicense: t.procedure.output(UserLicenseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServerLicense: t.procedure
    .input(LicenseKeyDtoSchema)
    .output(UserLicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServerLicense: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServerMediaTypes: t.procedure.output(ServerMediaTypesResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServerPing: t.procedure.output(ServerPingResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServerStatistics: t.procedure.output(ServerStatsResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServerStorage: t.procedure.output(ServerStorageResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServerVersion: t.procedure.output(ServerVersionResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServerVersionCheck: t.procedure.output(VersionCheckStateResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServerVersionHistory: t.procedure
    .output(type(ServerVersionHistoryResponseDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
