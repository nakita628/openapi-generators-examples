import { t, type UnwrapSchema } from 'elysia'

export const MeModel = {
  GetMeHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetMeResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PutMePasswordHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PutMePasswordCookie: t.Cookie({ 'influxdb-oss-session': t.String() }),
  PutMePasswordResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
} as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
