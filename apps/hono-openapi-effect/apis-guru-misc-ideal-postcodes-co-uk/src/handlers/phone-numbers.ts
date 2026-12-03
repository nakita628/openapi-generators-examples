import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiKeyParamSchema,
  BadRequestResponseSchema,
  PhoneNumberResponseSchema,
} from '../components'

export const phoneNumbersHandler = new Hono().get(
  '/phone_numbers',
  describeRoute({
    description: 'Query for and validate phone numbers.\n',
    operationId: 'PhoneNumberValidation',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PhoneNumberResponseSchema)),
          },
        },
        description: 'Success',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BadRequestResponseSchema)),
          },
        },
        description: 'Bad Request',
      },
    },
    summary: 'Phone Number Validation',
    tags: ['Phone Numbers'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ api_key: ApiKeyParamSchema, query: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
