import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, TagValueSchema, ConnectorConfigProviderSchema } from '../components'

export const clusterRegistrationsHandler = new Hono()
  .delete(
    '/cluster-registrations/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster-registrations',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
          .min(1)
          .max(100)
          .meta({ description: 'Define a unique name for this cluster for your Region.' }),
        connectorConfig: z
          .object({
            roleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the role that is authorized to request the connector configuration.',
                  }),
              )
              .exactOptional(),
            provider: z
              .intersection(
                ConnectorConfigProviderSchema,
                z
                  .any()
                  .meta({ description: 'The cloud provider for the target cluster to connect.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The configuration sent to a cluster for configuration.' }),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
