import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  CreateOffersRequestSchema,
  OfferSchema,
  OfferedItemSchema,
  SendOfferToInterestedBuyersCollectionResponseSchema,
  TimeDurationSchema,
  UserSchema,
} from '../../components/schemas'
import { SendOfferToInterestedBuyersModel } from './model'

export const sendOfferToInterestedBuyers = new Elysia()
  .model({
    Amount: AmountSchema,
    CreateOffersRequest: CreateOffersRequestSchema,
    Offer: OfferSchema,
    OfferedItem: OfferedItemSchema,
    SendOfferToInterestedBuyersCollectionResponse:
      SendOfferToInterestedBuyersCollectionResponseSchema,
    TimeDuration: TimeDurationSchema,
    User: UserSchema,
  })
  .post('/send_offer_to_interested_buyers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SendOfferToInterestedBuyersModel.sendOfferToInterestedBuyersHeaders,
    body: 'CreateOffersRequest',
    response: {
      200: 'SendOfferToInterestedBuyersCollectionResponse',
      400: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['offer'],
      description:
        'This method sends eligible buyers offers to purchase items in a listing at a discount. When a buyer has shown interest in a listing, they become &quot;eligible&quot; to receive a seller-initiated offer to purchase the item(s). Sellers use findEligibleItems to get the set of listings that have interested buyers. If a listing has interested buyers, sellers can use this method (sendOfferToInterestedBuyers) to send an offer to the buyers who are interested in the listing. The offer gives buyers the ability to purchase the associated listings at a discounted price. For details about how to create seller offers to buyers, see Sending offers to buyers.',
      operationId: 'sendOfferToInterestedBuyers',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.inventory'] }],
    },
  })
