import { t, type UnwrapSchema } from 'elysia'
import { AutomationRunEntitySchema } from '../../components/schemas'

export const AutomationRunsModel = {
  GetAutomationRunsQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
    automation_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetAutomationRunsResponse200: t.Array(AutomationRunEntitySchema),
  GetAutomationRunsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type AutomationRunsModel = {
  [k in keyof typeof AutomationRunsModel]: UnwrapSchema<(typeof AutomationRunsModel)[k]>
}
