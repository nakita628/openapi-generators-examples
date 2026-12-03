import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DigitalWalletTokenSchema, DigitalWalletTokenListSchema, ErrorSchema } from '../components'

export const digitalWalletTokensHandler = new Hono()
  .get(
    '/digital_wallet_tokens',
    describeRoute({
      operationId: 'list_digital_wallet_tokens',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DigitalWalletTokenListSchema) } },
          description: 'Digital Wallet Token List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Digital Wallet Tokens',
    }),
    validator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        card_id: z
          .string()
          .meta({
            description: 'Filter Digital Wallet Tokens to ones belonging to the specified Card.',
          })
          .exactOptional(),
        'created_at.after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digital_wallet_tokens/:digital_wallet_token_id',
    describeRoute({
      operationId: 'retrieve_a_digital_wallet_token',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DigitalWalletTokenSchema) } },
          description: 'Digital Wallet Token',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Digital Wallet Token',
    }),
    validator(
      'param',
      z.object({
        digital_wallet_token_id: z
          .string()
          .meta({ description: 'The identifier of the Digital Wallet Token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
