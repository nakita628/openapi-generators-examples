import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  GetWebhookParams: t.Object({ webhookId: t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 }) }),
  GetWebhookHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWebhookParams: t.Object({
    webhookId: t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 }),
  }),
  UpdateWebhookHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWebhookBody: t.Object({
    branchName: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).\\+',
        minLength: 1,
        maxLength: 255,
        description: ' The name for a branch that is part of an Amplify app. ',
      }),
    ),
    description: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 1000,
        description: ' The description for a webhook. ',
      }),
    ),
  }),
  DeleteWebhookParams: t.Object({
    webhookId: t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 }),
  }),
  DeleteWebhookHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
