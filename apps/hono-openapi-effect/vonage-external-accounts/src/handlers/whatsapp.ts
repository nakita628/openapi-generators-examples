import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { _401ResponseSchema, WAAccountResponseSchema } from '../components'

export const whatsappHandler = new Hono().get(
  '/whatsapp/:external_id',
  describeRoute({
    operationId: 'GetWAAccount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAAccountResponseSchema)),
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
    summary: 'Retrieve a Whatsapp account',
    tags: ['WhatsApp'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
