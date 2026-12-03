import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CardSchema, SetSchema, SetResumeSchema } from '../components'

export const setsHandler = new Hono()
  .get(
    '/sets',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SetResumeSchema))),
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
    '/sets/:set',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SetSchema)) },
          },
          description: 'Success',
        },
        '404': { description: "The Set doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/:set/:cardLocalId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CardSchema)) },
          },
          description: 'Success',
        },
        '404': { description: 'the Set or cardLocalId are incorrect' },
      },
      tags: ['cards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String, cardLocalId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
