import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema, TagValueSchema, ConnectorConfigProviderSchema } from '../components'

export const clusterRegistrationsHandler = new Hono()
  .delete(
    '/cluster-registrations/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster-registrations',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          pattern: '^[0-9A-Za-z][A-Za-z0-9\\-_]*',
          minLength: 1,
          maxLength: 100,
          description: 'Define a unique name for this cluster for your Region.',
        }),
        connectorConfig: Type.Object(
          {
            roleArn: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'The Amazon Resource Name (ARN) of the role that is authorized to request the connector configuration.',
                }),
              ]),
            ),
            provider: Type.Optional(
              Type.Intersect([
                ConnectorConfigProviderSchema,
                Type.Any({ description: 'The cloud provider for the target cluster to connect.' }),
              ]),
            ),
          },
          { description: 'The configuration sent to a cluster for configuration.' },
        ),
        clientRequestToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
