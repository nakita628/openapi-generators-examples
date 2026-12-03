import { t, type UnwrapSchema } from 'elysia'

export const DeleteinfrastructureconfigurationInfrastructureconfigurationarnModel = {
  DeleteInfrastructureConfigurationQuery: t.Object({
    infrastructureConfigurationArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration/[a-z0-9-_]+$',
    }),
  }),
  DeleteInfrastructureConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DeleteinfrastructureconfigurationInfrastructureconfigurationarnModel = {
  [
    k in keyof typeof DeleteinfrastructureconfigurationInfrastructureconfigurationarnModel
  ]: UnwrapSchema<(typeof DeleteinfrastructureconfigurationInfrastructureconfigurationarnModel)[k]>
}
