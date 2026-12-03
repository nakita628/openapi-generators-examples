import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErgoPayResponseSchema } from '../components'

export const cancelbabelHandler = new Hono().get(
  '/cancelbabel/:boxId',
  describeRoute({
    operationId: 'ergoPayCreateBabelBox_1',
    responses: {
      '200': { content: { '*/*': { schema: resolver(ErgoPayResponseSchema) } }, description: 'OK' },
      '400': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Bad Request' },
      '401': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Unauthorized' },
      '404': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Not Found' },
      '409': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Conflict' },
    },
    tags: ['babel-fee-controller'],
  }),
  validator('param', v.object({ boxId: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
