import { t, type UnwrapSchema } from 'elysia'
import { ExternalEventEntitySchema } from '../../components/schemas'

export const ExternalEventsModel = {
  GetExternalEventsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
  }),
  GetExternalEventsResponse200: t.Array(ExternalEventEntitySchema),
  PostExternalEventsBody: t.Form({
    body: t.String({ example: 'example', description: 'Event body' }),
    status: t.UnionEnum(['success', 'failure', 'partial_failure', 'in_progress', 'skipped'], {
      example: 'example',
      description: 'Status of event.',
      default: undefined,
    }),
  }),
  GetExternalEventsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type ExternalEventsModel = {
  [k in keyof typeof ExternalEventsModel]: UnwrapSchema<(typeof ExternalEventsModel)[k]>
}
