import { Hono } from 'hono'
import {
  getStripeGatewayDeveloperDeveloperIdAccountsHandler,
  postStripeGatewayDeveloperDeveloperIdAccountsHandler,
  deleteStripeGatewayDeveloperDeveloperIdAccountsStripeIdHandler,
  getStripeGatewayUserUserIdCardsHandler,
  postStripeGatewayUserUserIdCardsHandler,
  postStripeGatewayUserUserIdCardsCardIdHandler,
  deleteStripeGatewayUserUserIdCardsCardIdHandler,
} from '../routes'

export const stripeGatewayHandler = new Hono()
  .get(
    '/stripe-gateway/developer/:developerId/accounts',
    getStripeGatewayDeveloperDeveloperIdAccountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stripe-gateway/developer/:developerId/accounts',
    postStripeGatewayDeveloperDeveloperIdAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stripe-gateway/developer/:developerId/accounts/:stripeId',
    deleteStripeGatewayDeveloperDeveloperIdAccountsStripeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stripe-gateway/user/:userId/cards',
    getStripeGatewayUserUserIdCardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stripe-gateway/user/:userId/cards',
    postStripeGatewayUserUserIdCardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stripe-gateway/user/:userId/cards/:cardId',
    postStripeGatewayUserUserIdCardsCardIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stripe-gateway/user/:userId/cards/:cardId',
    deleteStripeGatewayUserUserIdCardsCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
