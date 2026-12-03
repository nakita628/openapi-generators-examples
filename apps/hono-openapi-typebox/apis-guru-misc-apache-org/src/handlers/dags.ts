import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const dagsHandler = new Hono()
  .get(
    '/dags',
    describeRoute({
      description:
        'List DAGs in the database.\n`dag_id_pattern` can be set to match dags of a specific pattern\n',
      operationId: 'get_dags',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGCollectionSchema)) },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
      },
      summary: 'List DAGs',
      tags: ['DAG'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.String()),
          tags: Type.Optional(Type.Array(Type.String())),
          only_active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dag_id_pattern: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGCollectionSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tags: Type.Optional(Type.Array(Type.String())),
          update_mask: Type.Optional(Type.Array(Type.String())),
          only_active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dag_id_pattern: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DAGSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DAGSchema)) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get basic information about a DAG',
      tags: ['DAG'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id',
    describeRoute({
      operationId: 'patch_dag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DAGSchema)) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a DAG',
      tags: ['DAG'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ update_mask: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator('json', toStandardSchemaV1(DAGSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceReferenceCollectionSchema)),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ClearTaskInstancesSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGRunCollectionSchema)) },
          },
          description: 'List of DAG runs.',
        },
        '401': UnauthenticatedResponse,
      },
      summary: 'List DAG runs',
      tags: ['DAGRun'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          execution_date_gte: Type.Optional(Type.String({ format: 'date-time' })),
          execution_date_lte: Type.Optional(Type.String({ format: 'date-time' })),
          start_date_gte: Type.Optional(Type.String({ format: 'date-time' })),
          start_date_lte: Type.Optional(Type.String({ format: 'date-time' })),
          end_date_gte: Type.Optional(Type.String({ format: 'date-time' })),
          end_date_lte: Type.Optional(Type.String({ format: 'date-time' })),
          state: Type.Optional(Type.Array(Type.String())),
          order_by: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dags/:dag_id/dagRuns',
    describeRoute({
      operationId: 'post_dag_run',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DAGRunSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator('json', toStandardSchemaV1(DAGRunSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id',
    describeRoute({
      operationId: 'get_dag_run',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DAGRunSchema)) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a DAG run',
      tags: ['DAGRun'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id',
    describeRoute({
      description: 'Modify a DAG run.\n\n*New in version 2.2.0*\n',
      operationId: 'update_dag_run_state',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DAGRunSchema)) } },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateDagRunStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dags/:dag_id/dagRuns/:dag_run_id/clear',
    describeRoute({
      description: 'Clear a DAG run.\n\n*New in version 2.4.0*\n',
      operationId: 'clear_dag_run',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DAGRunSchema)) } },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ClearDagRunSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/setNote',
    describeRoute({
      description: 'Update the manual user note of a DagRun.\n\n*New in version 2.5.0*\n',
      operationId: 'set_dag_run_note',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DAGRunSchema)) } },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(SetDagRunNoteSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionSchema)),
            },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List task instances',
      tags: ['TaskInstance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          execution_date_gte: Type.Optional(Type.String({ format: 'date-time' })),
          execution_date_lte: Type.Optional(Type.String({ format: 'date-time' })),
          start_date_gte: Type.Optional(Type.String({ format: 'date-time' })),
          start_date_lte: Type.Optional(Type.String({ format: 'date-time' })),
          end_date_gte: Type.Optional(Type.String({ format: 'date-time' })),
          end_date_lte: Type.Optional(Type.String({ format: 'date-time' })),
          duration_gte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          duration_lte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(Type.Array(Type.String())),
          pool: Type.Optional(Type.Array(Type.String())),
          queue: Type.Optional(Type.Array(Type.String())),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    describeRoute({
      operationId: 'get_task_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaskInstanceSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceReferenceSchema)),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateTaskInstanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/links',
    describeRoute({
      description: 'List extra links for task instance.\n',
      operationId: 'get_extra_links',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExtraLinkCollectionSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionSchema)),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          execution_date_gte: Type.Optional(Type.String({ format: 'date-time' })),
          execution_date_lte: Type.Optional(Type.String({ format: 'date-time' })),
          start_date_gte: Type.Optional(Type.String({ format: 'date-time' })),
          start_date_lte: Type.Optional(Type.String({ format: 'date-time' })),
          end_date_gte: Type.Optional(Type.String({ format: 'date-time' })),
          end_date_lte: Type.Optional(Type.String({ format: 'date-time' })),
          duration_gte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          duration_lte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(Type.Array(Type.String())),
          pool: Type.Optional(Type.Array(Type.String())),
          queue: Type.Optional(Type.Array(Type.String())),
          order_by: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    content: Type.Optional(Type.String()),
                    continuation_token: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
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
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          task_try_number: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          full_content: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          map_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          token: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaskInstanceSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(SetTaskInstanceNoteSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(XComCollectionSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    describeRoute({
      operationId: 'get_xcom_entry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(XComSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          xcom_key: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          deserialize: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    describeRoute({
      description: 'Get details of a mapped task instance.\n\n*New in version 2.3.0*\n',
      operationId: 'get_mapped_task_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaskInstanceSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          map_index: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceReferenceSchema)),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          map_index: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateTaskInstanceSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaskInstanceSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          dag_id: Type.String(),
          dag_run_id: Type.String(),
          task_id: Type.String(),
          map_index: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SetTaskInstanceNoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/upstreamDatasetEvents',
    describeRoute({
      description: 'Get datasets for a dag run.\n\n*New in version 2.4.0*\n',
      operationId: 'get_upstream_dataset_events',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DatasetEventCollectionSchema)),
            },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get dataset events for a DAG run',
      tags: ['DAGRun', 'Dataset'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGDetailSchema)) },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a simplified representation of DAG',
      tags: ['DAG'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/tasks',
    describeRoute({
      operationId: 'get_tasks',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaskCollectionSchema)) },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get tasks for DAG',
      tags: ['DAG'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ order_by: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/tasks/:task_id',
    describeRoute({
      operationId: 'get_task',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaskSchema)) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get simplified representation of a task',
      tags: ['DAG'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dag_id: Type.String(), task_id: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceReferenceCollectionSchema)),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ dag_id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateTaskInstancesStateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DAGRunCollectionSchema)) },
          },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List DAG runs (batch)',
      tags: ['DAGRun'],
    }),
    validator('json', toStandardSchemaV1(ListDagRunsFormSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskInstanceCollectionSchema)),
            },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'List task instances (batch)',
      tags: ['TaskInstance'],
    }),
    validator('json', toStandardSchemaV1(ListTaskInstanceFormSchema)),
    (c) => { throw new Error('Not implemented') },
  )
