import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SpotSetSchema,
  SpotSetCreateSchema,
  SpotSetUpdateSchema,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const spotsetsHandler = new Hono()
  .get(
    '/spotsets',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SpotSetSchema)) },
          },
          description: 'A JSON object containing the spotset',
        },
      },
      summary: 'Get spotsets',
      tags: ['spotsets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spotsets',
    describeRoute({
      responses: { '201': OkPostResponse },
      summary: 'Create spotset',
      tags: ['spotsets'],
    }),
    validator('json', Schema.toStandardSchemaV1(SpotSetCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spotsets/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SpotSetSchema)) },
          },
          description: 'A JSON object containing the spotset',
        },
      },
      summary: 'Get spotset',
      tags: ['spotsets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spotsets/:id',
    describeRoute({
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing spotset',
      tags: ['spotsets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SpotSetUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
