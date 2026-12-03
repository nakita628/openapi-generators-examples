import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ipfsHandler = new Hono()
  .post('/ipfs/add', sValidator('form', z.object({ file: z.file().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipfs/gateway/:IPFS_path',
    sValidator(
      'param',
      z.object({ IPFS_path: z.string().meta({ description: 'Path to the IPFS object' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipfs/pin/add/:IPFS_path',
    sValidator(
      'param',
      z.object({ IPFS_path: z.string().meta({ description: 'Path to the IPFS object' }) }),
    ),
    sValidator('query', z.object({ filecoin: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipfs/pin/list',
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipfs/pin/list/:IPFS_path',
    sValidator(
      'param',
      z.object({ IPFS_path: z.string().meta({ description: 'The path to the IPFS object' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipfs/pin/remove/:IPFS_path',
    sValidator(
      'param',
      z.object({ IPFS_path: z.string().meta({ description: 'The path to the IPFS object' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
