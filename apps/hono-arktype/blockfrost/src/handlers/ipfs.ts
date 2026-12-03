import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ipfsHandler = new Hono()
  .post('/ipfs/add', sValidator('form', type({ 'file?': 'File' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipfs/gateway/:IPFS_path',
    sValidator('param', type({ IPFS_path: type('string').describe('Path to the IPFS object') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipfs/pin/add/:IPFS_path',
    sValidator('param', type({ IPFS_path: type('string').describe('Path to the IPFS object') })),
    sValidator(
      'query',
      type({
        'filecoin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipfs/pin/list',
    sValidator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 21474836'),
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipfs/pin/list/:IPFS_path',
    sValidator(
      'param',
      type({ IPFS_path: type('string').describe('The path to the IPFS object') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipfs/pin/remove/:IPFS_path',
    sValidator(
      'param',
      type({ IPFS_path: type('string').describe('The path to the IPFS object') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
