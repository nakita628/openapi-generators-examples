import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const preflightHandler = new Hono().put(
  '/preflight/autocheckin/:ticketnumber',
  describeRoute({
    description:
      'Trigger an automatic check-in given a ticket number. This service is only accessible for LH privileged partners',
    operationId: 'Auto Check-In',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
        description: '',
      },
    },
    security: [{ auth: [] }],
    summary: 'Auto Check-In',
    tags: ['Preflight'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticketnumber: Schema.String }))),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ emailAddress: Schema.String }))),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
