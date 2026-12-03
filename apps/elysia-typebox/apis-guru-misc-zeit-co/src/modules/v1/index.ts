import { Elysia, t } from 'elysia'
import { WebhookSchema } from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({ Webhook: WebhookSchema })
  .get('/v1/integrations/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getWebhooksQuery,
    response: { 200: V1Model.getWebhooksResponse200 },
    detail: {
      tags: ['webhooks'],
      summary: 'Get a list of existent webhooks',
      operationId: 'getWebhooks',
    },
  })
  .post('/v1/integrations/webhooks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createWebhookQuery,
    body: V1Model.createWebhookBody,
    response: { 201: 'Webhook' },
    detail: {
      tags: ['webhooks'],
      summary: 'Create a new webhook',
      operationId: 'createWebhook',
      callbacks: {
        alias: {
          '{$request.body#/url}': {
            post: {
              operationId: 'aliasEvent',
              requestBody: { $ref: '#/components/requestBodies/aliasEvent' },
              responses: { '200': { description: 'OK' } },
            },
          },
        },
        deployment: {
          '{$request.body#/url}': {
            post: {
              operationId: 'deploymentEvent',
              requestBody: { $ref: '#/components/requestBodies/deploymentEvent' },
              responses: { '200': { description: 'OK' } },
            },
          },
        },
        deploymentError: {
          '{$request.body#/url}': {
            post: {
              operationId: 'deploymentErrorEvent',
              requestBody: { $ref: '#/components/requestBodies/deploymentErrorEvent' },
              responses: { '200': { description: 'OK' } },
            },
          },
        },
        deploymentReady: {
          '{$request.body#/url}': {
            post: {
              operationId: 'deploymentReadyEvent',
              requestBody: { $ref: '#/components/requestBodies/deploymentReadyEvent' },
              responses: { '200': { description: 'OK' } },
            },
          },
        },
        domain: {
          '{$request.body#/url}': {
            post: {
              operationId: 'addDomainEvent',
              requestBody: { $ref: '#/components/requestBodies/domainEvent' },
              responses: { '200': { description: 'OK' } },
            },
          },
        },
        domainDelete: {
          '{$request.body#/url}': {
            post: {
              operationId: 'domainDeletedEvent',
              requestBody: { $ref: '#/components/requestBodies/domainDeleteEvent' },
              responses: { '200': { description: 'OK' } },
            },
          },
        },
        domainVerify: {
          '{$request.body#/url}': {
            post: {
              operationId: 'domainVerifiedEvent',
              requestBody: { $ref: '#/components/requestBodies/domainVerifyEvent' },
              responses: { '200': { description: 'OK' } },
            },
          },
        },
      },
    },
  })
  .delete('/v1/integrations/webhooks/:id', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.deleteWebhooksQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Remove a webhook by id',
      operationId: 'deleteWebhooks',
    },
  })
