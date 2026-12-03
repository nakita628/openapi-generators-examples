import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const tspRouter = t.router({
  getTsp: t.procedure
    .output(
      type({
        'dial_in_number_unrestricted?': type('boolean').describe(
          "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
        ),
        'dial_in_numbers?': type(
          type({
            'code?': type('string').describe('Country Code'),
            'number?': type('string')
              .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
              .describe('Dial-in number, length is less than 16'),
            'type?': type('string').describe('Dial-in number type.'),
          }),
        ).array(),
        'enable?': type('boolean').describe('Enable Telephony Service Provider for account users.'),
        'master_account_setting_extended?': type('boolean').describe(
          'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
        ),
        'modify_credential_forbidden?': type('boolean').describe(
          'Control restriction on account users being able to modify their TSP credentials.',
        ),
        'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge zone'),
        'tsp_enabled?': type('boolean').describe(
          'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
        ),
        'tsp_provider?': type('string').describe('Telephony Service Provider.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTsp: t.procedure
    .input(
      type({
        'dial_in_number_unrestricted?': type('boolean').describe(
          "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
        ),
        'enable?': type('boolean').describe(
          'Enable 3rd party audio conferencing for account users',
        ),
        'master_account_setting_extended?': type('boolean').describe(
          'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
        ),
        'modify_credential_forbidden?': type('boolean').describe(
          'Control restriction on account users being able to modify their TSP credentials.',
        ),
        'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
        'tsp_enabled?': type('boolean').describe(
          'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
        ),
        'tsp_provider?': type('string').describe('3rd party audio conferencing provider'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
