import { Hono } from 'hono'
import {
  getDagsHandler,
  patchDagsHandler,
  getDagsDagIdHandler,
  deleteDagsDagIdHandler,
  patchDagsDagIdHandler,
  postDagsDagIdClearTaskInstancesHandler,
  getDagsDagIdDagRunsHandler,
  postDagsDagIdDagRunsHandler,
  getDagsDagIdDagRunsDagRunIdHandler,
  deleteDagsDagIdDagRunsDagRunIdHandler,
  patchDagsDagIdDagRunsDagRunIdHandler,
  postDagsDagIdDagRunsDagRunIdClearHandler,
  patchDagsDagIdDagRunsDagRunIdSetNoteHandler,
  getDagsDagIdDagRunsDagRunIdTaskInstancesHandler,
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler,
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler,
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksHandler,
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedHandler,
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberHandler,
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNoteHandler,
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler,
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler,
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler,
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler,
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNoteHandler,
  getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsHandler,
  getDagsDagIdDetailsHandler,
  getDagsDagIdTasksHandler,
  getDagsDagIdTasksTaskIdHandler,
  postDagsDagIdUpdateTaskInstancesStateHandler,
  postDagsDagRunsListHandler,
  postDagsDagRunsTaskInstancesListHandler,
} from '../routes'

export const dagsHandler = new Hono()
  .get(
    '/dags',
    getDagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dags',
    patchDagsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dags/:dag_id',
    getDagsDagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dags/:dag_id',
    deleteDagsDagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dags/:dag_id',
    patchDagsDagIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dags/:dag_id/clearTaskInstances',
    postDagsDagIdClearTaskInstancesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dags/:dag_id/dagRuns',
    getDagsDagIdDagRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dags/:dag_id/dagRuns',
    postDagsDagIdDagRunsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id',
    getDagsDagIdDagRunsDagRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dags/:dag_id/dagRuns/:dag_run_id',
    deleteDagsDagIdDagRunsDagRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id',
    patchDagsDagIdDagRunsDagRunIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dags/:dag_id/dagRuns/:dag_run_id/clear',
    postDagsDagIdDagRunsDagRunIdClearHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/setNote',
    patchDagsDagIdDagRunsDagRunIdSetNoteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances',
    getDagsDagIdDagRunsDagRunIdTaskInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/links',
    getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/listMapped',
    getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/logs/:task_try_number',
    getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/setNote',
    patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNoteHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries',
    getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/setNote',
    patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNoteHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/upstreamDatasetEvents',
    getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dags/:dag_id/details',
    getDagsDagIdDetailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dags/:dag_id/tasks',
    getDagsDagIdTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dags/:dag_id/tasks/:task_id',
    getDagsDagIdTasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dags/:dag_id/updateTaskInstancesState',
    postDagsDagIdUpdateTaskInstancesStateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dags/~/dagRuns/list',
    postDagsDagRunsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dags/~/dagRuns/~/taskInstances/list',
    postDagsDagRunsTaskInstancesListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
