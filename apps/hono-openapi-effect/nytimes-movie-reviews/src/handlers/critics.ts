import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CriticSchema } from '../components'

export const criticsHandler = new Hono().get(
  '/critics/:resource-type.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  copyright: Schema.optionalKey(Schema.String),
                  num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  results: Schema.optionalKey(Schema.Array(CriticSchema)),
                  status: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'An array of Movie Critics',
      },
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'resource-type': Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
