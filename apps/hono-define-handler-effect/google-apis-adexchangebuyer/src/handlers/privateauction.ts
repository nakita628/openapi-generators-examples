import { Hono } from 'hono'
import { postPrivateauctionPrivateAuctionIdUpdateproposalHandler } from '../routes'

export const privateauctionHandler = new Hono().post(
  '/privateauction/:privateAuctionId/updateproposal',
  postPrivateauctionPrivateAuctionIdUpdateproposalHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
)
