import { t, type UnwrapSchema } from 'elysia'
import { AllocationListStubSchema } from '../../components/schemas'

export const DeploymentModel = {
  GetDeploymentParams: t.Object({ deploymentID: t.String() }),
  GetDeploymentQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetDeploymentHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  PostDeploymentAllocationHealthParams: t.Object({ deploymentID: t.String() }),
  PostDeploymentAllocationHealthQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostDeploymentAllocationHealthHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  GetDeploymentAllocationsParams: t.Object({ deploymentID: t.String() }),
  GetDeploymentAllocationsQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetDeploymentAllocationsHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetDeploymentAllocationsResponse200: t.Array(AllocationListStubSchema),
  PostDeploymentFailParams: t.Object({ deploymentID: t.String() }),
  PostDeploymentFailQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostDeploymentFailHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  PostDeploymentPauseParams: t.Object({ deploymentID: t.String() }),
  PostDeploymentPauseQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostDeploymentPauseHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  PostDeploymentPromoteParams: t.Object({ deploymentID: t.String() }),
  PostDeploymentPromoteQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostDeploymentPromoteHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  PostDeploymentUnblockParams: t.Object({ deploymentID: t.String() }),
  PostDeploymentUnblockQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostDeploymentUnblockHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
} as const

export type DeploymentModel = {
  [k in keyof typeof DeploymentModel]: UnwrapSchema<(typeof DeploymentModel)[k]>
}
