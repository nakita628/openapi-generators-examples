import { t, type UnwrapSchema } from 'elysia'

export const NestedtestModel = {
  putNestedTestBody: t.Object({
    foo: t.Optional(t.String()),
    arr: t.Optional(
      t.Array(t.Array(t.Array(t.Array(t.Array(t.Array(t.Array(t.Array(t.Array(t.String()))))))))),
    ),
    obj: t.Optional(
      t.Object({
        ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
          t.Optional(
            t.Object({
              fooa: t.Optional(
                t.Object({ 'foob:': t.Optional(t.Object({ fooc: t.Optional(t.String()) })) }),
              ),
            }),
          ),
      }),
    ),
  }),
} as const

export type NestedtestModel = {
  [k in keyof typeof NestedtestModel]: UnwrapSchema<(typeof NestedtestModel)[k]>
}
