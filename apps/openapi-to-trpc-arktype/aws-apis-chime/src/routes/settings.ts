import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetGlobalSettingsResponseSchema,
  GetPhoneNumberSettingsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure.output(GetGlobalSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSettings: t.procedure
    .input(
      type({
        'BusinessCalling?': type({
          'CdrBucket?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon S3 bucket designated for call detail record storage.',
            ),
          ),
        }).describe(
          "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
        ),
        'VoiceConnector?': type({
          'CdrBucket?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon S3 bucket designated for call detail record storage.',
            ),
          ),
        }).describe(
          'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPhoneNumber: t.procedure.output(GetPhoneNumberSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSettingsPhoneNumber: t.procedure
    .input(
      type({
        CallingName: type('string')
          .and(/^$|^[a-zA-Z0-9 ]{2,15}$/)
          .describe('The default outbound calling name for the account.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
