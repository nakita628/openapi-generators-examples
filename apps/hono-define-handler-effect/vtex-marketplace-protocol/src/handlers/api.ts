import { Hono } from 'hono'
import { postApiCheckoutPubOrderFormsSimulationHandler } from '../routes'

export const apiHandler = new Hono().post(
  '/api/checkout/pub/orderForms/simulation',
  postApiCheckoutPubOrderFormsSimulationHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
