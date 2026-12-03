import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChannelConnectionSettingsResponseSchema,
  CompletedThirdPartyCallRequestSchema,
  CompletedThirdPartyCallResponseSchema,
  MarkRecordingAsReadyRequestSchema,
  RecordingSettingsResponseSchema,
  SettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  postCrmExtensionsCalling202609InboundCall: t.procedure
    .input(CompletedThirdPartyCallRequestSchema)
    .output(CompletedThirdPartyCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609RecordingsReady: t.procedure
    .input(MarkRecordingAsReadyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Specifies the height of the calling extension interface.',
        ),
        isReady: type('boolean').describe('Indicates if the calling extension is ready for use.'),
        name: type('string').describe('The name of the calling extension.'),
        supportsCustomObjects: type('boolean').describe(
          'Indicates if the calling extension supports custom objects.',
        ),
        supportsInboundCalling: type('boolean').describe(
          'Indicates if the calling extension supports inbound calling.',
        ),
        url: type('string').describe('The URL associated with the calling extension.'),
        usesCallingWindow: type('boolean').describe(
          'Indicates if the calling extension uses a separate calling window.',
        ),
        usesRemote: type('boolean').describe(
          'Indicates if the calling extension uses remote services.',
        ),
        width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Specifies the width of the calling extension interface.',
        ),
      }),
    )
    .output(SettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCalling202609AppIdSettings: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The height setting for the calling extension interface.',
        ),
        'isReady?': type('boolean').describe(
          'Specifies whether the calling extension is ready for use.',
        ),
        'name?': type('string').describe('The name of the calling extension.'),
        'supportsCustomObjects?': type('boolean').describe(
          'Indicates if the calling extension supports custom objects.',
        ),
        'supportsInboundCalling?': type('boolean').describe(
          'Indicates if the calling extension supports inbound calling.',
        ),
        'url?': type('string').describe('The URL associated with the calling extension settings.'),
        'usesCallingWindow?': type('boolean').describe(
          'Indicates if the calling extension uses a calling window.',
        ),
        'usesRemote?': type('boolean').describe(
          'Indicates if the calling extension uses a remote connection.',
        ),
        'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The width setting for the calling extension interface.',
        ),
      }),
    )
    .output(SettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ChannelConnectionSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        isReady: type('boolean').describe(
          'Indicates whether the channel connection settings are ready.',
        ),
        url: type('string').describe('The URL associated with the channel connection settings.'),
      }),
    )
    .output(ChannelConnectionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCalling202609AppIdSettingsChannelConnection: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'isReady?': type('boolean').describe(
          'Indicates whether the channel connection settings are ready.',
        ),
        'url?': type('string').describe('The URL for the channel connection settings.'),
      }),
    )
    .output(ChannelConnectionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609AppIdSettingsRecording: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RecordingSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609AppIdSettingsRecording: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        urlToRetrieveAuthedRecording: type('string').describe(
          'The URL used to access authenticated call recordings.',
        ),
      }),
    )
    .output(RecordingSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCalling202609AppIdSettingsRecording: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'urlToRetrieveAuthedRecording?': type('string').describe(
          'The URL used to access authenticated call recordings.',
        ),
      }),
    )
    .output(RecordingSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
