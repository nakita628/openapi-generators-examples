import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  getWebhooksHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  createWebhookHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  getWebhookParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  getWebhookHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  deleteWebhookParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  deleteWebhookHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  updateWebhookParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  updateWebhookHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  rotateWebhookSigningSecretParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  rotateWebhookSigningSecretHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  getFailedWebhookEventsParams: t.Object({ webhook_id: t.String({ format: 'uuid' }) }),
  getFailedWebhookEventsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    created_before: t.Optional(t.String({ default: 'the date-time at which the request is made' })),
  }),
  getFailedWebhookEventsHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
