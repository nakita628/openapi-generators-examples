import { Elysia, t } from 'elysia'
import {
  MarketplaceNoteSchema,
  UpdatePrivateAuctionProposalRequestSchema,
} from '../../components/schemas'
import { PrivateauctionModel } from './model'

export const privateauction = new Elysia()
  .model({
    MarketplaceNote: MarketplaceNoteSchema,
    UpdatePrivateAuctionProposalRequest: UpdatePrivateAuctionProposalRequestSchema,
  })
  .post('/privateauction/:privateAuctionId/updateproposal', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PrivateauctionModel.adexchangebuyerMarketplaceprivateauctionUpdateproposalParams,
    query: PrivateauctionModel.adexchangebuyerMarketplaceprivateauctionUpdateproposalQuery,
    body: 'UpdatePrivateAuctionProposalRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['marketplaceprivateauction'],
      description: 'Update a given private auction proposal',
      operationId: 'adexchangebuyer.marketplaceprivateauction.updateproposal',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
