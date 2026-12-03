import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClearDagRunSchema,
  ClearTaskInstancesSchema,
  DAGSchema,
  DAGCollectionSchema,
  DAGDetailSchema,
  DAGRunSchema,
  DAGRunCollectionSchema,
  DatasetEventCollectionSchema,
  ExtraLinkCollectionSchema,
  ListDagRunsFormSchema,
  ListTaskInstanceFormSchema,
  SetDagRunNoteSchema,
  SetTaskInstanceNoteSchema,
  TaskSchema,
  TaskCollectionSchema,
  TaskInstanceSchema,
  TaskInstanceCollectionSchema,
  TaskInstanceReferenceSchema,
  TaskInstanceReferenceCollectionSchema,
  UpdateDagRunStateSchema,
  UpdateTaskInstanceSchema,
  UpdateTaskInstancesStateSchema,
  XComSchema,
  XComCollectionSchema,
  AlreadyExistsResponse,
  BadRequestResponse,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const dagsHandler = new Hono()
  .get(
    '/dags',
    describeRoute({
      description:
        'List DAGs in the database.\n`dag_id_pattern` can be set to match dags of a specific pattern\n',
      operationId: 'get_dags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DAGCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
      },
      summary: 'List DAGs',
      tags: ['DAG'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        only_active: z.stringbool().default(true).exactOptional(),
        dag_id_pattern: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags',
    describeRoute({
      description:
        'Update DAGs of a given dag_id_pattern using UpdateMask.\nThis endpoint allows specifying `~` as the dag_id_pattern to update all DAGs.\n*New in version 2.3.0*\n',
      operationId: 'patch_dags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DAGCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update DAGs',
      tags: ['DAG'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        update_mask: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        only_active: z.stringbool().default(true).exactOptional(),
        dag_id_pattern: z.string(),
      }),
    ),
    validator('json', DAGSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id',
    describeRoute({
      description:
        'Presents only information available in database (DAGModel).\nIf you need detailed information, consider using GET /dags/{dag_id}/details.\n',
      operationId: 'get_dag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DAGSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get basic information about a DAG',
      tags: ['DAG'],
    }),
    validator('param', z.object({ dag_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dags/:dag_id',
    describeRoute({
      description:
        'Deletes all metadata related to the DAG, including finished DAG Runs and Tasks.\nLogs are not deleted. This action cannot be undone.\n\n*New in version 2.2.0*\n',
      operationId: 'delete_dag',
      responses: {
        '204': { description: 'Success.' },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
        '409': AlreadyExistsResponse,
      },
      summary: 'Delete a DAG',
      tags: ['DAG'],
    }),
    validator('param', z.object({ dag_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id',
    describeRoute({
      operationId: 'patch_dag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DAGSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a DAG',
      tags: ['DAG'],
    }),
    validator('param', z.object({ dag_id: z.string() })),
    validator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', DAGSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dags/:dag_id/clearTaskInstances',
    describeRoute({
      description:
        'Clears a set of task instances associated with the DAG for a specified date range.\n',
      operationId: 'post_clear_task_instances',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaskInstanceReferenceCollectionSchema) },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Clear a set of task instances',
      tags: ['DAG'],
    }),
    validator('param', z.object({ dag_id: z.string() })),
    validator('json', ClearTaskInstancesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns',
    describeRoute({
      description:
        'This endpoint allows specifying `~` as the dag_id to retrieve DAG runs for all DAGs.\n',
      operationId: 'get_dag_runs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DAGRunCollectionSchema) } },
          description: 'List of DAG runs.',
        },
        '401': UnauthenticatedResponse,
      },
      summary: 'List DAG runs',
      tags: ['DAGRun'],
    }),
    validator('param', z.object({ dag_id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        execution_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        execution_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dags/:dag_id/dagRuns',
    describeRoute({
      operationId: 'post_dag_run',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DAGRunSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
        '409': AlreadyExistsResponse,
      },
      summary: 'Trigger a new DAG run',
      tags: ['DAGRun'],
    }),
    validator('param', z.object({ dag_id: z.string() })),
    validator('json', DAGRunSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id',
    describeRoute({
      operationId: 'get_dag_run',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DAGRunSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a DAG run',
      tags: ['DAGRun'],
    }),
    validator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dags/:dag_id/dagRuns/:dag_run_id',
    describeRoute({
      operationId: 'delete_dag_run',
      responses: {
        '204': { description: 'Success.' },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a DAG run',
      tags: ['DAGRun'],
    }),
    validator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id',
    describeRoute({
      description: 'Modify a DAG run.\n\n*New in version 2.2.0*\n',
      operationId: 'update_dag_run_state',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DAGRunSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Modify a DAG run',
      tags: ['DAGRun'],
    }),
    validator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    validator('json', UpdateDagRunStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dags/:dag_id/dagRuns/:dag_run_id/clear',
    describeRoute({
      description: 'Clear a DAG run.\n\n*New in version 2.4.0*\n',
      operationId: 'clear_dag_run',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DAGRunSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Clear a DAG run',
      tags: ['DAGRun'],
    }),
    validator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    validator('json', ClearDagRunSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/setNote',
    describeRoute({
      description: 'Update the manual user note of a DagRun.\n\n*New in version 2.5.0*\n',
      operationId: 'set_dag_run_note',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DAGRunSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update the DagRun note.',
      tags: ['DAGRun'],
    }),
    validator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    validator('json', SetDagRunNoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances',
    describeRoute({
      description:
        'This endpoint allows specifying `~` as the dag_id, dag_run_id to retrieve DAG runs for all DAGs and DAG runs.\n',
      operationId: 'get_task_instances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskInstanceCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List task instances',
      tags: ['TaskInstance'],
    }),
    validator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    validator(
      'query',
      z.object({
        execution_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        execution_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        duration_gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        duration_lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pool: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queue: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    describeRoute({
      operationId: 'get_task_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskInstanceSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a task instance',
      tags: ['TaskInstance'],
    }),
    validator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    describeRoute({
      description: 'Updates the state for single task instance.\n*New in version 2.5.0*\n',
      operationId: 'patch_task_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskInstanceReferenceSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Updates the state of a task instance',
      tags: ['TaskInstance'],
    }),
    validator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    validator('json', UpdateTaskInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/links',
    describeRoute({
      description: 'List extra links for task instance.\n',
      operationId: 'get_extra_links',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExtraLinkCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'List extra links',
      tags: ['TaskInstance'],
    }),
    validator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/listMapped',
    describeRoute({
      description: 'Get details of all mapped task instances.\n\n*New in version 2.3.0*\n',
      operationId: 'get_mapped_task_instances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskInstanceCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'List mapped task instances',
      tags: ['TaskInstance'],
    }),
    validator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        execution_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        execution_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        duration_gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        duration_lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pool: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queue: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/logs/:task_try_number',
    describeRoute({
      description: 'Get logs for a specific task instance and its try number.',
      operationId: 'get_log',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  content: z.string().exactOptional(),
                  continuation_token: z.string().exactOptional(),
                }),
              ),
            },
            'text/plain': { schema: resolver(z.string()) },
          },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get logs',
      tags: ['TaskInstance'],
    }),
    validator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        task_try_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        full_content: z.stringbool().exactOptional(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/setNote',
    describeRoute({
      description:
        'Update the manual user note of a non-mapped Task Instance.\n\n*New in version 2.5.0*\n',
      operationId: 'set_task_instance_note',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskInstanceSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update the TaskInstance note.',
      tags: ['TaskInstance'],
    }),
    validator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    validator('json', SetTaskInstanceNoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries',
    describeRoute({
      description:
        "This endpoint allows specifying `~` as the dag_id, dag_run_id, task_id to retrieve XCOM entries for for all DAGs, DAG runs and task instances. XCom values won't be returned as they can be large. Use this endpoint to get a list of XCom entries and then fetch individual entry to get value.",
      operationId: 'get_xcom_entries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(XComCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List XCom entries',
      tags: ['XCom'],
    }),
    validator(
      'param',
      z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    describeRoute({
      operationId: 'get_xcom_entry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(XComSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get an XCom entry',
      tags: ['XCom'],
    }),
    validator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        xcom_key: z.string(),
      }),
    ),
    validator('query', z.object({ deserialize: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    describeRoute({
      description: 'Get details of a mapped task instance.\n\n*New in version 2.3.0*\n',
      operationId: 'get_mapped_task_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskInstanceSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a mapped task instance',
      tags: ['TaskInstance'],
    }),
    validator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    describeRoute({
      description: 'Updates the state for single mapped task instance.\n*New in version 2.5.0*\n',
      operationId: 'patch_mapped_task_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskInstanceReferenceSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Updates the state of a mapped task instance',
      tags: ['TaskInstance'],
    }),
    validator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', UpdateTaskInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/setNote',
    describeRoute({
      description:
        'Update the manual user note of a mapped Task Instance.\n\n*New in version 2.5.0*\n',
      operationId: 'set_mapped_task_instance_note',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskInstanceSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update the TaskInstance note.',
      tags: ['TaskInstance'],
    }),
    validator(
      'param',
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', SetTaskInstanceNoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/upstreamDatasetEvents',
    describeRoute({
      description: 'Get datasets for a dag run.\n\n*New in version 2.4.0*\n',
      operationId: 'get_upstream_dataset_events',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetEventCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get dataset events for a DAG run',
      tags: ['DAGRun', 'Dataset'],
    }),
    validator('param', z.object({ dag_id: z.string(), dag_run_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/details',
    describeRoute({
      description:
        'The response contains many DAG attributes, so the response can be large. If possible, consider using GET /dags/{dag_id}.\n',
      operationId: 'get_dag_details',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DAGDetailSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a simplified representation of DAG',
      tags: ['DAG'],
    }),
    validator('param', z.object({ dag_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/tasks',
    describeRoute({
      operationId: 'get_tasks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get tasks for DAG',
      tags: ['DAG'],
    }),
    validator('param', z.object({ dag_id: z.string() })),
    validator('query', z.object({ order_by: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/tasks/:task_id',
    describeRoute({
      operationId: 'get_task',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get simplified representation of a task',
      tags: ['DAG'],
    }),
    validator('param', z.object({ dag_id: z.string(), task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dags/:dag_id/updateTaskInstancesState',
    describeRoute({
      description: 'Updates the state for multiple task instances simultaneously.\n',
      operationId: 'post_set_task_instances_state',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaskInstanceReferenceCollectionSchema) },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Set a state of task instances',
      tags: ['DAG'],
    }),
    validator('param', z.object({ dag_id: z.string() })),
    validator('json', UpdateTaskInstancesStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dags/~/dagRuns/list',
    describeRoute({
      description:
        'This endpoint is a POST to allow filtering across a large number of DAG IDs, where as a GET it would run in to maximum HTTP request URL length limit.\n',
      operationId: 'get_dag_runs_batch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DAGRunCollectionSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List DAG runs (batch)',
      tags: ['DAGRun'],
    }),
    validator('json', ListDagRunsFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dags/~/dagRuns/~/taskInstances/list',
    describeRoute({
      description:
        'List task instances from all DAGs and DAG runs.\nThis endpoint is a POST to allow filtering across a large number of DAG IDs, where as a GET it would run in to maximum HTTP request URL length limits.\n',
      operationId: 'get_task_instances_batch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskInstanceCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'List task instances (batch)',
      tags: ['TaskInstance'],
    }),
    validator('json', ListTaskInstanceFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
