import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdatePrivateAuctionProposalRequestSchema } from '../components'

export const privateauctionHandler = new Hono().post(
  '/privateauction/:privateAuctionId/updateproposal',
  sValidator('param', z.object({ privateAuctionId: z.string() })),
  sValidator(
    'query',
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  ),
  sValidator('json', UpdatePrivateAuctionProposalRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
