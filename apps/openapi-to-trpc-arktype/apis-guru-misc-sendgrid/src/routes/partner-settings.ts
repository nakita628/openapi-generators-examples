import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PartnerSettingsNewRelicSchema } from '../components'

const t = initTRPC.create()

export const partnerSettingsRouter = t.router({
  getPartnerSettings: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
      type({
        'result?': type(
          type({
            description: type('string').describe('A description of this partner setting.'),
            enabled: type('boolean').describe(
              'Indicates if this partner setting has been enabled.',
            ),
            name: type('string').describe('The name of the partner setting.'),
            title: type('string').describe('The title of the partner.'),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartnerSettingsNewRelic: t.procedure.output(PartnerSettingsNewRelicSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPartnerSettingsNewRelic: t.procedure
    .input(
      type({
        'enable_subuser_statistics?': type('boolean').describe(
          'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
        ),
        'enabled?': type('boolean').describe('Indicates if this partner setting is enabled.'),
        'license_key?': type('string').describe('The license key for your New Relic account.'),
      }),
    )
    .output(PartnerSettingsNewRelicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
