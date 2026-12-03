import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AssociationSchema } from '../components'

export const individualHandler = new Hono()
  .get(
    '/individual/pedigree/:id',
    describeRoute({
      operationId: 'get_pedigree',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matches',
      tags: ['individual'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individual/:id',
    describeRoute({
      operationId: 'get_individual',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matches',
      tags: ['individual'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
