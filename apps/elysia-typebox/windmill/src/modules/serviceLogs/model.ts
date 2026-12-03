import { t, type UnwrapSchema } from 'elysia'

export const ServiceLogsModel = {
  listLogFilesQuery: t.Object({
    before: t.Optional(t.Date()),
    after: t.Optional(t.Date()),
    with_error: t.Optional(t.Boolean()),
  }),
  listLogFilesResponse200: t.Array(
    t.Object({
      hostname: t.String(),
      mode: t.String(),
      worker_group: t.Optional(t.String()),
      log_ts: t.Date(),
      file_path: t.String(),
      ok_lines: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      err_lines: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      json_fmt: t.Boolean(),
    }),
  ),
  getLogFileParams: t.Object({ path: t.String() }),
} as const

export type ServiceLogsModel = {
  [k in keyof typeof ServiceLogsModel]: UnwrapSchema<(typeof ServiceLogsModel)[k]>
}
