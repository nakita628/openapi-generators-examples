import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, MetroSchema, MetroListSchema } from '../components'

export const locationsHandler = new Hono()
  .get(
    '/locations/metros',
    describeRoute({
      description: 'Provides a listing of available metros',
      operationId: 'findMetros',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetroListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
      },
      summary: 'Retrieve all metros',
      tags: ['Metros'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locations/metros/:id',
    describeRoute({
      description: 'Show the details for a metro, including name, code, and country.',
      operationId: 'getMetro',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetroSchema) } },
          description: 'ok',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: "Retrieve a specific Metro's details",
      tags: ['Metros'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
