import { t, type UnwrapSchema } from 'elysia'

export const ActionDownloaddblogfileportionModel = {
  GET_DownloadDBLogFilePortionQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    LogFileName: t.String(),
    Marker: t.Optional(t.String()),
    NumberOfLines: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DownloadDBLogFilePortion'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DownloadDBLogFilePortionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DownloadDBLogFilePortionQuery: t.Object({
    NumberOfLines: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DownloadDBLogFilePortion'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DownloadDBLogFilePortionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDownloaddblogfileportionModel = {
  [k in keyof typeof ActionDownloaddblogfileportionModel]: UnwrapSchema<
    (typeof ActionDownloaddblogfileportionModel)[k]
  >
}
