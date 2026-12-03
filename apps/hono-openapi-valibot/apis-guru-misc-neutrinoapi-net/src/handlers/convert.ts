import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { APIErrorSchema, ConvertResponseSchema } from '../components'

export const convertHandler = new Hono().get(
  '/convert',
  describeRoute({
    deprecated: false,
    description: 'A currency and unit conversion tool',
    operationId: 'Convert',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ConvertResponseSchema) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Convert',
    tags: ['E-commerce'],
  }),
  validator(
    'query',
    v.object({ 'from-value': v.string(), 'from-type': v.string(), 'to-type': v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
