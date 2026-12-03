import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  CreateConfigurationSetResponseSchema,
  ConfigurationSetNameSchema,
  ConfigurationSetAlreadyExistsExceptionSchema,
  InvalidConfigurationSetExceptionSchema,
} from '../components'

export const actionCreateConfigurationSetHandler = new Hono()
  .get(
    '/#Action=CreateConfigurationSet',
    describeRoute({
      operationId: 'GET_CreateConfigurationSet',
      description:
        '<p>Creates a configuration set.</p> <p>Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateConfigurationSetResponseSchema) } },
        },
        '480': {
          description: 'ConfigurationSetAlreadyExistsException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetAlreadyExistsExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidConfigurationSetException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationSetExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ConfigurationSet: type({
          Name: type(ConfigurationSetNameSchema).and(
            type('unknown').describe(
              '<p>The name of the configuration set. The name must meet the following requirements:</p> <ul> <li> <p>Contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain 64 characters or fewer.</p> </li> </ul>',
            ),
          ),
        }).describe(
          '<p>The name of the configuration set.</p> <p>Configuration sets let you create groups of rules that you can apply to the emails you send using Amazon SES. For more information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/using-configuration-sets.html">Using Amazon SES Configuration Sets</a> in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/">Amazon SES Developer Guide</a>.</p>',
        ),
        Action: "'CreateConfigurationSet'",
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
    '/#Action=CreateConfigurationSet',
    describeRoute({
      operationId: 'POST_CreateConfigurationSet',
      description:
        '<p>Creates a configuration set.</p> <p>Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateConfigurationSetResponseSchema) } },
        },
        '480': {
          description: 'ConfigurationSetAlreadyExistsException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetAlreadyExistsExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidConfigurationSetException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationSetExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateConfigurationSet'", Version: "'2010-12-01'" })),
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
