import { t, type UnwrapSchema } from 'elysia'
import { DistributionSchema, TagValueSchema } from '../../components/schemas'

export const CreatedistributionconfigurationModel = {
  CreateDistributionConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDistributionConfigurationBody: t.Object({
    name: t.String({
      pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
      description: 'The name of the distribution configuration.',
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
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags of the distribution configuration.',
      }),
    ),
    clientToken: t.String({
      minLength: 1,
      maxLength: 36,
      description: 'The idempotency token of the distribution configuration.',
    }),
  }),
} as const

export type CreatedistributionconfigurationModel = {
  [k in keyof typeof CreatedistributionconfigurationModel]: UnwrapSchema<
    (typeof CreatedistributionconfigurationModel)[k]
  >
}
