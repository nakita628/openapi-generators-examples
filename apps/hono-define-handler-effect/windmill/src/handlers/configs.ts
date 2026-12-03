import { Hono } from 'hono'
import {
  getConfigsListWorkerGroupsHandler,
  getConfigsGetNameHandler,
  postConfigsUpdateNameHandler,
  deleteConfigsUpdateNameHandler,
  getConfigsListHandler,
  getConfigsListAutoscalingEventsWorkerGroupHandler,
  getConfigsAutoscalingDiagnosticsWorkerGroupHandler,
  postConfigsAutoscalingRecordingWorkerGroupHandler,
  postConfigsTestAutoscalingWorkerGroupHandler,
  getConfigsNativeKubernetesAutoscalingHealthcheckHandler,
  getConfigsListAvailablePythonVersionsHandler,
  getConfigsListAllWorkspaceDependenciesHandler,
  getConfigsListAllDedicatedWithDepsHandler,
} from '../routes'

export const configsHandler = new Hono()
  .get(
    '/configs/list_worker_groups',
    getConfigsListWorkerGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/configs/get/:name',
    getConfigsGetNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/configs/update/:name',
    postConfigsUpdateNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/configs/update/:name',
    deleteConfigsUpdateNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/configs/list',
    getConfigsListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/configs/list_autoscaling_events/:worker_group',
    getConfigsListAutoscalingEventsWorkerGroupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/configs/autoscaling_diagnostics/:worker_group',
    getConfigsAutoscalingDiagnosticsWorkerGroupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/configs/autoscaling_recording/:worker_group',
    postConfigsAutoscalingRecordingWorkerGroupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/configs/test_autoscaling/:worker_group',
    postConfigsTestAutoscalingWorkerGroupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/configs/native_kubernetes_autoscaling_healthcheck',
    getConfigsNativeKubernetesAutoscalingHealthcheckHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/configs/list_available_python_versions',
    getConfigsListAvailablePythonVersionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/configs/list_all_workspace_dependencies',
    getConfigsListAllWorkspaceDependenciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/configs/list_all_dedicated_with_deps',
    getConfigsListAllDedicatedWithDepsHandler(async (c) => { throw new Error('Not implemented') }),
  )
