import { t, type UnwrapSchema } from 'elysia'
import { AutoscalingEventSchema, ConfigSchema, ScriptLangSchema } from '../../components/schemas'

export const ConfigsModel = {
  listWorkerGroupsResponse200: t.Array(t.Object({ name: t.String(), config: t.Unknown() })),
  getConfigParams: t.Object({ name: t.String() }),
  updateConfigParams: t.Object({ name: t.String() }),
  updateConfigBody: t.Unknown(),
  deleteConfigParams: t.Object({ name: t.String() }),
  listConfigsResponse200: t.Array(ConfigSchema),
  listAutoscalingEventsParams: t.Object({ worker_group: t.String() }),
  listAutoscalingEventsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listAutoscalingEventsResponse200: t.Array(AutoscalingEventSchema),
  getAutoscalingDiagnosticsParams: t.Object({ worker_group: t.String() }),
  getAutoscalingDiagnosticsQuery: t.Object({ include_decisions: t.Optional(t.Boolean()) }),
  setAutoscalingRecordingParams: t.Object({ worker_group: t.String() }),
  setAutoscalingRecordingBody: t.Object({ record: t.Boolean() }),
  testAutoscalingParams: t.Object({ worker_group: t.String() }),
  testAutoscalingBody: t.Object({
    desired_workers: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    integration: t.Object(
      {
        type: t.UnionEnum(['script', 'kubernetes', 'dryrun'], { default: undefined }),
        path: t.Optional(t.String()),
        tag: t.Optional(t.String()),
      },
      { description: "The integration to run, as in the worker group's autoscaling config" },
    ),
  }),
  testAutoscalingResponse200: t.Object({ job_id: t.Optional(t.Union([t.String(), t.Null()])) }),
  listAvailablePythonVersionsResponse200: t.Array(t.String()),
  listAllWorkspaceDependenciesResponse200: t.Array(
    t.Object({
      workspace_id: t.String(),
      name: t.Optional(t.String()),
      language: ScriptLangSchema,
    }),
  ),
  listAllDedicatedWithDepsResponse200: t.Array(
    t.Object({
      workspace_id: t.String(),
      path: t.String(),
      language: ScriptLangSchema,
      workspace_dep_names: t.Array(t.String()),
    }),
  ),
} as const

export type ConfigsModel = {
  [k in keyof typeof ConfigsModel]: UnwrapSchema<(typeof ConfigsModel)[k]>
}
