import { t, type UnwrapSchema } from 'elysia'

export const TaskEventTracksModel = {
  task_event_tracks_listQuery: t.Object({
    assignee: t.Optional(t.String({ format: 'uuid' })),
    assignee__in: t.Optional(t.String()),
    created_at__date: t.Optional(t.Date()),
    created_at__date_or_isnull: t.Optional(t.Date()),
    created_at__gt: t.Optional(t.String()),
    created_at__gt_or_isnull: t.Optional(t.String()),
    created_at__gte: t.Optional(t.String()),
    created_at__gte_or_isnull: t.Optional(t.String()),
    created_at__lt: t.Optional(t.String()),
    created_at__lt_or_isnull: t.Optional(t.String()),
    created_at__lte: t.Optional(t.String()),
    created_at__lte_or_isnull: t.Optional(t.String()),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    event: t.Optional(
      t.UnionEnum(
        [
          'create',
          'assign',
          'unassign',
          'reject',
          'accept',
          'unaccept',
          'transit',
          'activate',
          'complete',
          'fail',
          'cancel',
          'assignee_near',
          'assignee_away',
          'updated',
        ],
        { default: undefined },
      ),
    ),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    from_state: t.Optional(
      t.UnionEnum(
        [
          'unassigned',
          'assigned',
          'accepted',
          'transit',
          'active',
          'completed',
          'failed',
          'cancelled',
          'away',
          'near',
        ],
        { default: undefined },
      ),
    ),
    ordering: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    task: t.Optional(t.String({ format: 'uuid' })),
    task__in: t.Optional(t.String()),
    to_state: t.Optional(
      t.UnionEnum(
        [
          'unassigned',
          'assigned',
          'accepted',
          'transit',
          'active',
          'completed',
          'failed',
          'cancelled',
          'away',
          'near',
        ],
        { default: undefined },
      ),
    ),
    updated_at__date: t.Optional(t.Date()),
    updated_at__date_or_isnull: t.Optional(t.Date()),
    updated_at__gt: t.Optional(t.String()),
    updated_at__gt_or_isnull: t.Optional(t.String()),
    updated_at__gte: t.Optional(t.String()),
    updated_at__gte_or_isnull: t.Optional(t.String()),
    updated_at__lt: t.Optional(t.String()),
    updated_at__lt_or_isnull: t.Optional(t.String()),
    updated_at__lte: t.Optional(t.String()),
    updated_at__lte_or_isnull: t.Optional(t.String()),
    user: t.Optional(t.String({ format: 'uuid' })),
    user__in: t.Optional(t.String()),
  }),
  task_event_tracks_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  task_event_tracks_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type TaskEventTracksModel = {
  [k in keyof typeof TaskEventTracksModel]: UnwrapSchema<(typeof TaskEventTracksModel)[k]>
}
