import { t, type UnwrapSchema } from 'elysia'

export const DeletedistributionconfigurationDistributionconfigurationarnModel = {
  DeleteDistributionConfigurationQuery: t.Object({
    distributionConfigurationArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration/[a-z0-9-_]+$',
    }),
  }),
  DeleteDistributionConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DeletedistributionconfigurationDistributionconfigurationarnModel = {
  [
    k in keyof typeof DeletedistributionconfigurationDistributionconfigurationarnModel
  ]: UnwrapSchema<(typeof DeletedistributionconfigurationDistributionconfigurationarnModel)[k]>
}
