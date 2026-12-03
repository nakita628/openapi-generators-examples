import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetStatisticsSchema, GetStatisticsResponseSchema } from '../components'

export const statisticsHandler = new Hono().post(
  '/statistics/1/counts',
  describeRoute({
    description:
      'Returns DigiLocker statistics such as the count of users, authentic documents, issuers and requesters as on a specific date.',
    operationId: 'Get Statistics id',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GetStatisticsResponseSchema) } },
        description: 'successful operation',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'error?': type('string').describe('invalid_parameter'),
                'error_description?': type('string').describe(
                  'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
                ),
              }),
            ),
          },
        },
        description: 'Bad request',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'error?': type('string').describe('invalid_client_id'),
                'error_description?': type('string').describe('The client_id parameter is invalid'),
              }),
            ),
          },
        },
        description: 'Unauthorized error',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'error?': type('string').describe('unexpected_error'),
                'error_description?': type('string').describe('Internal server error'),
              }),
            ),
          },
        },
        description: 'Internal Error',
      },
    },
    security: [{ oauthsecurity: [] }],
    summary: 'Get Statistics',
    tags: ['DigiLocker Meta APIs'],
  }),
  validator('form', GetStatisticsSchema),
  (c) => { throw new Error('Not implemented') },
)
