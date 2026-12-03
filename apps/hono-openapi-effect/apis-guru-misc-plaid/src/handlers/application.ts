import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApplicationGetRequestSchema,
  ApplicationGetResponseSchema,
  PlaidErrorSchema,
} from '../components'

export const applicationHandler = new Hono().post(
  '/application/get',
  describeRoute({
    description:
      'Allows financial institutions to retrieve information about Plaid clients for the purpose of building control-tower experiences',
    operationId: 'applicationGet',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationGetResponseSchema)),
          },
        },
        description: 'success',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
        },
        description: 'Error response.',
      },
    },
    summary: 'Retrieve information about a Plaid application',
    tags: ['plaid'],
  }),
  validator('json', Schema.toStandardSchemaV1(ApplicationGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
