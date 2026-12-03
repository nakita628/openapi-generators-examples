import { t, type UnwrapSchema } from 'elysia'

export const LogsModel = {
  logs_logs__service__getParams: t.Object({
    service: t.UnionEnum(['frigate', 'nginx', 'go2rtc'], { title: 'Service', default: undefined }),
  }),
  logs_logs__service__getQuery: t.Object({
    download: t.Optional(t.Union([t.String(), t.Null()], { title: 'Download' })),
    stream: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Stream', default: false })),
    start: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Start', default: 0 }),
    ),
    end: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'End' }),
    ),
  }),
  logs_logs__service__getResponse200: t.Unknown(),
} as const

export type LogsModel = { [k in keyof typeof LogsModel]: UnwrapSchema<(typeof LogsModel)[k]> }
