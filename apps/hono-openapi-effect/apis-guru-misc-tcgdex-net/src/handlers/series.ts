import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SerieSchema, SerieResumeSchema } from '../components'

export const seriesHandler = new Hono()
  .get(
    '/series',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SerieResumeSchema))),
            },
          },
          description: 'Successful request',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:serie',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SerieSchema)) },
          },
          description: 'Success',
        },
        '404': { description: "The Serie doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serie: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
