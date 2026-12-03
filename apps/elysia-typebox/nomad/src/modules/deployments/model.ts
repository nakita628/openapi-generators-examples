import { t, type UnwrapSchema } from 'elysia'
import { DeploymentSchema } from '../../components/schemas'

export const DeploymentsModel = {
  GetDeploymentsQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetDeploymentsHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetDeploymentsResponse200: t.Array(DeploymentSchema),
} as const

export type DeploymentsModel = {
  [k in keyof typeof DeploymentsModel]: UnwrapSchema<(typeof DeploymentsModel)[k]>
}
