import { t, type UnwrapSchema } from 'elysia'
import { WorkerSchema } from '../../components/schemas'

export const TasksModel = {
  tasks_schedules_listQuery: t.Object({
    actor_name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    paused: t.Optional(t.Boolean()),
    rel_obj_content_type__app_label: t.Optional(t.String()),
    rel_obj_content_type__model: t.Optional(t.String()),
    rel_obj_id: t.Optional(t.String()),
    rel_obj_id__isnull: t.Optional(t.Boolean()),
    search: t.Optional(t.String()),
  }),
  tasks_schedules_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  tasks_schedules_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  tasks_schedules_partial_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  tasks_schedules_send_createParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  tasks_tasks_listQuery: t.Object({
    actor_name: t.Optional(t.String()),
    aggregated_status: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'waiting_for_dependencies',
            'queued',
            'consumed',
            'preprocess',
            'running',
            'postprocess',
            'rejected',
            'done',
            'info',
            'warning',
            'error',
          ],
          { default: undefined },
        ),
      ),
    ),
    message_id: t.Optional(t.String({ format: 'uuid' })),
    message_id__in: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    queue_name: t.Optional(t.String()),
    rel_obj_content_type__app_label: t.Optional(t.String()),
    rel_obj_content_type__model: t.Optional(t.String()),
    rel_obj_id: t.Optional(t.String()),
    rel_obj_id__isnull: t.Optional(t.Boolean()),
    search: t.Optional(t.String()),
    state: t.Optional(
      t.UnionEnum(
        [
          'waiting_for_dependencies',
          'queued',
          'consumed',
          'preprocess',
          'running',
          'postprocess',
          'rejected',
          'done',
        ],
        { default: undefined },
      ),
    ),
  }),
  tasks_tasks_retrieveParams: t.Object({ message_id: t.String({ format: 'uuid' }) }),
  tasks_tasks_retry_createParams: t.Object({ message_id: t.String({ format: 'uuid' }) }),
  tasks_workers_listResponse200: t.Array(WorkerSchema),
} as const

export type TasksModel = { [k in keyof typeof TasksModel]: UnwrapSchema<(typeof TasksModel)[k]> }
