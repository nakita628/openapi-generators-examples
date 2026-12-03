import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdatePrivateAuctionProposalRequestSchema } from '../components'

export const privateauctionHandler = new Hono().post(
  '/privateauction/:privateAuctionId/updateproposal',
  sValidator('param', v.object({ privateAuctionId: v.string() })),
  sValidator(
    'query',
    v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  ),
  sValidator('json', UpdatePrivateAuctionProposalRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
