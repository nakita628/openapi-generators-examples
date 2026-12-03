import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErgoPayResponseSchema } from '../components'

export const createbabelHandler = new Hono().get(
  '/createbabel/:address',
  describeRoute({
    operationId: 'ergoPayCreateBabelBox',
    responses: {
      '200': { content: { '*/*': { schema: resolver(ErgoPayResponseSchema) } }, description: 'OK' },
      '400': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Bad Request' },
      '401': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Unauthorized' },
      '404': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Not Found' },
      '409': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Conflict' },
    },
    tags: ['babel-fee-new-offer-controller'],
  }),
  validator('param', z.object({ address: z.string() })),
  validator(
    'query',
    z.object({
      tokenId: z.string(),
      ergAmount: z.coerce.bigint().pipe(z.int64()),
      tokenAmount: z.coerce.bigint().pipe(z.int64()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
