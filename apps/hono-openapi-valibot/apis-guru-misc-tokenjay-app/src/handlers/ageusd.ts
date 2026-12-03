import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { AgeUsdInfoSchema } from '../components'

export const ageusdHandler = new Hono().get(
  '/ageusd/info',
  describeRoute({
    operationId: 'getAgeUsdInfo',
    responses: {
      '200': { content: { '*/*': { schema: resolver(AgeUsdInfoSchema) } }, description: 'OK' },
      '400': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Bad Request' },
      '401': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Unauthorized' },
      '404': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Not Found' },
      '409': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Conflict' },
    },
    summary: 'Returns state of AgeUSD at this moment',
    tags: ['ageUsd'],
  }),
  (c) => { throw new Error('Not implemented') },
)
