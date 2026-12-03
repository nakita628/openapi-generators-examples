import { t, type UnwrapSchema } from 'elysia'

export const PlansModel = {
  findPlansQuery: t.Object({
    categories: t.Optional(
      t.Array(
        t.UnionEnum(['compute', 'storage', 'vmce', 'legacy_gen', 'current_gen'], {
          example: 'compute',
          default: undefined,
        }),
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['standard', 'workload_optimized', 'custom'], {
        example: 'standard',
        default: undefined,
      }),
    ),
    slug: t.Optional(t.String({ example: 'c3.small.x86' })),
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
} as const

export type PlansModel = { [k in keyof typeof PlansModel]: UnwrapSchema<(typeof PlansModel)[k]> }
