import { t, type UnwrapSchema } from 'elysia'

export const ThumbnailsModel = {
  satellite_thumbnailsParams: t.Object({
    area: t.UnionEnum(['a', 'e', 'g', 'h', 'p', 's', 'w'], { default: undefined }),
  }),
} as const

export type ThumbnailsModel = {
  [k in keyof typeof ThumbnailsModel]: UnwrapSchema<(typeof ThumbnailsModel)[k]>
}
