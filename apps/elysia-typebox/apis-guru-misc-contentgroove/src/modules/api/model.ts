import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiV1ClipsQuery: t.Object({
    filter: t.Optional(t.ObjectString({})),
    page: t.Optional(t.ObjectString({})),
    sort: t.Optional(
      t.UnionEnum(
        [
          'created_at',
          '-created_at',
          'original_created_at',
          '-original_created_at',
          'name',
          '-name',
        ],
        { default: undefined },
      ),
    ),
  }),
  postApiV1ClipsBody: t.Object({
    data: t.Object({
      attributes: t.Object({
        end_time: t.Number({ example: 12.3 }),
        media_id: t.String({ example: '9b9a2e82-5b47-4f59-831d-4c239824b983' }),
        name: t.String({ example: 'Example New Clip' }),
        start_time: t.Number({ example: 10.1 }),
      }),
    }),
  }),
  getApiV1ClipsByIdParams: t.Object({ id: t.String() }),
  putApiV1ClipsByIdParams: t.Object({ id: t.String() }),
  putApiV1ClipsByIdBody: t.Object({
    data: t.Object({
      attributes: t.Object({
        end_time: t.Optional(t.Number({ example: 12.3 })),
        name: t.Optional(t.String({ example: 'Example Clip' })),
        start_time: t.Optional(t.Number({ example: 10.1 })),
      }),
    }),
  }),
  deleteApiV1ClipsByIdParams: t.Object({ id: t.String() }),
  getApiV1MediasQuery: t.Object({
    filter: t.Optional(t.ObjectString({})),
    page: t.Optional(t.ObjectString({})),
    sort: t.Optional(
      t.UnionEnum(
        [
          'created_at',
          '-created_at',
          'original_created_at',
          '-original_created_at',
          'name',
          '-name',
        ],
        { default: undefined },
      ),
    ),
  }),
  postApiV1MediasBody: t.Object({
    data: t.Object({
      attributes: t.Object({
        description: t.Optional(t.String({ example: 'Video description' })),
        name: t.Optional(t.String({ example: 'Video name' })),
        source_url: t.Optional(
          t.String({
            example:
              '(required if importing a video from a source url) https://archive.org/download/SF143/SF143_512kb.mp4',
          }),
        ),
        upload_id: t.Optional(
          t.String({
            example:
              '(required if uploading a local file) ey399vjdkdjf0jslcjd0wjc0ujffj3432lo23kk2o22',
          }),
        ),
      }),
    }),
  }),
  getApiV1MediasByIdParams: t.Object({ id: t.String() }),
  putApiV1MediasByIdParams: t.Object({ id: t.String() }),
  putApiV1MediasByIdBody: t.Object({
    data: t.Object({
      attributes: t.Object({
        description: t.Optional(
          t.String({ example: 'Writing by Sam Denby; Research by Sam Denby and Tristan Purdy' }),
        ),
        name: t.Optional(t.String({ example: 'Why Electric Planes are Inevitably Coming' })),
      }),
    }),
  }),
  deleteApiV1MediasByIdParams: t.Object({ id: t.String() }),
  getApiV1Webhook_subscriptionsQuery: t.Object({
    filter: t.Optional(t.ObjectString({})),
    sort: t.Optional(
      t.UnionEnum(
        [
          'created_at',
          '-created_at',
          'original_created_at',
          '-original_created_at',
          'name',
          '-name',
        ],
        { default: undefined },
      ),
    ),
  }),
  postApiV1Webhook_subscriptionsBody: t.Object({
    data: t.Object({
      attributes: t.Object({
        subscribed_events: t.Optional(
          t.Array(t.Unknown(), { example: ['media.processing_finished'] }),
        ),
        url: t.String({ example: 'https://example.com/contentgroove_webhooks/12345' }),
      }),
    }),
  }),
  getApiV1Webhook_subscriptionsByIdParams: t.Object({ id: t.String() }),
  deleteApiV1Webhook_subscriptionsByIdParams: t.Object({ id: t.String() }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
