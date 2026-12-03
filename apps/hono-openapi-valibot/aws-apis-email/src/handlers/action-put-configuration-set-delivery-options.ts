import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ConfigurationSetName: v.string(),
        DeliveryOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TlsPolicy: v.intersect([
                  TlsPolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
            ),
          ),
        ),
        Action: v.literal('PutConfigurationSetDeliveryOptions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        Action: v.literal('PutConfigurationSetDeliveryOptions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
