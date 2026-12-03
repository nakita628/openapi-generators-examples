import { t, type UnwrapSchema } from 'elysia'

export const FlushModel = {
  indicesFlush1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    force: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    wait_if_ongoing: t.Optional(t.Boolean({ default: true })),
  }),
  indicesFlushQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    force: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    wait_if_ongoing: t.Optional(t.Boolean({ default: true })),
  }),
  indicesFlush3Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesFlush3Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    force: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    wait_if_ongoing: t.Optional(t.Boolean({ default: true })),
  }),
  indicesFlush2Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesFlush2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    force: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    wait_if_ongoing: t.Optional(t.Boolean({ default: true })),
  }),
} as const

export type FlushModel = { [k in keyof typeof FlushModel]: UnwrapSchema<(typeof FlushModel)[k]> }
