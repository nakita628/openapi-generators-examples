import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v5Handler = new Hono()
  .get(
    '/v5/domains',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Maximum number of domains to list from a request.',
            examples: [20],
          })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get domains created after this JavaScript timestamp.',
            examples: [1609499532000],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get domains created before this JavaScript timestamp.',
            examples: [1612264332000],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v5/domains/:domain',
    sValidator(
      'param',
      z.object({
        domain: z
          .string()
          .meta({ description: 'The name of the domain.', examples: ['example.com'] }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v5/user/tokens', (c) => { throw new Error('Not implemented') })
  .get(
    '/v5/user/tokens/:tokenId',
    sValidator(
      'param',
      z.object({
        tokenId: z
          .string()
          .meta({
            description:
              'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
            examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
