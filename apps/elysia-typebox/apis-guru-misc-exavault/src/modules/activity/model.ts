import { t, type UnwrapSchema } from 'elysia'

export const ActivityModel = {
  getSessionLogsQuery: t.Object({
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
    ipAddress: t.Optional(t.String()),
    username: t.Optional(t.String()),
    path: t.Optional(t.String()),
    type: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.String({ example: '-date' })),
  }),
  getSessionLogsHeaders: t.Object({
    'ev-api-key': t.String({ example: 'exampleaccount-zwSuWUZ8S38h33qPS8v0s' }),
    'ev-access-token': t.String({
      example: '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
    }),
  }),
  getWebhookLogsQuery: t.Object({
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
    endpointUrl: t.Optional(t.String({ format: 'uri' })),
    event: t.Optional(t.String({ example: 'resources.upload' })),
    statusCode: t.Optional(t.Integer({ maximum: 9007199254740991, example: 200 })),
    resourcePath: t.Optional(t.String({ example: '/Production' })),
    username: t.Optional(t.String({ example: 'exampleuser' })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, example: 100 })),
    sort: t.Optional(t.String()),
  }),
  getWebhookLogsHeaders: t.Object({
    'ev-api-key': t.String({ example: 'exampleaccount-zwSuWUZ8S38h33qPS8v0s' }),
    'ev-access-token': t.String({
      example: '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
    }),
  }),
} as const

export type ActivityModel = {
  [k in keyof typeof ActivityModel]: UnwrapSchema<(typeof ActivityModel)[k]>
}
