import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GetStatisticsSchema, GetStatisticsResponseSchema } from '../components'

export const statisticsHandler = new Hono().post(
  '/statistics/1/counts',
  describeRoute({
    description:
      'Returns DigiLocker statistics such as the count of users, authentic documents, issuers and requesters as on a specific date.',
    operationId: 'Get Statistics id',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetStatisticsResponseSchema)),
          },
        },
        description: 'successful operation',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.String.annotate({ description: 'invalid_parameter' }),
                  ),
                  error_description: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
                    }),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.String.annotate({ description: 'invalid_client_id' }),
                  ),
                  error_description: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The client_id parameter is invalid' }),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.String.annotate({ description: 'unexpected_error' }),
                  ),
                  error_description: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Internal server error' }),
                  ),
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
  validator('form', Schema.toStandardSchemaV1(GetStatisticsSchema)),
  (c) => { throw new Error('Not implemented') },
)
