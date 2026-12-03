import { t, type UnwrapSchema } from 'elysia'
import { DeployKeySchema } from '../../components/schemas'

export const DeployKeysModel = {
  listDeployKeysResponse200: t.Array(DeployKeySchema),
  getDeployKeyParams: t.Object({ key_id: t.String() }),
  deleteDeployKeyParams: t.Object({ key_id: t.String() }),
} as const

export type DeployKeysModel = {
  [k in keyof typeof DeployKeysModel]: UnwrapSchema<(typeof DeployKeysModel)[k]>
}
