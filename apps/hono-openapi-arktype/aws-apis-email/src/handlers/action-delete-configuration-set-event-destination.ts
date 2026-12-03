import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConfigurationSetDoesNotExistExceptionSchema,
  DeleteConfigurationSetEventDestinationResponseSchema,
  EventDestinationDoesNotExistExceptionSchema,
} from '../components'

export const actionDeleteConfigurationSetEventDestinationHandler = new Hono()
  .get(
    '/#Action=DeleteConfigurationSetEventDestination',
    describeRoute({
      operationId: 'GET_DeleteConfigurationSetEventDestination',
      description:
        '<p>Deletes a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteConfigurationSetEventDestinationResponseSchema) },
          },
        },
        '480': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetDoesNotExistExceptionSchema) },
          },
        },
        '481': {
          description: 'EventDestinationDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(EventDestinationDoesNotExistExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        ConfigurationSetName: 'string',
        EventDestinationName: 'string',
        Action: "'DeleteConfigurationSetEventDestination'",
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
    '/#Action=DeleteConfigurationSetEventDestination',
    describeRoute({
      operationId: 'POST_DeleteConfigurationSetEventDestination',
      description:
        '<p>Deletes a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteConfigurationSetEventDestinationResponseSchema) },
          },
        },
        '480': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetDoesNotExistExceptionSchema) },
          },
        },
        '481': {
          description: 'EventDestinationDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(EventDestinationDoesNotExistExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeleteConfigurationSetEventDestination'", Version: "'2010-12-01'" }),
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
