import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MempoolContentSchema,
  MempoolTxContentSchema,
  MempoolAddressesContentSchema,
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _429Response,
  _500Response,
} from '../components'

export const mempoolHandler = new Hono()
  .get(
    '/mempool',
    describeRoute({
      tags: ['Cardano » Mempool'],
      summary: 'Mempool',
      description:
        'Return transactions that are currently stored in Blockfrost mempool,\nwaiting to be included in a newly minted block.\nShows only transactions submitted via Blockfrost.io.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      responses: {
        '200': {
          description: 'Return the contents of the mempool',
          content: { 'application/json': { schema: resolver(MempoolContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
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
    '/mempool/:hash',
    describeRoute({
      tags: ['Cardano » Mempool'],
      summary: 'Specific transaction in the mempool',
      description:
        'Return content of the requested transaction.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      responses: {
        '200': {
          description: 'Return the contents of the transaction.',
          content: { 'application/json': { schema: resolver(MempoolTxContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mempool/addresses/:address',
    describeRoute({
      tags: ['Cardano » Mempool'],
      summary: 'Mempool by address',
      description:
        'List of mempool transactions where at least one of the transaction inputs or outputs belongs to the address.\nShows only transactions submitted via Blockfrost.io.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      responses: {
        '200': {
          description: 'Return the contents of the mempool',
          content: { 'application/json': { schema: resolver(MempoolAddressesContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ address: z.string() })),
    validator(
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
