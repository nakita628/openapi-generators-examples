import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { _401ResponseSchema, VSMAccountResponseSchema } from '../components'

export const viberServiceMsgHandler = new Hono().get(
  '/viber_service_msg/:external_id',
  describeRoute({
    operationId: 'GetVSMAccount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(VSMAccountResponseSchema)),
          },
        },
        description: 'OK.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401ResponseSchema)) },
        },
        description: 'Unauthorized.',
      },
      '404': { description: 'Not Found.' },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Retrieve a Viber Service Message account',
    tags: ['Viber Service Message'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
