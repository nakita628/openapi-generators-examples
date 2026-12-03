import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AllRequestTypesExampleSchema, AllResponseTypesExampleSchema } from '../components'

export const requestHandler = new Hono().post(
  '/request',
  describeRoute({
    description: 'This is a socket protocol delimited by CRLF (not http)',
    responses: {
      default: {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AllResponseTypesExampleSchema)),
          },
        },
        description: 'Responses are received from socket',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(AllRequestTypesExampleSchema)),
  (c) => { throw new Error('Not implemented') },
)
