import { t, type UnwrapSchema } from 'elysia'

export const DebugModel = {
  GetDebugPprofAllProfilesQuery: t.Object({
    cpu: t.Optional(
      t.String({
        format: 'duration',
        externalDocs: {
          description: 'InfluxDB duration',
          url: 'https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration',
        },
      }),
    ),
  }),
  GetDebugPprofAllProfilesHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDebugPprofAllocsQuery: t.Object({
    debug: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    seconds: t.Optional(t.String()),
  }),
  GetDebugPprofAllocsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDebugPprofBlockQuery: t.Object({
    debug: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    seconds: t.Optional(t.String()),
  }),
  GetDebugPprofBlockHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDebugPprofCmdlineHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDebugPprofGoroutineQuery: t.Object({
    debug: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    seconds: t.Optional(t.String()),
  }),
  GetDebugPprofGoroutineHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDebugPprofHeapQuery: t.Object({
    debug: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    seconds: t.Optional(t.String()),
    gc: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  GetDebugPprofHeapHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDebugPprofMutexQuery: t.Object({
    debug: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    seconds: t.Optional(t.String()),
  }),
  GetDebugPprofMutexHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDebugPprofProfileQuery: t.Object({ seconds: t.Optional(t.String()) }),
  GetDebugPprofProfileHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDebugPprofThreadCreateQuery: t.Object({
    debug: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    seconds: t.Optional(t.String()),
  }),
  GetDebugPprofThreadCreateHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDebugPprofTraceQuery: t.Object({ seconds: t.Optional(t.String()) }),
  GetDebugPprofTraceHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type DebugModel = { [k in keyof typeof DebugModel]: UnwrapSchema<(typeof DebugModel)[k]> }
