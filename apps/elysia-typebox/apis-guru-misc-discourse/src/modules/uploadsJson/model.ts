import { t, type UnwrapSchema } from 'elysia'

export const UploadsJsonModel = {
  createUploadBody: t.Form(
    {
      file: t.Optional(t.Unknown()),
      synchronous: t.Optional(
        t.BooleanString({ description: 'Use this flag to return an id and url' }),
      ),
      type: t.UnionEnum(
        ['avatar', 'profile_background', 'card_background', 'custom_emoji', 'composer'],
        { default: undefined },
      ),
      user_id: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'required if uploading an avatar' }),
      ),
    },
    { additionalProperties: false },
  ),
  createUploadResponse200: t.Object(
    {
      dominant_color: t.Optional(t.Union([t.String(), t.Null()])),
      extension: t.String(),
      filesize: t.Integer({ maximum: 9007199254740991 }),
      height: t.Integer({ maximum: 9007199254740991 }),
      human_filesize: t.String(),
      id: t.Integer({ maximum: 9007199254740991 }),
      original_filename: t.String(),
      retain_hours: t.Union([t.String(), t.Null()]),
      short_path: t.String(),
      short_url: t.String(),
      thumbnail_height: t.Integer({ maximum: 9007199254740991 }),
      thumbnail_width: t.Integer({ maximum: 9007199254740991 }),
      url: t.String(),
      width: t.Integer({ maximum: 9007199254740991 }),
    },
    { additionalProperties: false },
  ),
} as const

export type UploadsJsonModel = {
  [k in keyof typeof UploadsJsonModel]: UnwrapSchema<(typeof UploadsJsonModel)[k]>
}
