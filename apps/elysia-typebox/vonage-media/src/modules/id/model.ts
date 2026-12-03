import { t, type UnwrapSchema } from 'elysia'

export const IdModel = {
  updateAMediaItemBody: t.Form({
    description: t.Optional(
      t.String({
        example: 'This is a very important recording. Do not delete.',
        description: 'A description of the media file.',
      }),
    ),
    max_downloads_allowed: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description:
          'The maximum number of times the file may be downloaded. Unlimited when not provided.',
      }),
    ),
    metadata_primary: t.Optional(
      t.String({
        example: 'foo,bar',
        description: 'A string containing metadata about the media file.',
      }),
    ),
    metadata_secondary: t.Optional(
      t.String({
        example: '123',
        description: 'A string containing further metadata about the media file.',
      }),
    ),
    mime_type: t.Optional(
      t.String({ example: 'audio/vnd.wave', description: 'The MIME type of the media file.' }),
    ),
    public: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Whether the item is publicly available without authentication.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Very important recording',
        description: 'A string containing a title for the media file.',
      }),
    ),
  }),
} as const

export type IdModel = { [k in keyof typeof IdModel]: UnwrapSchema<(typeof IdModel)[k]> }
