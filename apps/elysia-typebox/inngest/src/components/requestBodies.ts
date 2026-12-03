import { t } from 'elysia'

export const CreateOrUpdateWebhookRequestBodySchema = t.Object({
  data: t.Optional(
    t.Object({
      id: t.Optional(
        t.String({ format: 'uuid', description: 'Unique identifier of the webhook endpoint' }),
      ),
      name: t.Optional(t.String({ description: 'A custom descripter for the webhook endpoint' })),
      url: t.Optional(t.String({ format: 'url', description: 'Unique URL endpoint' })),
      transform: t.Optional(
        t.String({
          description:
            'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
        }),
      ),
    }),
  ),
})
