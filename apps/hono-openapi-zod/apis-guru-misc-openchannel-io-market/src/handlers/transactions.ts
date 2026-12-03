import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TransactionSchema, TransactionPagesSchema } from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(TransactionPagesSchema) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of transactions',
      tags: ['transactions : Find payments and refunds '],
    }),
    validator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transactionId',
    describeRoute({
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
      },
      summary: 'Returns a transaction',
      tags: ['transactions : Find payments and refunds '],
    }),
    validator('param', z.object({ transactionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transactionId',
    describeRoute({
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(TransactionSchema) } }, description: 'OK' },
      },
      summary: 'Updates a transaction',
      tags: ['transactions : Find payments and refunds '],
    }),
    validator('param', z.object({ transactionId: z.string() })),
    validator('query', z.object({ customData: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:transactionId',
    describeRoute({
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
      },
      summary: 'Deleted a transaction',
      tags: ['transactions : Find payments and refunds '],
    }),
    validator('param', z.object({ transactionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
