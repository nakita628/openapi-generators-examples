import { t, type UnwrapSchema } from 'elysia'

export const SoundtrackModel = {
  getSoundtrackQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getSoundtrackSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postSoundtrackSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postSoundtrackSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Soundtrack title' })),
    releaseDateFrom: t.Optional(t.Date({ description: 'Minimal release date' })),
    releaseDateTo: t.Optional(t.Date({ description: 'Maximal release date' })),
    lengthFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal length, in seconds',
      }),
    ),
    lengthTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal length, in seconds',
      }),
    ),
  }),
} as const

export type SoundtrackModel = {
  [k in keyof typeof SoundtrackModel]: UnwrapSchema<(typeof SoundtrackModel)[k]>
}
