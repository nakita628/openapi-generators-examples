import { t, type UnwrapSchema } from 'elysia'

export const DownloadModel = {
  downloadVideoFileParams: t.Object({
    videoIdOrUUID: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  downloadVideoFileQuery: t.Object({
    videoFileIds: t.Array(t.Integer({ maximum: 9007199254740991 })),
    videoFileToken: t.Optional(t.String()),
  }),
} as const

export type DownloadModel = {
  [k in keyof typeof DownloadModel]: UnwrapSchema<(typeof DownloadModel)[k]>
}
