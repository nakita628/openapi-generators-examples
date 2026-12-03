import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
import { ServicepackSchema } from '../components'

export const servicepacksHandler = new Hono().get(
  '/servicepacks',
  describeRoute({
    operationId: 'Servicepacks',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(ServicepackSchema)) } },
        description: 'Success',
      },
    },
    summary: 'Overview of service packs',
    tags: ['Servicepacks'],
  }),
  (c) => { throw new Error('Not implemented') },
)
