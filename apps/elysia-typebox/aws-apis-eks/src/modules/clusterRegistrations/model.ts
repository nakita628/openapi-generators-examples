import { t, type UnwrapSchema } from 'elysia'
import {
  ConnectorConfigProviderSchema,
  StringSchema,
  TagValueSchema,
} from '../../components/schemas'

export const ClusterRegistrationsModel = {
  DeregisterClusterParams: t.Object({ name: t.String() }),
  DeregisterClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterClusterBody: t.Object({
    name: t.String({
      pattern: '^[0-9A-Za-z][A-Za-z0-9\\-_]*',
      minLength: 1,
      maxLength: 100,
      description: 'Define a unique name for this cluster for your Region.',
    }),
    connectorConfig: t.Object(
      {
        roleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        provider: t.Optional(t.Intersect([ConnectorConfigProviderSchema, t.Unknown()])),
      },
      { description: 'The configuration sent to a cluster for configuration.' },
    ),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
      }),
    ),
  }),
} as const

export type ClusterRegistrationsModel = {
  [k in keyof typeof ClusterRegistrationsModel]: UnwrapSchema<(typeof ClusterRegistrationsModel)[k]>
}
