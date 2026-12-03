import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConfigurationOptionSettingSchema, OptionSpecificationSchema } from '../components'

export const actionUpdateConfigurationTemplateHandler = new Hono()
  .get(
    '/#Action=UpdateConfigurationTemplate',
    sValidator(
      'query',
      type({
        ApplicationName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        TemplateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'Description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'OptionSettings?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ConfigurationOptionSettingSchema).array(),
        ),
        'OptionsToRemove?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(OptionSpecificationSchema).array(),
        ),
        Action: "'UpdateConfigurationTemplate'",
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
    '/#Action=UpdateConfigurationTemplate',
    sValidator('query', type({ Action: "'UpdateConfigurationTemplate'", Version: "'2010-12-01'" })),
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
