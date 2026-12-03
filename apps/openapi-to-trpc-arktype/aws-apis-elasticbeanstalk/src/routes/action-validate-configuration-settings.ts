import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConfigurationOptionSettingSchema } from '../components'

const t = initTRPC.create()

export const ActionValidateConfigurationSettingsRouter = t.router({
  getActionValidateConfigurationSettings: t.procedure
    .input(
      type({
        ApplicationName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'TemplateName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        OptionSettings: type(ConfigurationOptionSettingSchema).array(),
        Action: "'ValidateConfigurationSettings'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionValidateConfigurationSettings: t.procedure
    .input(type({ Action: "'ValidateConfigurationSettings'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
