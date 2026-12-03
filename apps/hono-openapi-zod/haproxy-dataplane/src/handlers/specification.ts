import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
import { DefaultErrorResponse } from '../components'

export const specificationHandler = new Hono().get(
  '/specification',
  describeRoute({
    description: 'Return Data Plane API OpenAPI specification',
    operationId: 'getSpecification',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.object({})) } },
        description: 'Success',
      },
      default: DefaultErrorResponse,
    },
    summary: 'Data Plane API Specification',
    tags: ['Specification'],
  }),
  (c) => { throw new Error('Not implemented') },
)
