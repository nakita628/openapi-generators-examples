import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InsufficientPrivilegesExceptionSchema,
  ConfigurationSettingsDescriptionSchema,
  ConfigurationOptionSettingSchema,
  TooManyBucketsExceptionSchema,
  OptionSpecificationSchema,
} from '../components'

export const actionUpdateConfigurationTemplateHandler = new Hono()
  .get(
    '/#Action=UpdateConfigurationTemplate',
    describeRoute({
      operationId: 'GET_UpdateConfigurationTemplate',
      description:
        '<p>Updates the specified configuration template to have the specified properties or configuration option values.</p> <note> <p>If a property (for example, <code>ApplicationName</code>) is not provided, its value remains unchanged. To clear such properties, specify an empty string.</p> </note> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfigurationSettingsDescriptionSchema) } },
        },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '481': {
          description: 'TooManyBucketsException',
          content: { 'text/xml': { schema: resolver(TooManyBucketsExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'POST_UpdateConfigurationTemplate',
      description:
        '<p>Updates the specified configuration template to have the specified properties or configuration option values.</p> <note> <p>If a property (for example, <code>ApplicationName</code>) is not provided, its value remains unchanged. To clear such properties, specify an empty string.</p> </note> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfigurationSettingsDescriptionSchema) } },
        },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '481': {
          description: 'TooManyBucketsException',
          content: { 'text/xml': { schema: resolver(TooManyBucketsExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'UpdateConfigurationTemplate'", Version: "'2010-12-01'" })),
    validator(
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
