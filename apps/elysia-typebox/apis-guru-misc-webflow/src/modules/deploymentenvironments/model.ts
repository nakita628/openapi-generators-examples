import { t, type UnwrapSchema } from 'elysia'

export const DeploymentenvironmentsModel = {
  getDeploymentEnvironmentsQuery: t.Object({
    owner: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  getDeploymentEnvironmentsByDeploymentEnvironmentIdParams: t.Object({
    deploymentEnvironmentId: t.String(),
  }),
  optionsDeploymentEnvironmentsByDeploymentEnvironmentIdParams: t.Object({
    deploymentEnvironmentId: t.String(),
  }),
} as const

export type DeploymentenvironmentsModel = {
  [k in keyof typeof DeploymentenvironmentsModel]: UnwrapSchema<
    (typeof DeploymentenvironmentsModel)[k]
  >
}
