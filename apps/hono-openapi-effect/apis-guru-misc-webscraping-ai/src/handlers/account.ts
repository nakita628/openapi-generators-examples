import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { AccountSchema, _403Response } from '../components'

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    description: 'Always returns JSON',
    operationId: 'account',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              remaining_api_calls: 200000,
              remaining_concurrency: 100,
              resets_at: 1617073667,
            },
            schema: resolver(Schema.toStandardSchemaV1(AccountSchema)),
          },
        },
        description: 'Success',
      },
      '403': _403Response,
    },
    summary: 'Information about your account calls quota',
    tags: ['Account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
