import { t, type UnwrapSchema } from 'elysia'

export const UrlInfoModel = {
  URLInfoQuery: t.Object({
    url: t.String(),
    'fetch-content': t.Optional(t.Boolean({ default: false })),
    'ignore-certificate-errors': t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 60 }),
    ),
    retry: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
} as const

export type UrlInfoModel = {
  [k in keyof typeof UrlInfoModel]: UnwrapSchema<(typeof UrlInfoModel)[k]>
}
