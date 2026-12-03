import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  HostedPageSchema,
  OfferFulfillmentSchema,
} from '../../components/schemas'
import { OfferFulfillmentsModel } from './model'

export const offerFulfillments = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    HostedPage: HostedPageSchema,
    OfferFulfillment: OfferFulfillmentSchema,
  })
  .post('/offer_fulfillments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OfferFulfillmentsModel.create_an_offer_fulfillmentHeaders,
    body: OfferFulfillmentsModel.create_an_offer_fulfillmentBody,
    response: {
      202: OfferFulfillmentsModel.create_an_offer_fulfillmentResponse202,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['offer_fulfillments'],
      summary: 'Create an offer fulfillment',
      description:
        "This API notifies that a user has accepted an offer, logs an accepted event immediately for reporting, and triggers a backend processing depending on the offer's processing_type.\nYou can call this API when a user accepts an offer (e.g., the user clicked Accept Offer or a similar confirmation).\nThis API will record an accepted event as soon as the API is called and initiate the appropriate fulfillment mechanism according to `processing_type`:\n\n* `billing_update`: Initiates subscription or billing record updates (e.g., applying a discount or changing a plan) asynchronously.\n* `checkout`: Returns a `hosted_page` object in the response, which contains a URL to render the hosted checkout flow.\n* `url_redirect`: Returns a redirect_url. You are responsible for managing fulfillment on your end and must call the Update Offer Fulfillment API to report either completion or failure.\n* `webhook`: Sends a webhook, and you must also manage fulfillment on your end. Be sure to call the Update Offer Fulfillment API to report completion or failure.\n* `email`: Sends an email containing the offer details as configured. You are responsible for handling fulfillment on your side and must call the Update Offer Fulfillment API to report completion or failure. You can poll the Retrieve Offer Fulfillment endpoint for final status on `billing_update` and `checkout flows`. Upon actual fulfillment completion, the system logs a `fulfilled` event and sends notifications (webhook, Slack, email, Segment) as configured.\n",
      operationId: 'create_an_offer_fulfillment',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/offer_fulfillments/:offer-fulfillment-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OfferFulfillmentsModel.retrieve_an_offer_fulfillmentParams,
    headers: OfferFulfillmentsModel.retrieve_an_offer_fulfillmentHeaders,
    response: {
      200: OfferFulfillmentsModel.retrieve_an_offer_fulfillmentResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['offer_fulfillments'],
      summary: 'Retrieve an offer fulfillment',
      description:
        'This API is used to retrieve the fulfillment record. This is typically used to check the latest status of an asynchronous offer fulfillment. You can use this after creating an offer fulfillment (billing update or checkout).\n',
      operationId: 'retrieve_an_offer_fulfillment',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/offer_fulfillments/:offer-fulfillment-id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OfferFulfillmentsModel.update_an_offer_fulfillmentParams,
    headers: OfferFulfillmentsModel.update_an_offer_fulfillmentHeaders,
    body: OfferFulfillmentsModel.update_an_offer_fulfillmentBody,
    response: {
      200: OfferFulfillmentsModel.update_an_offer_fulfillmentResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['offer_fulfillments'],
      summary: 'Update an offer fulfillment',
      description:
        'This API is used to update the status of offer fulfillment for the processing types `url_redirect`, `webhook` and `email` as Chargebee cannot automatically fulfill these offers.\n\nIf `status = failed`, you must include a `failure_reason` to explain why the fulfillment did not succeed. The system logs a `fulfilled` event when `status = completed` or a `failed` event when `status = failed`.\n\n**Note** : If the offer fulfillment is not marked as completed or failed within 7 days, Chargebee will mark the offer fulfillment as failed with the error code as `external_fulfillment_failed`.\n',
      operationId: 'update_an_offer_fulfillment',
      security: [{ BasicAuth: [] }],
    },
  })
