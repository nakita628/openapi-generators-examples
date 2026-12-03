import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BlockContentSchema,
  BlockContentTxsSchema,
  BlockContentTxsCborSchema,
  BlockContentArraySchema,
  BlockContentAddressesSchema,
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _429Response,
  _500Response,
} from '../components'

export const blocksHandler = new Hono()
  .get(
    '/blocks/latest',
    describeRoute({
      tags: ['Cardano » Blocks'],
      summary: 'Latest block',
      description:
        'Return the latest block available to the backends, also known as the\ntip of the blockchain.\n',
      responses: {
        '200': {
          description: 'Return the contents of the block',
          content: { 'application/json': { schema: resolver(BlockContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blocks/latest/txs',
    describeRoute({
      tags: ['Cardano » Blocks'],
      summary: 'Latest block transactions',
      description: 'Return the transactions within the latest block.',
      responses: {
        '200': {
          description: 'Return the contents of the block',
          content: { 'application/json': { schema: resolver(BlockContentTxsSchema) } },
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
    '/blocks/latest/txs/cbor',
    describeRoute({
      tags: ['Cardano » Blocks'],
      summary: 'Latest block transactions with CBOR data',
      description:
        'Return the transactions within the latest block, including CBOR representations.',
      responses: {
        '200': {
          description: 'Return the contents of the block with CBOR data',
          content: { 'application/json': { schema: resolver(BlockContentTxsCborSchema) } },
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
    '/blocks/:hash_or_number',
    describeRoute({
      tags: ['Cardano » Blocks'],
      summary: 'Specific block',
      description: 'Return the content of a requested block.\n',
      responses: {
        '200': {
          description: 'Return the contents of the block',
          content: { 'application/json': { schema: resolver(BlockContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ hash_or_number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blocks/:hash_or_number/next',
    describeRoute({
      tags: ['Cardano » Blocks'],
      summary: 'Listing of next blocks',
      description: 'Return the list of blocks following a specific block.\n',
      responses: {
        '200': {
          description: 'Return the contents of the block',
          content: { 'application/json': { schema: resolver(BlockContentArraySchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ hash_or_number: z.string() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blocks/:hash_or_number/previous',
    describeRoute({
      tags: ['Cardano » Blocks'],
      summary: 'Listing of previous blocks',
      description: 'Return the list of blocks preceding a specific block.\n',
      responses: {
        '200': {
          description: 'Return the contents of the block',
          content: { 'application/json': { schema: resolver(BlockContentArraySchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ hash_or_number: z.string() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blocks/slot/:slot_number',
    describeRoute({
      tags: ['Cardano » Blocks'],
      summary: 'Specific block in a slot',
      description: 'Return the content of a requested block for a specific slot.\n',
      responses: {
        '200': {
          description: 'Return the contents of the block',
          content: { 'application/json': { schema: resolver(BlockContentSchema) } },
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
      'param',
      z.object({
        slot_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blocks/epoch/:epoch_number/slot/:slot_number',
    describeRoute({
      tags: ['Cardano » Blocks'],
      summary: 'Specific block in a slot in an epoch',
      description: 'Return the content of a requested block for a specific slot in an epoch.\n',
      responses: {
        '200': {
          description: 'Return the contents of the block',
          content: { 'application/json': { schema: resolver(BlockContentSchema) } },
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
      'param',
      z.object({
        epoch_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        slot_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blocks/:hash_or_number/txs',
    describeRoute({
      tags: ['Cardano » Blocks'],
      summary: 'Block transactions',
      description: 'Return the transactions within the block.',
      responses: {
        '200': {
          description: 'Return the contents of the block',
          content: { 'application/json': { schema: resolver(BlockContentTxsSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ hash_or_number: z.string() })),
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
    '/blocks/:hash_or_number/txs/cbor',
    describeRoute({
      tags: ['Cardano » Blocks'],
      summary: 'Block transactions with CBOR data',
      description: 'Return the transactions within the block, including CBOR representations.',
      responses: {
        '200': {
          description: 'Return the contents of the block with CBOR data',
          content: { 'application/json': { schema: resolver(BlockContentTxsCborSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ hash_or_number: z.string() })),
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
    '/blocks/:hash_or_number/addresses',
    describeRoute({
      tags: ['Cardano » Blocks'],
      summary: 'Addresses affected in a specific block',
      description:
        'Return list of addresses affected in the specified block with additional information, sorted by the bech32 address, ascending.',
      responses: {
        '200': {
          description: 'Return the contents of the block',
          content: { 'application/json': { schema: resolver(BlockContentAddressesSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ hash_or_number: z.string() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
