import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('param', type({ transactionId: 'string' })),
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
    validator('param', type({ transactionId: 'string' })),
    validator('query', type({ 'customData?': 'string' })),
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
    validator('param', type({ transactionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
