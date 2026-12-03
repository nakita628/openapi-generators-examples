import { t, type UnwrapSchema } from 'elysia'

export const UserimageModel = {
  GetUserImageQuery: t.Object({
    userId: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    format: t.Optional(
      t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp', 'Svg'], {
        description: 'Enum ImageOutputFormat.',
        default: undefined,
      }),
    ),
  }),
  PostUserImageQuery: t.Object({ userId: t.Optional(t.String({ format: 'uuid' })) }),
  DeleteUserImageQuery: t.Object({ userId: t.Optional(t.String({ format: 'uuid' })) }),
  HeadUserImageQuery: t.Object({
    userId: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    format: t.Optional(
      t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp', 'Svg'], {
        description: 'Enum ImageOutputFormat.',
        default: undefined,
      }),
    ),
  }),
} as const

export type UserimageModel = {
  [k in keyof typeof UserimageModel]: UnwrapSchema<(typeof UserimageModel)[k]>
}
