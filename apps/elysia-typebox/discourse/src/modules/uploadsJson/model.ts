import { t, type UnwrapSchema } from 'elysia'

export const UploadsJsonModel = {
  createUploadBody: t.Form(
    {
      upload_type: t.UnionEnum(
        ['avatar', 'profile_background', 'card_background', 'custom_emoji', 'composer'],
        { default: undefined },
      ),
      user_id: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'required if uploading an avatar' }),
      ),
      synchronous: t.Optional(
        t.BooleanString({ description: 'Use this flag to return an id and url' }),
      ),
      file: t.Optional(t.File()),
    },
    { additionalProperties: false },
  ),
  createUploadResponse200: t.Object(
    {
      id: t.Integer({ maximum: 9007199254740991 }),
      url: t.String(),
      original_filename: t.String(),
      filesize: t.Integer({ maximum: 9007199254740991 }),
      width: t.Integer({ maximum: 9007199254740991 }),
      height: t.Integer({ maximum: 9007199254740991 }),
      thumbnail_width: t.Integer({ maximum: 9007199254740991 }),
      thumbnail_height: t.Integer({ maximum: 9007199254740991 }),
      extension: t.String(),
      short_url: t.String(),
      short_path: t.String(),
      retain_hours: t.Union([t.String(), t.Null()]),
      human_filesize: t.String(),
      dominant_color: t.Optional(t.Union([t.String(), t.Null()])),
      thumbnail: t.Optional(
        t.Union([
          t.Object(
            {
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              upload_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              url: t.Optional(t.String()),
              extension: t.Optional(t.String()),
              width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              filesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            },
            { additionalProperties: false },
          ),
          t.Null(),
        ]),
      ),
      optimized_video: t.Optional(
        t.Union([
          t.Object(
            {
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              upload_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              url: t.Optional(t.String()),
              extension: t.Optional(t.String()),
              filesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              sha1: t.Optional(t.String()),
              original_filename: t.Optional(t.String()),
            },
            { additionalProperties: false },
          ),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type UploadsJsonModel = {
  [k in keyof typeof UploadsJsonModel]: UnwrapSchema<(typeof UploadsJsonModel)[k]>
}
