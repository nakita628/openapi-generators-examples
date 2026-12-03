import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ClearDagRunSchema,
  ClearTaskInstancesSchema,
  DAGSchema,
  DAGRunSchema,
  ListDagRunsFormSchema,
  ListTaskInstanceFormSchema,
  SetDagRunNoteSchema,
  SetTaskInstanceNoteSchema,
  UpdateDagRunStateSchema,
  UpdateTaskInstanceSchema,
  UpdateTaskInstancesStateSchema,
} from '../components'

export const dagsHandler = new Hono()
  .get(
    '/dags',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags',
    tbValidator(
      'query',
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
    tbValidator('json', DAGSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/dags/:dag_id', tbValidator('param', Type.Object({ dag_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/dags/:dag_id', tbValidator('param', Type.Object({ dag_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/dags/:dag_id',
    tbValidator('param', Type.Object({ dag_id: Type.String() })),
    tbValidator('query', Type.Object({ update_mask: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', DAGSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dags/:dag_id/clearTaskInstances',
    tbValidator('param', Type.Object({ dag_id: Type.String() })),
    tbValidator('json', ClearTaskInstancesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns',
    tbValidator('param', Type.Object({ dag_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dags/:dag_id/dagRuns',
    tbValidator('param', Type.Object({ dag_id: Type.String() })),
    tbValidator('json', DAGRunSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id',
    tbValidator('param', Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dags/:dag_id/dagRuns/:dag_run_id',
    tbValidator('param', Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id',
    tbValidator('param', Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    tbValidator('json', UpdateDagRunStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dags/:dag_id/dagRuns/:dag_run_id/clear',
    tbValidator('param', Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    tbValidator('json', ClearDagRunSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/setNote',
    tbValidator('param', Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    tbValidator('json', SetDagRunNoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances',
    tbValidator('param', Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    tbValidator(
      'param',
      Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    tbValidator(
      'param',
      Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
    ),
    tbValidator('json', UpdateTaskInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/links',
    tbValidator(
      'param',
      Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/listMapped',
    tbValidator(
      'param',
      Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/logs/:task_try_number',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/setNote',
    tbValidator(
      'param',
      Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
    ),
    tbValidator('json', SetTaskInstanceNoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries',
    tbValidator(
      'param',
      Type.Object({ dag_id: Type.String(), dag_run_id: Type.String(), task_id: Type.String() }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    tbValidator(
      'param',
      Type.Object({
        dag_id: Type.String(),
        dag_run_id: Type.String(),
        task_id: Type.String(),
        xcom_key: Type.String(),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    tbValidator(
      'param',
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
    tbValidator('json', UpdateTaskInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/setNote',
    tbValidator(
      'param',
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
    tbValidator('json', SetTaskInstanceNoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/dagRuns/:dag_run_id/upstreamDatasetEvents',
    tbValidator('param', Type.Object({ dag_id: Type.String(), dag_run_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/details',
    tbValidator('param', Type.Object({ dag_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/tasks',
    tbValidator('param', Type.Object({ dag_id: Type.String() })),
    tbValidator('query', Type.Object({ order_by: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dags/:dag_id/tasks/:task_id',
    tbValidator('param', Type.Object({ dag_id: Type.String(), task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dags/:dag_id/updateTaskInstancesState',
    tbValidator('param', Type.Object({ dag_id: Type.String() })),
    tbValidator('json', UpdateTaskInstancesStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dags/~/dagRuns/list', tbValidator('json', ListDagRunsFormSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/dags/~/dagRuns/~/taskInstances/list',
    tbValidator('json', ListTaskInstanceFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
