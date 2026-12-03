import { Hono } from 'hono'
import { getBaggageBaggagetripandcontactSearchIDHandler } from '../routes'

export const baggageHandler = new Hono().get(
  '/baggage/baggagetripandcontact/:searchID',
  getBaggageBaggagetripandcontactSearchIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
