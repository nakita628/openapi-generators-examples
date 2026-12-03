import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AssociationSchema } from '../components'

export const individualHandler = new Hono()
  .get(
    '/individual/pedigree/:id',
    describeRoute({
      operationId: 'get_pedigree',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssociationSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of matches',
      tags: ['individual'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individual/:id',
    describeRoute({
      operationId: 'get_individual',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssociationSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of matches',
      tags: ['individual'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
