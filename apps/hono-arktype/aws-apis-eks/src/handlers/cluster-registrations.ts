import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema, TagValueSchema, ConnectorConfigProviderSchema } from '../components'

export const clusterRegistrationsHandler = new Hono()
  .delete(
    '/cluster-registrations/:name',
    sValidator('param', type({ name: 'string' })),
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
    '/cluster-registrations',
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
    sValidator(
      'json',
      type({
        name: type('string')
          .and(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Define a unique name for this cluster for your Region.'),
        connectorConfig: type({
          'roleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the role that is authorized to request the connector configuration.',
            ),
          ),
          'provider?': type(ConnectorConfigProviderSchema).and(
            type('unknown').describe('The cloud provider for the target cluster to connect.'),
          ),
        }).describe('The configuration sent to a cluster for configuration.'),
        'clientRequestToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
