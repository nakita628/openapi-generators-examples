import { t, type UnwrapSchema } from 'elysia'

export const HookEventsModel = {
  list_hook_events_for_resourceParams: t.Object({
    subject_type: t.UnionEnum(['repository', 'workspace'], { default: undefined }),
  }),
} as const

export type HookEventsModel = {
  [k in keyof typeof HookEventsModel]: UnwrapSchema<(typeof HookEventsModel)[k]>
}
