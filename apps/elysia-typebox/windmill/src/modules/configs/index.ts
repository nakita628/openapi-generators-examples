import { Elysia, t } from 'elysia'
import {
  AlertSchema,
  AutoscalingDecisionSchema,
  AutoscalingDiagnosticsSchema,
  AutoscalingEventSchema,
  ConfigSchema,
  ConfigsSchema,
  ScriptLangSchema,
} from '../../components/schemas'
import { ConfigsModel } from './model'

export const configs = new Elysia()
  .model({
    Alert: AlertSchema,
    AutoscalingDecision: AutoscalingDecisionSchema,
    AutoscalingDiagnostics: AutoscalingDiagnosticsSchema,
    AutoscalingEvent: AutoscalingEventSchema,
    Config: ConfigSchema,
    Configs: ConfigsSchema,
    ScriptLang: ScriptLangSchema,
  })
  .get('/configs/list_worker_groups', () => { throw new Error('Not implemented') }, {
    response: { 200: ConfigsModel.listWorkerGroupsResponse200 },
    detail: { tags: ['config'], summary: 'list worker groups', operationId: 'listWorkerGroups' },
  })
  .get('/configs/get/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConfigsModel.getConfigParams,
    response: { 200: 'Configs' },
    detail: { tags: ['config'], summary: 'get config', operationId: 'get config' },
  })
  .post('/configs/update/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConfigsModel.updateConfigParams,
    body: ConfigsModel.updateConfigBody,
    response: { 200: t.Void() },
    detail: { tags: ['config'], summary: 'Update config', operationId: 'updateConfig' },
  })
  .delete('/configs/update/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConfigsModel.deleteConfigParams,
    response: { 200: t.Void() },
    detail: { tags: ['config'], summary: 'Delete Config', operationId: 'deleteConfig' },
  })
  .get('/configs/list', () => { throw new Error('Not implemented') }, {
    response: { 200: ConfigsModel.listConfigsResponse200 },
    detail: { tags: ['config'], summary: 'list configs', operationId: 'listConfigs' },
  })
  .get('/configs/list_autoscaling_events/:worker_group', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConfigsModel.listAutoscalingEventsParams,
    query: ConfigsModel.listAutoscalingEventsQuery,
    response: { 200: ConfigsModel.listAutoscalingEventsResponse200 },
    detail: {
      tags: ['config'],
      summary: 'List autoscaling events',
      operationId: 'listAutoscalingEvents',
    },
  })
  .get('/configs/autoscaling_diagnostics/:worker_group', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConfigsModel.getAutoscalingDiagnosticsParams,
    query: ConfigsModel.getAutoscalingDiagnosticsQuery,
    response: { 200: 'AutoscalingDiagnostics' },
    detail: {
      tags: ['config'],
      summary:
        'Get the recorded autoscaling decisions of a worker group, and whether a recording is running',
      operationId: 'getAutoscalingDiagnostics',
    },
  })
  .post('/configs/autoscaling_recording/:worker_group', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConfigsModel.setAutoscalingRecordingParams,
    body: ConfigsModel.setAutoscalingRecordingBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['config'],
      summary: 'Start recording the autoscaling decisions of a worker group for 24 hours, or stop',
      operationId: 'setAutoscalingRecording',
    },
  })
  .post('/configs/test_autoscaling/:worker_group', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConfigsModel.testAutoscalingParams,
    body: ConfigsModel.testAutoscalingBody,
    response: { 200: ConfigsModel.testAutoscalingResponse200 },
    detail: {
      tags: ['config'],
      summary:
        'Run an autoscaling integration once for a worker group, without recording an autoscaling event',
      operationId: 'testAutoscaling',
    },
  })
  .get('/configs/native_kubernetes_autoscaling_healthcheck', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['config'],
      summary: 'Check Kubernetes autoscaling health for a worker group',
      operationId: 'nativeKubernetesAutoscalingHealthcheck',
    },
  })
  .get('/configs/list_available_python_versions', () => { throw new Error('Not implemented') }, {
    response: { 200: ConfigsModel.listAvailablePythonVersionsResponse200 },
    detail: {
      tags: ['config'],
      summary: 'Get currently available python versions provided by UV.',
      operationId: 'listAvailablePythonVersions',
    },
  })
  .get('/configs/list_all_workspace_dependencies', () => { throw new Error('Not implemented') }, {
    response: { 200: ConfigsModel.listAllWorkspaceDependenciesResponse200 },
    detail: {
      tags: ['config'],
      summary: 'list all workspace dependencies',
      operationId: 'listAllWorkspaceDependencies',
    },
  })
  .get('/configs/list_all_dedicated_with_deps', () => { throw new Error('Not implemented') }, {
    response: { 200: ConfigsModel.listAllDedicatedWithDepsResponse200 },
    detail: {
      tags: ['config'],
      summary: 'list all dedicated scripts with their dependencies',
      operationId: 'listAllDedicatedWithDeps',
    },
  })
