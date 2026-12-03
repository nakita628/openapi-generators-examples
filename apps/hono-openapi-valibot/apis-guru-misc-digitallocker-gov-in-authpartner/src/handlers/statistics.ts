import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  error: v.pipe(v.string(), v.description('invalid_parameter')),
                  error_description: v.pipe(
                    v.string(),
                    v.description(
                      'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Bad request',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  error: v.pipe(v.string(), v.description('invalid_client_id')),
                  error_description: v.pipe(
                    v.string(),
                    v.description('The client_id parameter is invalid'),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Unauthorized error',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  error: v.pipe(v.string(), v.description('unexpected_error')),
                  error_description: v.pipe(v.string(), v.description('Internal server error')),
                }),
              ),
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
