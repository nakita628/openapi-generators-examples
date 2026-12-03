import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddressContentSchema,
  AddressContentExtendedSchema,
  AddressContentTotalSchema,
  AddressUtxoContentSchema,
  AddressTxsContentSchema,
  AddressTransactionsContentSchema,
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _429Response,
  _500Response,
} from '../components'

export const addressesHandler = new Hono()
  .get(
    '/addresses/:address',
    describeRoute({
      tags: ['Cardano » Addresses'],
      summary: 'Specific address',
      description: 'Obtain information about a specific address.',
      responses: {
        '200': {
          description: 'Return the address content.',
          content: { 'application/json': { schema: resolver(AddressContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/extended',
    describeRoute({
      tags: ['Cardano » Addresses'],
      summary: 'Extended information of a specific address',
      description: 'Obtain extended information about a specific address.\n',
      responses: {
        '200': {
          description: 'Return the address content.',
          content: { 'application/json': { schema: resolver(AddressContentExtendedSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/total',
    describeRoute({
      tags: ['Cardano » Addresses'],
      summary: 'Address details',
      description: 'Obtain details about an address.',
      responses: {
        '200': {
          description: 'Return the Address details.',
          content: { 'application/json': { schema: resolver(AddressContentTotalSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/utxos',
    describeRoute({
      tags: ['Cardano » Addresses'],
      summary: 'Address UTXOs',
      description: 'UTXOs of the address.',
      responses: {
        '200': {
          description: 'Return the address content',
          content: { 'application/json': { schema: resolver(AddressUtxoContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ address: v.string() })),
    validator(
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
    '/addresses/:address/utxos/:asset',
    describeRoute({
      tags: ['Cardano » Addresses'],
      summary: 'Address UTXOs of a given asset',
      description: 'UTXOs of the address.',
      responses: {
        '200': {
          description: 'Return the address content',
          content: { 'application/json': { schema: resolver(AddressUtxoContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ address: v.string(), asset: v.string() })),
    validator(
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
    '/addresses/:address/txs',
    describeRoute({
      deprecated: true,
      tags: ['Cardano » Addresses'],
      summary: 'Address txs',
      description: 'Transactions on the address.',
      responses: {
        '200': {
          description: 'Return the address content',
          content: { 'application/json': { schema: resolver(AddressTxsContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ address: v.string() })),
    validator(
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
    '/addresses/:address/transactions',
    describeRoute({
      tags: ['Cardano » Addresses'],
      summary: 'Address transactions',
      description: 'Transactions on the address.',
      responses: {
        '200': {
          description: 'Return the address content',
          content: { 'application/json': { schema: resolver(AddressTransactionsContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ address: v.string() })),
    validator(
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
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
