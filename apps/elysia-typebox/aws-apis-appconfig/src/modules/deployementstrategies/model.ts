import { t, type UnwrapSchema } from 'elysia'

export const DeployementstrategiesModel = {
  DeleteDeploymentStrategyParams: t.Object({
    DeploymentStrategyId: t.String({
      pattern: '(^[a-z0-9]{4,7}$|^AppConfig\\.[A-Za-z0-9]{9,40}$)',
    }),
  }),
  DeleteDeploymentStrategyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DeployementstrategiesModel = {
  [k in keyof typeof DeployementstrategiesModel]: UnwrapSchema<
    (typeof DeployementstrategiesModel)[k]
  >
}
