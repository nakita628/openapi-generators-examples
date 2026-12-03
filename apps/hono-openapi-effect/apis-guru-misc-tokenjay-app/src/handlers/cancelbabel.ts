import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErgoPayResponseSchema } from '../components'

export const cancelbabelHandler = new Hono().get(
  '/cancelbabel/:boxId',
  describeRoute({
    operationId: 'ergoPayCreateBabelBox_1',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErgoPayResponseSchema)) } },
        description: 'OK',
      },
      '400': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Bad Request',
      },
      '401': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Unauthorized',
      },
      '404': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Not Found',
      },
      '409': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Conflict',
      },
    },
    tags: ['babel-fee-controller'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ boxId: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
