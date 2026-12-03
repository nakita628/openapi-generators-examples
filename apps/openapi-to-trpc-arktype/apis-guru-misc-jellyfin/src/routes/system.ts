import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivityLogEntryQueryResultSchema,
  EndPointInfoSchema,
  LogFileSchema,
  MediaEncoderPathDtoSchema,
  MetadataOptionsSchema,
  PublicSystemInfoSchema,
  ServerConfigurationSchema,
  SystemInfoSchema,
  WakeOnLanInfoSchema,
} from '../components'

const t = initTRPC.create()

export const SystemRouter = t.router({
  getSystemActivityLogEntries: t.procedure
    .input(
      type({
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'minDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum date. Format = ISO.'),
        'hasUserId?': type('boolean | null').describe(
          'Optional. Filter log entries if it has user id, or not.',
        ),
      }),
    )
    .output(ActivityLogEntryQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConfiguration: t.procedure.output(ServerConfigurationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemConfiguration: t.procedure.input(ServerConfigurationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemConfigurationMetadataOptionsDefault: t.procedure
    .output(MetadataOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConfigurationKey: t.procedure
    .input(type({ key: type('string').describe('Configuration key.') }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemConfigurationKey: t.procedure
    .input(type({ key: type('string').describe('Configuration key.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemEndpoint: t.procedure.output(EndPointInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemInfo: t.procedure.output(SystemInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemInfoPublic: t.procedure.output(PublicSystemInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemLogs: t.procedure.output(type(LogFileSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemLogsLog: t.procedure
    .input(type({ name: type('string').describe('The name of the log file to get.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemMediaEncoderPath: t.procedure.input(MediaEncoderPathDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemPing: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemPing: t.procedure.output(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemRestart: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemShutdown: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemWakeOnLanInfo: t.procedure.output(type(WakeOnLanInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
