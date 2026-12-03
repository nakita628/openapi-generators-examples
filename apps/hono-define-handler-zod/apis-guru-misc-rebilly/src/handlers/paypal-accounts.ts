import { Hono } from 'hono'
import {
  getPaypalAccountsHandler,
  postPaypalAccountsHandler,
  getPaypalAccountsIdHandler,
  putPaypalAccountsIdHandler,
  postPaypalAccountsIdDeactivationHandler,
} from '../routes'

export const paypalAccountsHandler = new Hono()
  .get(
    '/paypal-accounts',
    getPaypalAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/paypal-accounts',
    postPaypalAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paypal-accounts/:id',
    getPaypalAccountsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/paypal-accounts/:id',
    putPaypalAccountsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/paypal-accounts/:id/deactivation',
    postPaypalAccountsIdDeactivationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
