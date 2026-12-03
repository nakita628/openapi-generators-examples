import { Elysia, t } from 'elysia'
import {
  BasicDAGRunSchema,
  ClassReferenceSchema,
  ClearDagRunSchema,
  ClearTaskInstancesSchema,
  CollectionInfoSchema,
  ColorSchema,
  CronExpressionSchema,
  DAGSchema,
  DAGCollectionSchema,
  DAGDetailSchema,
  DAGRunSchema,
  DAGRunCollectionSchema,
  DagStateSchema,
  DatasetEventSchema,
  DatasetEventCollectionSchema,
  ErrorSchema,
  ExtraLinkSchema,
  ExtraLinkCollectionSchema,
  JobSchema,
  ListDagRunsFormSchema,
  ListTaskInstanceFormSchema,
  RelativeDeltaSchema,
  SLAMissSchema,
  ScheduleIntervalSchema,
  SetDagRunNoteSchema,
  SetTaskInstanceNoteSchema,
  TagSchema,
  TaskSchema,
  TaskCollectionSchema,
  TaskInstanceSchema,
  TaskInstanceCollectionSchema,
  TaskInstanceReferenceSchema,
  TaskInstanceReferenceCollectionSchema,
  TaskStateSchema,
  TimeDeltaSchema,
  TimezoneSchema,
  TriggerSchema,
  TriggerRuleSchema,
  UpdateDagRunStateSchema,
  UpdateTaskInstanceSchema,
  UpdateTaskInstancesStateSchema,
  WeightRuleSchema,
  XComSchema,
  XComCollectionSchema,
  XComCollectionItemSchema,
} from '../../components/schemas'
import { DagsModel } from './model'

export const dags = new Elysia()
  .model({
    BasicDAGRun: BasicDAGRunSchema,
    ClassReference: ClassReferenceSchema,
    ClearDagRun: ClearDagRunSchema,
    ClearTaskInstances: ClearTaskInstancesSchema,
    CollectionInfo: CollectionInfoSchema,
    Color: ColorSchema,
    CronExpression: CronExpressionSchema,
    DAG: DAGSchema,
    DAGCollection: DAGCollectionSchema,
    DAGDetail: DAGDetailSchema,
    DAGRun: DAGRunSchema,
    DAGRunCollection: DAGRunCollectionSchema,
    DagState: DagStateSchema,
    DatasetEvent: DatasetEventSchema,
    DatasetEventCollection: DatasetEventCollectionSchema,
    Error: ErrorSchema,
    ExtraLink: ExtraLinkSchema,
    ExtraLinkCollection: ExtraLinkCollectionSchema,
    Job: JobSchema,
    ListDagRunsForm: ListDagRunsFormSchema,
    ListTaskInstanceForm: ListTaskInstanceFormSchema,
    RelativeDelta: RelativeDeltaSchema,
    SLAMiss: SLAMissSchema,
    ScheduleInterval: ScheduleIntervalSchema,
    SetDagRunNote: SetDagRunNoteSchema,
    SetTaskInstanceNote: SetTaskInstanceNoteSchema,
    Tag: TagSchema,
    Task: TaskSchema,
    TaskCollection: TaskCollectionSchema,
    TaskInstance: TaskInstanceSchema,
    TaskInstanceCollection: TaskInstanceCollectionSchema,
    TaskInstanceReference: TaskInstanceReferenceSchema,
    TaskInstanceReferenceCollection: TaskInstanceReferenceCollectionSchema,
    TaskState: TaskStateSchema,
    TimeDelta: TimeDeltaSchema,
    Timezone: TimezoneSchema,
    Trigger: TriggerSchema,
    TriggerRule: TriggerRuleSchema,
    UpdateDagRunState: UpdateDagRunStateSchema,
    UpdateTaskInstance: UpdateTaskInstanceSchema,
    UpdateTaskInstancesState: UpdateTaskInstancesStateSchema,
    WeightRule: WeightRuleSchema,
    XCom: XComSchema,
    XComCollection: XComCollectionSchema,
    XComCollectionItem: XComCollectionItemSchema,
  })
  .get('/dags', ({ query }) => { throw new Error('Not implemented') }, {
    query: DagsModel.get_dagsQuery,
    response: { 200: 'DAGCollection', 401: 'Error' },
    detail: {
      tags: ['DAG'],
      summary: 'List DAGs',
      description:
        'List DAGs in the database.\n`dag_id_pattern` can be set to match dags of a specific pattern\n',
      operationId: 'get_dags',
    },
  })
  .patch('/dags', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DagsModel.patch_dagsQuery,
    body: 'DAG',
    response: { 200: 'DAGCollection', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['DAG'],
      summary: 'Update DAGs',
      description:
        'Update DAGs of a given dag_id_pattern using UpdateMask.\nThis endpoint allows specifying `~` as the dag_id_pattern to update all DAGs.\n*New in version 2.3.0*\n',
      operationId: 'patch_dags',
    },
  })
  .get('/dags/:dag_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DagsModel.get_dagParams,
    response: { 200: 'DAG', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['DAG'],
      summary: 'Get basic information about a DAG',
      description:
        'Presents only information available in database (DAGModel).\nIf you need detailed information, consider using GET /dags/{dag_id}/details.\n',
      operationId: 'get_dag',
    },
  })
  .delete('/dags/:dag_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DagsModel.delete_dagParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
    },
    detail: {
      tags: ['DAG'],
      summary: 'Delete a DAG',
      description:
        'Deletes all metadata related to the DAG, including finished DAG Runs and Tasks.\nLogs are not deleted. This action cannot be undone.\n\n*New in version 2.2.0*\n',
      operationId: 'delete_dag',
    },
  })
  .patch('/dags/:dag_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DagsModel.patch_dagParams,
    query: DagsModel.patch_dagQuery,
    body: 'DAG',
    response: { 200: 'DAG', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: { tags: ['DAG'], summary: 'Update a DAG', operationId: 'patch_dag' },
  })
  .post('/dags/:dag_id/clearTaskInstances', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DagsModel.post_clear_task_instancesParams,
    body: 'ClearTaskInstances',
    response: { 200: 'TaskInstanceReferenceCollection', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['DAG'],
      summary: 'Clear a set of task instances',
      description:
        'Clears a set of task instances associated with the DAG for a specified date range.\n',
      operationId: 'post_clear_task_instances',
    },
  })
  .get('/dags/:dag_id/dagRuns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DagsModel.get_dag_runsParams,
    query: DagsModel.get_dag_runsQuery,
    response: { 200: 'DAGRunCollection', 401: 'Error' },
    detail: {
      tags: ['DAGRun'],
      summary: 'List DAG runs',
      description:
        'This endpoint allows specifying `~` as the dag_id to retrieve DAG runs for all DAGs.\n',
      operationId: 'get_dag_runs',
    },
  })
  .post('/dags/:dag_id/dagRuns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DagsModel.post_dag_runParams,
    body: 'DAGRun',
    response: {
      200: 'DAGRun',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
    },
    detail: { tags: ['DAGRun'], summary: 'Trigger a new DAG run', operationId: 'post_dag_run' },
  })
  .get('/dags/:dag_id/dagRuns/:dag_run_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DagsModel.get_dag_runParams,
    response: { 200: 'DAGRun', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: { tags: ['DAGRun'], summary: 'Get a DAG run', operationId: 'get_dag_run' },
  })
  .delete('/dags/:dag_id/dagRuns/:dag_run_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DagsModel.delete_dag_runParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: { tags: ['DAGRun'], summary: 'Delete a DAG run', operationId: 'delete_dag_run' },
  })
  .patch('/dags/:dag_id/dagRuns/:dag_run_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DagsModel.update_dag_run_stateParams,
    body: 'UpdateDagRunState',
    response: { 200: 'DAGRun', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['DAGRun'],
      summary: 'Modify a DAG run',
      description: 'Modify a DAG run.\n\n*New in version 2.2.0*\n',
      operationId: 'update_dag_run_state',
    },
  })
  .post('/dags/:dag_id/dagRuns/:dag_run_id/clear', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DagsModel.clear_dag_runParams,
    body: 'ClearDagRun',
    response: { 200: 'DAGRun', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['DAGRun'],
      summary: 'Clear a DAG run',
      description: 'Clear a DAG run.\n\n*New in version 2.4.0*\n',
      operationId: 'clear_dag_run',
    },
  })
  .patch('/dags/:dag_id/dagRuns/:dag_run_id/setNote', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DagsModel.set_dag_run_noteParams,
    body: 'SetDagRunNote',
    response: { 200: 'DAGRun', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['DAGRun'],
      summary: 'Update the DagRun note.',
      description: 'Update the manual user note of a DagRun.\n\n*New in version 2.5.0*\n',
      operationId: 'set_dag_run_note',
    },
  })
  .get('/dags/:dag_id/dagRuns/:dag_run_id/taskInstances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DagsModel.get_task_instancesParams,
    query: DagsModel.get_task_instancesQuery,
    response: { 200: 'TaskInstanceCollection', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['TaskInstance'],
      summary: 'List task instances',
      description:
        'This endpoint allows specifying `~` as the dag_id, dag_run_id to retrieve DAG runs for all DAGs and DAG runs.\n',
      operationId: 'get_task_instances',
    },
  })
  .get('/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DagsModel.get_task_instanceParams,
    response: { 200: 'TaskInstance', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['TaskInstance'],
      summary: 'Get a task instance',
      operationId: 'get_task_instance',
    },
  })
  .patch('/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DagsModel.patch_task_instanceParams,
    body: 'UpdateTaskInstance',
    response: { 200: 'TaskInstanceReference', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['TaskInstance'],
      summary: 'Updates the state of a task instance',
      description: 'Updates the state for single task instance.\n*New in version 2.5.0*\n',
      operationId: 'patch_task_instance',
    },
  })
  .get('/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/links', ({ params }) => { throw new Error('Not implemented') }, {
    params: DagsModel.get_extra_linksParams,
    response: { 200: 'ExtraLinkCollection', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['TaskInstance'],
      summary: 'List extra links',
      description: 'List extra links for task instance.\n',
      operationId: 'get_extra_links',
    },
  })
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/listMapped',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DagsModel.get_mapped_task_instancesParams,
      query: DagsModel.get_mapped_task_instancesQuery,
      response: { 200: 'TaskInstanceCollection', 401: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['TaskInstance'],
        summary: 'List mapped task instances',
        description: 'Get details of all mapped task instances.\n\n*New in version 2.3.0*\n',
        operationId: 'get_mapped_task_instances',
      },
    },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/logs/:task_try_number',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DagsModel.get_logParams,
      query: DagsModel.get_logQuery,
      response: {
        200: DagsModel.get_logResponse200,
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['TaskInstance'],
        summary: 'Get logs',
        description: 'Get logs for a specific task instance and its try number.',
        operationId: 'get_log',
      },
    },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/setNote',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DagsModel.set_task_instance_noteParams,
      body: 'SetTaskInstanceNote',
      response: { 200: 'TaskInstance', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['TaskInstance'],
        summary: 'Update the TaskInstance note.',
        description:
          'Update the manual user note of a non-mapped Task Instance.\n\n*New in version 2.5.0*\n',
        operationId: 'set_task_instance_note',
      },
    },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DagsModel.get_xcom_entriesParams,
      query: DagsModel.get_xcom_entriesQuery,
      response: { 200: 'XComCollection', 401: 'Error', 403: 'Error' },
      detail: {
        tags: ['XCom'],
        summary: 'List XCom entries',
        description:
          "This endpoint allows specifying `~` as the dag_id, dag_run_id, task_id to retrieve XCOM entries for for all DAGs, DAG runs and task instances. XCom values won't be returned as they can be large. Use this endpoint to get a list of XCom entries and then fetch individual entry to get value.",
        operationId: 'get_xcom_entries',
      },
    },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DagsModel.get_xcom_entryParams,
      query: DagsModel.get_xcom_entryQuery,
      response: { 200: 'XCom', 401: 'Error', 403: 'Error', 404: 'Error' },
      detail: { tags: ['XCom'], summary: 'Get an XCom entry', operationId: 'get_xcom_entry' },
    },
  )
  .get('/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index', ({ params }) => { throw new Error('Not implemented') }, {
    params: DagsModel.get_mapped_task_instanceParams,
    response: { 200: 'TaskInstance', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['TaskInstance'],
      summary: 'Get a mapped task instance',
      description: 'Get details of a mapped task instance.\n\n*New in version 2.3.0*\n',
      operationId: 'get_mapped_task_instance',
    },
  })
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DagsModel.patch_mapped_task_instanceParams,
      body: 'UpdateTaskInstance',
      response: { 200: 'TaskInstanceReference', 401: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['TaskInstance'],
        summary: 'Updates the state of a mapped task instance',
        description: 'Updates the state for single mapped task instance.\n*New in version 2.5.0*\n',
        operationId: 'patch_mapped_task_instance',
      },
    },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/setNote',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DagsModel.set_mapped_task_instance_noteParams,
      body: 'SetTaskInstanceNote',
      response: { 200: 'TaskInstance', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['TaskInstance'],
        summary: 'Update the TaskInstance note.',
        description:
          'Update the manual user note of a mapped Task Instance.\n\n*New in version 2.5.0*\n',
        operationId: 'set_mapped_task_instance_note',
      },
    },
  )
  .get('/dags/:dag_id/dagRuns/:dag_run_id/upstreamDatasetEvents', ({ params }) => { throw new Error('Not implemented') }, {
    params: DagsModel.get_upstream_dataset_eventsParams,
    response: { 200: 'DatasetEventCollection', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['DAGRun', 'Dataset'],
      summary: 'Get dataset events for a DAG run',
      description: 'Get datasets for a dag run.\n\n*New in version 2.4.0*\n',
      operationId: 'get_upstream_dataset_events',
    },
  })
  .get('/dags/:dag_id/details', ({ params }) => { throw new Error('Not implemented') }, {
    params: DagsModel.get_dag_detailsParams,
    response: { 200: 'DAGDetail', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['DAG'],
      summary: 'Get a simplified representation of DAG',
      description:
        'The response contains many DAG attributes, so the response can be large. If possible, consider using GET /dags/{dag_id}.\n',
      operationId: 'get_dag_details',
    },
  })
  .get('/dags/:dag_id/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DagsModel.get_tasksParams,
    query: DagsModel.get_tasksQuery,
    response: { 200: 'TaskCollection', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: { tags: ['DAG'], summary: 'Get tasks for DAG', operationId: 'get_tasks' },
  })
  .get('/dags/:dag_id/tasks/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DagsModel.get_taskParams,
    response: { 200: 'Task', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['DAG'],
      summary: 'Get simplified representation of a task',
      operationId: 'get_task',
    },
  })
  .post('/dags/:dag_id/updateTaskInstancesState', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DagsModel.post_set_task_instances_stateParams,
    body: 'UpdateTaskInstancesState',
    response: { 200: 'TaskInstanceReferenceCollection', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['DAG'],
      summary: 'Set a state of task instances',
      description: 'Updates the state for multiple task instances simultaneously.\n',
      operationId: 'post_set_task_instances_state',
    },
  })
  .post('/dags/~/dagRuns/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListDagRunsForm',
    response: { 200: 'DAGRunCollection', 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['DAGRun'],
      summary: 'List DAG runs (batch)',
      description:
        'This endpoint is a POST to allow filtering across a large number of DAG IDs, where as a GET it would run in to maximum HTTP request URL length limit.\n',
      operationId: 'get_dag_runs_batch',
    },
  })
  .post('/dags/~/dagRuns/~/taskInstances/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListTaskInstanceForm',
    response: { 200: 'TaskInstanceCollection', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['TaskInstance'],
      summary: 'List task instances (batch)',
      description:
        'List task instances from all DAGs and DAG runs.\nThis endpoint is a POST to allow filtering across a large number of DAG IDs, where as a GET it would run in to maximum HTTP request URL length limits.\n',
      operationId: 'get_task_instances_batch',
    },
  })
