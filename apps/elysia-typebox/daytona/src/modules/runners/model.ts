import { t, type UnwrapSchema } from 'elysia'
import { RunnerSchema, RunnerSnapshotDtoSchema } from '../../components/schemas'

export const RunnersModel = {
  listRunnersQuery: t.Object({ regionId: t.Optional(t.String()) }),
  listRunnersHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  listRunnersResponse200: t.Array(RunnerSchema),
  createRunnerHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  getRunnerBySandboxIdParams: t.Object({ sandboxId: t.String() }),
  getRunnersBySnapshotRefQuery: t.Object({ ref: t.String() }),
  getRunnersBySnapshotRefResponse200: t.Array(RunnerSnapshotDtoSchema),
  getRunnerByIdParams: t.Object({ id: t.String() }),
  getRunnerByIdHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  deleteRunnerParams: t.Object({ id: t.String() }),
  deleteRunnerHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  getRunnerFullByIdParams: t.Object({ id: t.String() }),
  updateRunnerSchedulingParams: t.Object({ id: t.String() }),
  updateRunnerSchedulingHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  updateRunnerDrainingParams: t.Object({ id: t.String() }),
  updateRunnerDrainingHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
} as const

export type RunnersModel = {
  [k in keyof typeof RunnersModel]: UnwrapSchema<(typeof RunnersModel)[k]>
}
