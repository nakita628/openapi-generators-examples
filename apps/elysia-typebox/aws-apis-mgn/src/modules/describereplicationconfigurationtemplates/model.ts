import { t, type UnwrapSchema } from 'elysia'
import { ReplicationConfigurationTemplateIDSchema } from '../../components/schemas'

export const DescribereplicationconfigurationtemplatesModel = {
  DescribeReplicationConfigurationTemplatesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeReplicationConfigurationTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeReplicationConfigurationTemplatesBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Request to describe Replication Configuration template by max results.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description: 'Request to describe Replication Configuration template by next token.',
      }),
    ),
    replicationConfigurationTemplateIDs: t.Optional(
      t.Array(ReplicationConfigurationTemplateIDSchema, {
        minItems: 0,
        maxItems: 200,
        description: 'Request to describe Replication Configuration template by template IDs.',
      }),
    ),
  }),
} as const

export type DescribereplicationconfigurationtemplatesModel = {
  [k in keyof typeof DescribereplicationconfigurationtemplatesModel]: UnwrapSchema<
    (typeof DescribereplicationconfigurationtemplatesModel)[k]
  >
}
