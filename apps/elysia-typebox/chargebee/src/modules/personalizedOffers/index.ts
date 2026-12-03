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
  BrandSchema,
  PersonalizedOfferSchema,
} from '../../components/schemas'
import { PersonalizedOffersModel } from './model'

export const personalizedOffers = new Elysia()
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
    Brand: BrandSchema,
    PersonalizedOffer: PersonalizedOfferSchema,
  })
  .post('/personalized_offers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PersonalizedOffersModel.list_personalized_offersHeaders,
    body: PersonalizedOffersModel.list_personalized_offersBody,
    response: {
      200: PersonalizedOffersModel.list_personalized_offersResponse200,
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
      tags: ['personalized_offers'],
      summary: 'List personalized offers',
      description:
        'This API is used to retrieve a list of personalized offer(s) for a customer based on the context (such as customer or subscription details and end-user attributes). This allows you to retrieve any active offers targeted to the user.\nYou can pre-call this API as soon as you have the user context at the point of login, or can call this API at any other point in the user journey when an offer is to be shown.\n\nSystem evaluates eligibility and mapping to the right offer based on:\n\n* Customer profile and subscription information.\n* Device and browsing context.\n* Custom fields.\n* Play configurations.\n\n**Note**\n\n* Although the response is modeled as a list, the API currently returns at most one personalized offer (the best-matched offer for the user).\n* If no offers are available, the list will be empty. No error is thrown in this case; an empty result is a valid response.\n\n**Features of this API**\n\nThe List Personalized Offers endpoint allows you to:\n\n* Retrieve context-aware offers targeted to customers or end users.\n* Leverage multiple signals (profile, subscription, device/browser context, custom fields, and plays).\n* Call flexibly at login, checkout, renewal, or any point in the user journey.Handle gracefully when no offers are available (returns an empty list, not an error).\n* Support both B2C (single user per customer) and B2B (multiple end users per customer) scenarios.\n',
      operationId: 'list_personalized_offers',
      security: [{ BasicAuth: [] }],
    },
  })
