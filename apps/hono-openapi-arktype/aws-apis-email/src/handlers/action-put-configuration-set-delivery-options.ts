import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConfigurationSetDoesNotExistExceptionSchema,
  TlsPolicySchema,
  PutConfigurationSetDeliveryOptionsResponseSchema,
  InvalidDeliveryOptionsExceptionSchema,
} from '../components'

export const actionPutConfigurationSetDeliveryOptionsHandler = new Hono()
  .get(
    '/#Action=PutConfigurationSetDeliveryOptions',
    describeRoute({
      operationId: 'GET_PutConfigurationSetDeliveryOptions',
      description: 'Adds or updates the delivery options for a configuration set.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(PutConfigurationSetDeliveryOptionsResponseSchema) },
          },
        },
        '480': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetDoesNotExistExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidDeliveryOptionsException',
          content: { 'text/xml': { schema: resolver(InvalidDeliveryOptionsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ConfigurationSetName: 'string',
        'DeliveryOptions?': type({
          'TlsPolicy?': type(TlsPolicySchema).and(
            type('unknown').describe(
              "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
            ),
          ),
        }).describe(
          'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
        ),
        Action: "'PutConfigurationSetDeliveryOptions'",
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
    '/#Action=PutConfigurationSetDeliveryOptions',
    describeRoute({
      operationId: 'POST_PutConfigurationSetDeliveryOptions',
      description: 'Adds or updates the delivery options for a configuration set.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(PutConfigurationSetDeliveryOptionsResponseSchema) },
          },
        },
        '480': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetDoesNotExistExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidDeliveryOptionsException',
          content: { 'text/xml': { schema: resolver(InvalidDeliveryOptionsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'PutConfigurationSetDeliveryOptions'", Version: "'2010-12-01'" }),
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
