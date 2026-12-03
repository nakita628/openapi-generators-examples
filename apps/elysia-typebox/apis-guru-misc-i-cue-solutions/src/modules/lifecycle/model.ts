import { t, type UnwrapSchema } from 'elysia'

export const LifecycleModel = {
  postLifecycleManyToOneHeaders: t.Object({ token: t.Optional(t.String()) }),
  postLifecycleOneToOneHeaders: t.Object({ token: t.Optional(t.String()) }),
} as const

export type LifecycleModel = {
  [k in keyof typeof LifecycleModel]: UnwrapSchema<(typeof LifecycleModel)[k]>
}
