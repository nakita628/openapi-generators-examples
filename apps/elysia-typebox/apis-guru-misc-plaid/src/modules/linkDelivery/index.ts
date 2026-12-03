import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  ItemIdSchema,
  LinkDeliveryCommunicationMethodSchema,
  LinkDeliveryCreateRequestSchema,
  LinkDeliveryCreateResponseSchema,
  LinkDeliveryDeliveryMethodSchema,
  LinkDeliveryGetRequestSchema,
  LinkDeliveryGetResponseSchema,
  LinkDeliverySessionStatusSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { LinkDeliveryModel } from './model'

export const linkDelivery = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessToken: AccessTokenSchema,
    ItemId: ItemIdSchema,
    LinkDeliveryCommunicationMethod: LinkDeliveryCommunicationMethodSchema,
    LinkDeliveryCreateRequest: LinkDeliveryCreateRequestSchema,
    LinkDeliveryCreateResponse: LinkDeliveryCreateResponseSchema,
    LinkDeliveryDeliveryMethod: LinkDeliveryDeliveryMethodSchema,
    LinkDeliveryGetRequest: LinkDeliveryGetRequestSchema,
    LinkDeliveryGetResponse: LinkDeliveryGetResponseSchema,
    LinkDeliverySessionStatus: LinkDeliverySessionStatusSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
  })
  .post('/link_delivery/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LinkDeliveryCreateRequest',
    response: { 200: 'LinkDeliveryCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Create Link Delivery session',
      description: 'Use the `/link_delivery/create` endpoint to create a Link Delivery session.',
      operationId: 'linkDeliveryCreate',
    },
  })
  .post('/link_delivery/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LinkDeliveryGetRequest',
    response: { 200: 'LinkDeliveryGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Get Link Delivery session',
      description:
        'Use the `/link_delivery/get` endpoint to get the status of a Link Delivery session.',
      operationId: 'linkDeliveryGet',
    },
  })
