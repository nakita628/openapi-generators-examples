import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutoscalingDiagnosticsSchema,
  AutoscalingEventSchema,
  ConfigSchema,
  ConfigsSchema,
  ScriptLangSchema,
} from '../components'

const t = initTRPC.create()

export const configsRouter = t.router({
  getConfigsListWorkerGroups: t.procedure
    .output(type(type({ name: 'string', config: 'unknown' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsGetName: t.procedure
    .input(type({ name: 'string' }))
    .output(ConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsUpdateName: t.procedure
    .input(type({ name: 'string', body: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConfigsUpdateName: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsList: t.procedure.output(type(ConfigSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsListAutoscalingEventsWorkerGroup: t.procedure
    .input(
      type({ worker_group: 'string', 'page?': 'number.integer', 'per_page?': 'number.integer' }),
    )
    .output(type(AutoscalingEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsAutoscalingDiagnosticsWorkerGroup: t.procedure
    .input(type({ worker_group: 'string', 'include_decisions?': 'boolean' }))
    .output(AutoscalingDiagnosticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsAutoscalingRecordingWorkerGroup: t.procedure
    .input(type({ worker_group: 'string', record: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsTestAutoscalingWorkerGroup: t.procedure
    .input(
      type({
        worker_group: 'string',
        desired_workers: 'number.integer >= 0',
        integration: type({
          type: "'script' | 'kubernetes' | 'dryrun'",
          'path?': 'string',
          'tag?': 'string',
        }).describe("The integration to run, as in the worker group's autoscaling config"),
      }),
    )
    .output(type({ 'job_id?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsNativeKubernetesAutoscalingHealthcheck: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsListAvailablePythonVersions: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsListAllWorkspaceDependencies: t.procedure
    .output(
      type(type({ workspace_id: 'string', 'name?': 'string', language: ScriptLangSchema })).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsListAllDedicatedWithDeps: t.procedure
    .output(
      type(
        type({
          workspace_id: 'string',
          path: 'string',
          language: ScriptLangSchema,
          workspace_dep_names: 'string[]',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
