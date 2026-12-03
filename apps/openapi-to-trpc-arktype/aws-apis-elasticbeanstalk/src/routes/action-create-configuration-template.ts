import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApplicationNameSchema,
  ConfigurationOptionSettingSchema,
  ConfigurationTemplateNameSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateConfigurationTemplateRouter = t.router({
  getActionCreateConfigurationTemplate: t.procedure
    .input(
      type({
        ApplicationName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        TemplateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'SolutionStackName?': 'string',
        'PlatformArn?': 'string',
        'SourceConfiguration?': type({
          'ApplicationName?': type(ApplicationNameSchema).and(
            type('unknown').describe(
              'The name of the application associated with the configuration.',
            ),
          ),
          'TemplateName?': type(ConfigurationTemplateNameSchema).and(
            type('unknown').describe('The name of the configuration template.'),
          ),
        }).describe('A specification for an environment configuration.'),
        'EnvironmentId?': 'string',
        'Description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'OptionSettings?': type(ConfigurationOptionSettingSchema).array(),
        'Tags?': type(TagSchema).array(),
        Action: "'CreateConfigurationTemplate'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateConfigurationTemplate: t.procedure
    .input(type({ Action: "'CreateConfigurationTemplate'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
