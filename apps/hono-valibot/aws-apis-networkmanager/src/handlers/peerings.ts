import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const peeringsHandler = new Hono()
  .delete(
    '/peerings/:peeringId',
    sValidator(
      'param',
      v.object({
        peeringId: v.pipe(
          v.string(),
          v.regex(/^peering-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/peerings',
    sValidator(
      'query',
      v.partial(
        v.object({
          coreNetworkId: v.pipe(
            v.string(),
            v.regex(/^core-network-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          peeringType: v.literal('TRANSIT_GATEWAY'),
          edgeLocation: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          state: v.picklist(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING']),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
