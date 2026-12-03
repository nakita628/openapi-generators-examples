import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
