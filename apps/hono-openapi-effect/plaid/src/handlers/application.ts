import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PlaidErrorSchema,
  ApplicationGetRequestSchema,
  ApplicationGetResponseSchema,
} from '../components'

export const applicationHandler = new Hono().post(
  '/application/get',
  describeRoute({
    tags: ['plaid'],
    summary: 'Retrieve information about a Plaid application',
    operationId: 'applicationGet',
    description:
      'Allows financial institutions to retrieve information about Plaid clients for the purpose of building control-tower experiences',
    responses: {
      '200': {
        description: 'success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationGetResponseSchema)),
          },
        },
      },
      default: {
        description: 'Error response.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(ApplicationGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
