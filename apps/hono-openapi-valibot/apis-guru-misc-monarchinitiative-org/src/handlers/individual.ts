import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AssociationSchema } from '../components'

export const individualHandler = new Hono()
  .get(
    '/individual/pedigree/:id',
    describeRoute({
      operationId: 'get_pedigree',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssociationSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matches',
      tags: ['individual'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individual/:id',
    describeRoute({
      operationId: 'get_individual',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssociationSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matches',
      tags: ['individual'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
