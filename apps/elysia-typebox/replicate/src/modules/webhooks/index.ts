import { Elysia } from 'elysia'
import { WebhooksModel } from './model'

export const webhooks = new Elysia().get('/webhooks/default/secret', () => { throw new Error('Not implemented') }, {
  response: { 200: WebhooksModel.webhooksDefaultSecretGetResponse200 },
  detail: {
    tags: [],
    summary: 'Get the signing secret for the default webhook',
    description:
      'Get the signing secret for the default webhook endpoint. This is used to verify that webhook requests are coming from Replicate.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/webhooks/default/secret\n```\n\nThe response will be a JSON object with a `key` property:\n\n```json\n{\n  "key": "..."\n}\n```\n',
    operationId: 'webhooks.default.secret.get',
  },
})
