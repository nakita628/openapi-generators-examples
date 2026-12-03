import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExternalSettingsSchema } from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmExtensionsVideoconferencing202609SettingsAppId: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ExternalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmExtensionsVideoconferencing202609SettingsAppId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        createMeetingUrl: type('string').describe(
          'A string representing the URL used to create a new meeting. This property is required.',
        ),
        'deleteMeetingUrl?': type('string').describe(
          'A string representing the URL used to delete a meeting.',
        ),
        'fetchAccountsUri?': type('string').describe(
          'A string representing the URI used to fetch account information.',
        ),
        'updateMeetingUrl?': type('string').describe(
          'A string representing the URL used to update an existing meeting.',
        ),
        'userVerifyUrl?': type('string').describe(
          "A string representing the URL used to verify a user's identity.",
        ),
      }),
    )
    .output(ExternalSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsVideoconferencing202609SettingsAppId: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
