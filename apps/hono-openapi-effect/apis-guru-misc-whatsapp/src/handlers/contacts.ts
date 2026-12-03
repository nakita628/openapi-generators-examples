import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CheckContactRequestBodySchema, CheckContactResponseSchema } from '../components'

export const contactsHandler = new Hono().post(
  '/contacts',
  describeRoute({
    deprecated: false,
    operationId: 'CheckContact',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckContactResponseSchema)),
          },
        },
        description: '',
      },
    },
    summary: 'Check-Contact',
    tags: ['Contacts'],
  }),
  validator('json', Schema.toStandardSchemaV1(CheckContactRequestBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
