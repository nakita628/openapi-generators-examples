import { t, type UnwrapSchema } from 'elysia'

export const VideogameModel = {
  getVideoGameQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getVideoGameSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postVideoGameSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postVideoGameSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Video game title' })),
    releaseDateFrom: t.Optional(
      t.Date({ description: 'Minimal date the video game was first released' }),
    ),
    releaseDateTo: t.Optional(
      t.Date({ description: 'Minimal date the video game was first released' }),
    ),
  }),
} as const

export type VideogameModel = {
  [k in keyof typeof VideogameModel]: UnwrapSchema<(typeof VideogameModel)[k]>
}
