import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CardResumeSchema } from '../components'

export const suffixesHandler = new Hono()
  .get(
    '/suffixes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'Get all the cards having the specified suffix',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suffixes/:suffix',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CardResumeSchema))),
            },
          },
          description: 'Get all the cards having the specified stage suffix',
        },
        '404': { description: "The suffix doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ suffix: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
