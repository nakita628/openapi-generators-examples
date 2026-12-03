import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ipfsHandler = new Hono()
  .post('/ipfs/add', sValidator('form', v.partial(v.object({ file: v.file() }))), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipfs/gateway/:IPFS_path',
    sValidator(
      'param',
      v.object({ IPFS_path: v.pipe(v.string(), v.description('Path to the IPFS object')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipfs/pin/add/:IPFS_path',
    sValidator(
      'param',
      v.object({ IPFS_path: v.pipe(v.string(), v.description('Path to the IPFS object')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          filecoin: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipfs/pin/list',
    sValidator(
      'query',
      v.object({
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipfs/pin/list/:IPFS_path',
    sValidator(
      'param',
      v.object({ IPFS_path: v.pipe(v.string(), v.description('The path to the IPFS object')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipfs/pin/remove/:IPFS_path',
    sValidator(
      'param',
      v.object({ IPFS_path: v.pipe(v.string(), v.description('The path to the IPFS object')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
