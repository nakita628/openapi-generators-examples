import { t, type UnwrapSchema } from 'elysia'
import { DistributionSchema } from '../../components/schemas'

export const UpdatedistributionconfigurationModel = {
  UpdateDistributionConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDistributionConfigurationBody: t.Object({
    distributionConfigurationArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration/[a-z0-9-_]+$',
      description:
        'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
    }),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'The description of the distribution configuration.',
      }),
    ),
    distributions: t.Array(DistributionSchema, {
      description: 'The distributions of the distribution configuration.',
    }),
    clientToken: t.String({
      minLength: 1,
      maxLength: 36,
      description: 'The idempotency token of the distribution configuration.',
    }),
  }),
} as const

export type UpdatedistributionconfigurationModel = {
  [k in keyof typeof UpdatedistributionconfigurationModel]: UnwrapSchema<
    (typeof UpdatedistributionconfigurationModel)[k]
  >
}
