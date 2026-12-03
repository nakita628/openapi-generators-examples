import { t, type UnwrapSchema } from 'elysia'
import { DeployTargetSchema } from '../../components/schemas'

export const DeployTargetModel = {
  listDeployTargetsResponse200: t.Object({
    'deploy-targets': t.Optional(t.Array(DeployTargetSchema)),
  }),
  getDeployTargetParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type DeployTargetModel = {
  [k in keyof typeof DeployTargetModel]: UnwrapSchema<(typeof DeployTargetModel)[k]>
}
