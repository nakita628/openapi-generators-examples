import { t, type UnwrapSchema } from 'elysia'
import { AuthProviderSchema, WebhookSchema, WebhookLogSchema } from '../../components/schemas'

export const WebhooksModel = {
  getWebhooksQuery: t.Object({ expand: t.Optional(t.String()) }),
  getWebhooksResponse200: t.Object({
    total: t.Optional(t.Number({ description: 'total number of results' })),
    webhooks: t.Array(WebhookSchema),
  }),
  postWebhooksQuery: t.Object({ expand: t.Optional(t.String()) }),
  postWebhooksBody: t.Form({
    event: t.Optional(t.String({ description: 'The webhook event' })),
    id_auth: t.Optional(
      t.String({ description: 'The webhook authentication process to use (its ID or its name)' }),
    ),
    id_service: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The service ID to associate with the webhook',
      }),
    ),
    id_user: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The user ID to associate with the webhook',
      }),
    ),
    params: t.Optional(
      t.String({
        description: 'The webhook parameters as an object with three keys: type, key and value',
      }),
    ),
    url: t.Optional(t.String({ description: 'The webhook callback url' })),
  }),
  deleteWebhooksQuery: t.Object({ expand: t.Optional(t.String()) }),
  getWebhooksAuthQuery: t.Object({ expand: t.Optional(t.String()) }),
  getWebhooksAuthResponse200: t.Object({
    authproviders: t.Array(AuthProviderSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  postWebhooksAuthQuery: t.Object({ expand: t.Optional(t.String()) }),
  postWebhooksAuthBody: t.Form({
    config: t.Optional(
      t.String({
        description:
          'The authentication process configuration. A dict contains either the certificate',
      }),
    ),
    name: t.String({ description: 'The name of the authentication process to differentiate' }),
    type: t.Integer({
      maximum: 9007199254740991,
      description: 'The type of the authentication process (oauth, certificate, token, etc...)',
    }),
  }),
  deleteWebhooksAuthQuery: t.Object({ expand: t.Optional(t.String()) }),
  putWebhooksAuthById_authParams: t.Object({ id_auth: t.Integer({ maximum: 9007199254740991 }) }),
  putWebhooksAuthById_authQuery: t.Object({ expand: t.Optional(t.String()) }),
  putWebhooksAuthById_authBody: t.Form({
    config: t.Optional(
      t.String({
        description:
          'The authentication process configuration. A dict containt either the certificate',
      }),
    ),
    name: t.String({ description: 'The name of the authentication process to differentiate' }),
    type: t.Integer({
      maximum: 9007199254740991,
      description: 'The type of the authentication process (oauth, certificate, token, etc...)',
    }),
  }),
  postWebhooksAuthById_authParams: t.Object({ id_auth: t.Integer({ maximum: 9007199254740991 }) }),
  postWebhooksAuthById_authQuery: t.Object({ expand: t.Optional(t.String()) }),
  postWebhooksAuthById_authBody: t.Form({
    config: t.Optional(
      t.String({
        description:
          'The authentication process configuration. A dict containing either the certificate',
      }),
    ),
    name: t.String({ description: 'The name of the authentication process to differentiate' }),
    type: t.Integer({
      maximum: 9007199254740991,
      description: 'The type of the authentication process (oauth, certificate, token, etc...)',
    }),
  }),
  deleteWebhooksAuthById_authParams: t.Object({
    id_auth: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteWebhooksAuthById_authQuery: t.Object({ expand: t.Optional(t.String()) }),
  putWebhooksById_webhookParams: t.Object({ id_webhook: t.Integer({ maximum: 9007199254740991 }) }),
  putWebhooksById_webhookQuery: t.Object({ expand: t.Optional(t.String()) }),
  putWebhooksById_webhookBody: t.Form({
    deleted: t.Optional(
      t.String({ description: "a date to delete the webhook or 'null' to enable it" }),
    ),
    event: t.Optional(t.String({ description: 'The webhook event' })),
    id_auth: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The webhook authentication process to use',
      }),
    ),
    id_service: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The service ID to associate with the webhook',
      }),
    ),
    id_user: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The user ID to associate with the webhook',
      }),
    ),
    url: t.Optional(t.String({ description: 'The webhook callback url' })),
  }),
  postWebhooksById_webhookParams: t.Object({
    id_webhook: t.Integer({ maximum: 9007199254740991 }),
  }),
  postWebhooksById_webhookQuery: t.Object({ expand: t.Optional(t.String()) }),
  postWebhooksById_webhookBody: t.Form({
    deleted: t.Optional(
      t.String({ description: "a date to delete the webhook or 'null' to enable it" }),
    ),
    event: t.Optional(t.String({ description: 'The webhook event' })),
    id_auth: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The webhook authentication process to use',
      }),
    ),
    id_service: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The service ID to associate with the webhook',
      }),
    ),
    id_user: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The user ID to associate with the webhook',
      }),
    ),
    url: t.Optional(t.String({ description: 'The webhook callback url' })),
  }),
  deleteWebhooksById_webhookParams: t.Object({
    id_webhook: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteWebhooksById_webhookQuery: t.Object({ expand: t.Optional(t.String()) }),
  getWebhooksById_webhookAdd_to_dataParams: t.Object({
    id_webhook: t.Integer({ maximum: 9007199254740991 }),
  }),
  getWebhooksById_webhookAdd_to_dataQuery: t.Object({ expand: t.Optional(t.String()) }),
  getWebhooksById_webhookAdd_to_dataResponse200: t.Object({
    total: t.Optional(t.Number({ description: 'total number of results' })),
    webhooks: t.Array(WebhookSchema),
  }),
  postWebhooksById_webhookAdd_to_dataParams: t.Object({
    id_webhook: t.Integer({ maximum: 9007199254740991 }),
  }),
  postWebhooksById_webhookAdd_to_dataQuery: t.Object({ expand: t.Optional(t.String()) }),
  deleteWebhooksById_webhookAdd_to_dataParams: t.Object({
    id_webhook: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteWebhooksById_webhookAdd_to_dataQuery: t.Object({ expand: t.Optional(t.String()) }),
  getWebhooksById_webhookAdd_to_dataByKeyParams: t.Object({
    id_webhook: t.Integer({ maximum: 9007199254740991 }),
    key: t.String(),
  }),
  getWebhooksById_webhookAdd_to_dataByKeyQuery: t.Object({ expand: t.Optional(t.String()) }),
  postWebhooksById_webhookAdd_to_dataByKeyParams: t.Object({
    id_webhook: t.Integer({ maximum: 9007199254740991 }),
    key: t.String(),
  }),
  postWebhooksById_webhookAdd_to_dataByKeyQuery: t.Object({ expand: t.Optional(t.String()) }),
  deleteWebhooksById_webhookAdd_to_dataByKeyParams: t.Object({
    id_webhook: t.Integer({ maximum: 9007199254740991 }),
    key: t.String(),
  }),
  deleteWebhooksById_webhookAdd_to_dataByKeyQuery: t.Object({ expand: t.Optional(t.String()) }),
  getWebhooksById_webhookLogsParams: t.Object({
    id_webhook: t.Integer({ maximum: 9007199254740991 }),
  }),
  getWebhooksById_webhookLogsQuery: t.Object({
    id_user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_date: t.Optional(t.Date()),
    max_date: t.Optional(t.Date()),
    expand: t.Optional(t.String()),
  }),
  getWebhooksById_webhookLogsResponse200: t.Object({
    total: t.Optional(t.Number({ description: 'total number of results' })),
    webhooklogs: t.Array(WebhookLogSchema),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
