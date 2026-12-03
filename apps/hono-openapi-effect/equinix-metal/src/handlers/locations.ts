import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, MetroSchema, MetroListSchema } from '../components'

export const locationsHandler = new Hono()
  .get(
    '/locations/metros',
    describeRoute({
      description: 'Provides a listing of available metros',
      operationId: 'findMetros',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetroListSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetroSchema)) },
          },
          description: 'ok',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'not found',
        },
      },
      summary: "Retrieve a specific Metro's details",
      tags: ['Metros'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
