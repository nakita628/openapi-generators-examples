import { t } from 'elysia'

export const GenerateOptionsSchema = t.Object({
  model: t.Optional(t.UnionEnum(['steve', 'slim'], { default: 'steve', deprecated: true })),
  name: t.Optional(t.String({ maxLength: 20 })),
  variant: t.Optional(
    t.UnionEnum(['classic', 'slim'], {
      description: 'Skin variant - automatically determined based on the image if not specified',
      default: undefined,
    }),
  ),
  visibility: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'Visibility of the generated skin. 0 for public, 1 for private',
      default: 0,
    }),
  ),
})

export const PartialSkinInfoSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  name: t.String(),
  time: t.Integer({ maximum: 9007199254740991 }),
  url: t.String(),
})

export const TextureInfoSchema = t.Object({
  signature: t.Optional(t.String()),
  url: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const SkinDataSchema = t.Object({
  texture: t.Optional(TextureInfoSchema),
  uuid: t.Optional(t.String()),
})

export const SkinInfoSchema = t.Object({
  account: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  accountId: t.Optional(t.Integer({ maximum: 9007199254740991, deprecated: true })),
  data: SkinDataSchema,
  duration: t.Optional(t.Number()),
  id: t.Integer({ maximum: 9007199254740991 }),
  idStr: t.Optional(t.String()),
  model: t.UnionEnum(['slim', 'steve', 'unknown'], { deprecated: true, default: undefined }),
  name: t.Optional(t.String()),
  private: t.Optional(t.Boolean()),
  server: t.Optional(t.String()),
  timestamp: t.Optional(t.Number()),
  uuid: t.Optional(t.String()),
  variant: t.Optional(t.UnionEnum(['classic', 'slim'], { default: undefined })),
  views: t.Optional(t.Number()),
})

export const StatsSchema = t.Object({
  delay: t.Optional(t.Number()),
  server: t.Optional(t.String()),
})

export const UserValidationSchema = t.Object({
  name: t.Optional(t.String()),
  uuid: t.Optional(t.String()),
  valid: t.Boolean(),
})
