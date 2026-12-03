import { t, type UnwrapSchema } from 'elysia'

export const HookEventsModel = {
  getHook_eventsBySubject_typeParams: t.Object({
    subject_type: t.UnionEnum(['repository', 'workspace'], { default: undefined }),
  }),
} as const

export type HookEventsModel = {
  [k in keyof typeof HookEventsModel]: UnwrapSchema<(typeof HookEventsModel)[k]>
}
