import { t, type UnwrapSchema } from 'elysia'

export const LoaddataModel = {
  loaddata_from_fileQuery: t.Object({
    'scan-quota': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([0, 1, 2], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    mode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([0, 1, 2], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    'input-file': t.String(),
  }),
  loaddata_from_request_bodyQuery: t.Object({
    'scan-quota': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([0, 1, 2], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    mode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([0, 1, 2], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
} as const

export type LoaddataModel = {
  [k in keyof typeof LoaddataModel]: UnwrapSchema<(typeof LoaddataModel)[k]>
}
