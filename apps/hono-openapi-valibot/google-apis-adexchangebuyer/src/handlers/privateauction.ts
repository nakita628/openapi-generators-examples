import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UpdatePrivateAuctionProposalRequestSchema } from '../components'

export const privateauctionHandler = new Hono().post(
  '/privateauction/:privateAuctionId/updateproposal',
  describeRoute({
    description: 'Update a given private auction proposal',
    operationId: 'adexchangebuyer.marketplaceprivateauction.updateproposal',
    responses: { '200': { description: 'Successful response' } },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
        Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
      },
    ],
    tags: ['marketplaceprivateauction'],
  }),
  validator('param', v.object({ privateAuctionId: v.string() })),
  validator(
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
  validator('json', UpdatePrivateAuctionProposalRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
