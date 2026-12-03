import { Elysia, t } from 'elysia'
import {
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  GetWebhookResponseSchema,
  ListWebhookDeliveryLogsResponseSchema,
  ListWebhooksResponseSchema,
  WebhookDeliveryLogResourceSchema,
  WebhookDeliveryStatusEnumSchema,
  WebhookEventCallbackSchema,
  WebhookEventResourceSchema,
  WebhookEventTypeEnumSchema,
  WebhookInputResourceSchema,
  WebhookResourceSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    CreateWebhookRequest: CreateWebhookRequestSchema,
    CreateWebhookResponse: CreateWebhookResponseSchema,
    GetWebhookResponse: GetWebhookResponseSchema,
    ListWebhookDeliveryLogsResponse: ListWebhookDeliveryLogsResponseSchema,
    ListWebhooksResponse: ListWebhooksResponseSchema,
    WebhookDeliveryLogResource: WebhookDeliveryLogResourceSchema,
    WebhookDeliveryStatusEnum: WebhookDeliveryStatusEnumSchema,
    WebhookEventCallback: WebhookEventCallbackSchema,
    WebhookEventResource: WebhookEventResourceSchema,
    WebhookEventTypeEnum: WebhookEventTypeEnumSchema,
    WebhookInputResource: WebhookInputResourceSchema,
    WebhookResource: WebhookResourceSchema,
  })
  .get('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.getWebhooksQuery,
    response: { 200: 'ListWebhooksResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'List webhooks',
      description:
        'Retrieve a list of configured webhooks. The returned list is\n[paginated](#pagination) and can be scrolled by following the `next`\nand `prev` links where present. Results are ordered oldest first to\nnewest last.\n',
      operationId: 'getWebhooks',
    },
  })
  .post('/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWebhookRequest',
    response: { 201: 'CreateWebhookResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create webhook',
      description:
        'Create a new webhook with a given URL. The URL will receive webhook\nevents as JSON-encoded `POST` requests. The URL must respond with a HTTP\n`200` status on success.\n\nThere is currently a limit of 10 webhooks at any given time. Once this\nlimit is reached, existing webhooks will need to be deleted before new\nwebhooks can be created.\n\nEvent delivery is retried with exponential backoff if the URL is\nunreachable or it does not respond with a `200` status. The response\nincludes a `secretKey` attribute, which is used to sign requests sent to\nthe webhook URL. It will not be returned from any other endpoints within\nthe Up API. If the `secretKey` is lost, simply create a new webhook with\nthe same URL, capture its `secretKey` and then delete the original\nwebhook. See [Handling webhook events](#callback_post_webhookURL) for\ndetails on how to process webhook events.\n\nIt is probably a good idea to test the webhook by\n[sending it a `PING` event](#post_webhooks_webhookId_ping) after creating\nit.\n',
      operationId: 'postWebhooks',
      callbacks: {
        Event: {
          '{webhookURL}': {
            post: {
              description:
                'Once you have created a webhook in the Up API, events are sent to the\nwebhook’s configured URL as JSON-encoded `POST` requests. The webhook\nURL must respond with a HTTP `200` status on success.\n\nIt is important that the URL responds in a timely manner. If the URL\ntakes too long to respond (currently 30s), the request will be timed\nout. For this reason it is strongly advised to avoid any heavy\nprocessing before a response has been returned from the URL. A common\nsolution to this problem is to use a message broker such as RabbitMQ\nto do the work asynchronously.\n\nEvent delivery is retried with exponential backoff in the case of any\nnon-`200` response status, if the URL is unreachable, or if the request\nis timed out.\n\nRefer to the `eventType` attribute in order to determine what course of\naction to take when handling the event. The following event types are\ncurrently sent:\n\n**`PING`**\n\nManually triggered by calls to the webhook `ping` endpoint. Used for\ntesting and debugging purposes.\n\n**`TRANSACTION_CREATED`**\n\nTriggered whenever a new transaction is created in Up. This event\nincludes a `transaction` relationship that provides the unique\nidentifier for the transaction and a link to the transaction within the\nUp API. This link should be used to retrieve the complete transaction\ndata.\n\n**`TRANSACTION_SETTLED`**\n\nTriggered whenever a transaction transitions from the `HELD` status to\nthe `SETTLED` status. This event includes a `transaction` relationship\nthat provides the unique identifier for the transaction and a link to\nthe transaction within the Up API. This link should be used to retrieve\nthe complete transaction data.\n\nDue to external factors in banking processes, on rare occasions this\nevent may not be triggered. Separate `TRANSACTION_DELETED` and\n`TRANSACTION_CREATED` events will be received in its place.\n\n**`TRANSACTION_DELETED`**\n\nTriggered whenever a `HELD` transaction is deleted from Up. This\ngenerally occurs for example when a hotel deposit is returned. This\nevent includes a `transaction` relationship that provides the unique\nidentifier for the transaction, however no link is provided to the\ntransaction within the Up API as it no longer exists.\n\n## Securing Webhook Event Handlers\n\nIncoming webhook event requests include a `X-Up-Authenticity-Signature`\nheader, which can be used to verify that the event was sent by Up.\nVerification of the signature requires knowledge of the shared\n`secretKey` that was returned upon creation of the webhook. This key is\nknown only to your application and to Up.\n\nThe verification process involves:\n\n1. Taking the raw, unparsed webhook event request body.\n2. Computing the SHA-256 HMAC signature of the request body, using the\n   shared `secretKey`.\n3. Comparing the computed HMAC signature with the value of the\n   `X-Up-Authenticity-Signature` header.\n\nIf the computed SHA-256 HMAC signature matches the\n`X-Up-Authenticity-Signature` header, the request is valid.\n\nA few language-specific examples follow.\n\n**Ruby**:\n\nThis example uses the Ruby on Rails framework.\n\n```ruby\nrequire \'openssl\'\n\ndef handle_webhook_event\n  received_signature =\n    request.headers[\'X-Up-Authenticity-Signature\']\n\n  signature = OpenSSL::HMAC.hexdigest(\n    \'SHA256\',\n    secret_key,\n    request.raw_post,\n  )\n\n  if Rack::Utils.secure_compare(received_signature, signature)\n    # Process webhook event\n  end\nend\n```\n\n**PHP**:\n\nThis example uses the Laravel framework.\n\n```php\npublic function handleWebhookEvent(Request $request) {\n    $received_signature = $request->header(\n        \'X-Up-Authenticity-Signature\',\n        \'\'\n    );\n    $raw_body = $request->getContent();\n    $signature = hash_hmac(\'sha256\', $raw_body, $this->secretKey);\n\n    if (hash_equals($signature, $received_signature)) {\n        // Process webhook event\n    }\n}\n```\n\n**Go**:\n\nThis example is in plain Go.\n\n```go\nimport (\n    "crypto/hmac"\n    "crypto/sha256"\n    "encoding/hex"\n    "io"\n    "net/http"\n)\n\nfunc handleWebhookEvent(w http.ResponseWriter, r *http.Request) {\n    receivedSignature, _ := hex.DecodeString(\n        r.Header.Get("X-Up-Authenticity-Signature"),\n    )\n\n    mac := hmac.New(sha256.New, secretKey)\n    io.Copy(mac, r.Body)\n    signature := mac.Sum(nil)\n\n    if hmac.Equal(signature, receivedSignature)\n        // Process webhook event\n    }\n}\n```\n\nIf the `secretKey` for a webhook is lost, simply create a new webhook\nwith the same URL, capture the returned `secretKey` and delete the\noriginal webhook.\n',
              parameters: [
                {
                  description:
                    'The SHA-256 HMAC signature of the raw request body, signed using\nthe `secretKey` of the webhook.\n',
                  example: '317c0a8ea81df3f53c1d2aef5dcbf60492d0df557197b2990e71daa4a0693364',
                  in: 'header',
                  name: 'X-Up-Authenticity-Signature',
                  required: false,
                  schema: { type: 'string' },
                },
                {
                  description: 'Automatically added',
                  in: 'path',
                  name: 'webhookURL',
                  required: true,
                  schema: { type: 'string' },
                },
              ],
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/WebhookEventCallback' },
                  },
                },
              },
              responses: { '200': { description: 'Successful Response' } },
              summary: 'Handling webhook events',
              'x-up:example': {
                payload: {
                  data: {
                    attributes: {
                      createdAt: '2022-01-13T14:50:45+11:00',
                      eventType: 'TRANSACTION_CREATED',
                    },
                    id: 'f23aba64-a992-46e3-a6f9-b162d58bc731',
                    relationships: {
                      transaction: {
                        data: { id: '52717f62-f725-4674-94a9-8470decf2c2a', type: 'transactions' },
                        links: {
                          related:
                            'https://api.up.com.au/api/v1/transactions/52717f62-f725-4674-94a9-8470decf2c2a',
                        },
                      },
                      webhook: {
                        data: { id: '8b1744c4-d65c-4d9e-9ab5-3b50512fa867', type: 'webhooks' },
                        links: {
                          related:
                            'https://api.up.com.au/api/v1/webhooks/8b1744c4-d65c-4d9e-9ab5-3b50512fa867',
                        },
                      },
                    },
                    type: 'webhook-events',
                  },
                },
                type: 'examplePayload',
              },
            },
          },
        },
      },
    },
  })
  .get('/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhooksByWebhookIdParams,
    response: { 200: 'GetWebhookResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Retrieve webhook',
      description: 'Retrieve a specific webhook by providing its unique identifier.\n',
      operationId: 'getWebhooksByWebhookId',
    },
  })
  .delete('/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhooksByWebhookIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete webhook',
      description:
        'Delete a specific webhook by providing its unique identifier. Once\ndeleted, webhook events will no longer be sent to the configured URL.\n',
      operationId: 'deleteWebhooksByWebhookId',
    },
  })
  .get('/webhooks/:webhookId/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhooksByWebhookIdLogsParams,
    query: WebhooksModel.getWebhooksByWebhookIdLogsQuery,
    response: { 200: 'ListWebhookDeliveryLogsResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'List webhook logs',
      description:
        'Retrieve a list of delivery logs for a webhook by providing its unique\nidentifier. This is useful for analysis and debugging purposes. The\nreturned list is [paginated](#pagination) and can be scrolled by\nfollowing the `next` and `prev` links where present. Results are ordered\nnewest first to oldest last. Logs may be automatically purged after a\nperiod of time.\n',
      operationId: 'getWebhooksByWebhookIdLogs',
    },
  })
  .post('/webhooks/:webhookId/ping', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.postWebhooksByWebhookIdPingParams,
    response: { 201: 'WebhookEventCallback' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Ping webhook',
      description:
        'Send a `PING` event to a webhook by providing its unique identifier.\nThis is useful for testing and debugging purposes. The event is delivered\nasynchronously and its data is returned in the response to this request.\n',
      operationId: 'postWebhooksByWebhookIdPing',
    },
  })
