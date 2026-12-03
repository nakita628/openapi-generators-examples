import { t, type UnwrapSchema } from 'elysia'

export const SosModel = {
  getSosPresignedUrlParams: t.Object({ bucket: t.String() }),
  getSosPresignedUrlQuery: t.Object({ key: t.Optional(t.String()) }),
  getSosPresignedUrlResponse200: t.Object({ url: t.Optional(t.String()) }),
} as const

export type SosModel = { [k in keyof typeof SosModel]: UnwrapSchema<(typeof SosModel)[k]> }
