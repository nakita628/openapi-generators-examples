import { t, type UnwrapSchema } from 'elysia'
import { PartitionInstanceTypeSchema, UIntValueSchema } from '../../components/schemas'

export const ActionUpdatescalingparametersModel = {
  GET_UpdateScalingParametersQuery: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
    ScalingParameters: t.ObjectString(
      {
        DesiredInstanceType: t.Optional(t.Intersect([PartitionInstanceTypeSchema, t.Unknown()])),
        DesiredReplicationCount: t.Optional(t.Intersect([UIntValueSchema, t.Unknown()])),
        DesiredPartitionCount: t.Optional(t.Intersect([UIntValueSchema, t.Unknown()])),
      },
      {
        description:
          'The desired instance type and desired number of replicas of each index partition.',
      },
    ),
    Action: t.Literal('UpdateScalingParameters'),
    Version: t.Literal('2013-01-01'),
  }),
  GET_UpdateScalingParametersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateScalingParametersQuery: t.Object({
    Action: t.Literal('UpdateScalingParameters'),
    Version: t.Literal('2013-01-01'),
  }),
  POST_UpdateScalingParametersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdatescalingparametersModel = {
  [k in keyof typeof ActionUpdatescalingparametersModel]: UnwrapSchema<
    (typeof ActionUpdatescalingparametersModel)[k]
  >
}
