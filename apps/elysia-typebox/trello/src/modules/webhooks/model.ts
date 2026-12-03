import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  postWebhooksQuery: t.Object({
    description: t.Optional(t.String({ minLength: 0, maxLength: 16384 })),
    callbackURL: t.String({ format: 'url' }),
    idModel: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    active: t.Optional(t.Boolean()),
  }),
  getWebhooksIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putWebhooksIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putWebhooksIdQuery: t.Object({
    description: t.Optional(t.String({ minLength: 0, maxLength: 16384 })),
    callbackURL: t.Optional(t.String({ format: 'url' })),
    idModel: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    active: t.Optional(t.Boolean()),
  }),
  deleteWebhooksIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  webhooksidfieldParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    field: t.UnionEnum(
      [
        'active',
        'callbackURL',
        'description',
        'idModel',
        'consecutiveFailures',
        'firstConsecutiveFailDate',
      ],
      { default: undefined },
    ),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
