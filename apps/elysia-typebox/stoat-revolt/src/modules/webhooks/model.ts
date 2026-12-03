import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  webhook_delete_message_webhook_delete_messageParams: t.Object({
    webhook_id: t.String(),
    token: t.String(),
    message_id: t.String(),
  }),
  webhook_edit_message_webhook_edit_messageParams: t.Object({
    webhook_id: t.String(),
    token: t.String(),
    message_id: t.String(),
  }),
  webhook_fetch_token_webhook_fetch_tokenParams: t.Object({
    webhook_id: t.String(),
    token: t.String(),
  }),
  webhook_execute_webhook_executeParams: t.Object({ webhook_id: t.String(), token: t.String() }),
  webhook_execute_webhook_executeHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  webhook_delete_token_webhook_delete_tokenParams: t.Object({
    webhook_id: t.String(),
    token: t.String(),
  }),
  webhook_edit_token_webhook_edit_tokenParams: t.Object({
    webhook_id: t.String(),
    token: t.String(),
  }),
  webhook_fetch_webhook_fetchParams: t.Object({ webhook_id: t.String() }),
  webhook_delete_webhook_deleteParams: t.Object({ webhook_id: t.String() }),
  webhook_delete_webhook_deleteHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  webhook_edit_webhook_editParams: t.Object({ webhook_id: t.String() }),
  webhook_execute_github_webhook_execute_githubParams: t.Object({
    webhook_id: t.String(),
    token: t.String(),
  }),
  webhook_execute_github_webhook_execute_githubHeaders: t.Object({ 'x-github-event': t.Unknown() }),
  webhook_execute_github_webhook_execute_githubBody: t.String(),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
