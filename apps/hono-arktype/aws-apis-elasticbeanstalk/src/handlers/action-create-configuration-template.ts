import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TagSchema,
  ApplicationNameSchema,
  ConfigurationTemplateNameSchema,
  ConfigurationOptionSettingSchema,
} from '../components'

export const actionCreateConfigurationTemplateHandler = new Hono()
  .get(
    '/#Action=CreateConfigurationTemplate',
    sValidator(
      'query',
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
        'OptionSettings?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ConfigurationOptionSettingSchema).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TagSchema).array(),
        ),
        Action: "'CreateConfigurationTemplate'",
        Version: "'2010-12-01'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateConfigurationTemplate',
    sValidator('query', type({ Action: "'CreateConfigurationTemplate'", Version: "'2010-12-01'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
