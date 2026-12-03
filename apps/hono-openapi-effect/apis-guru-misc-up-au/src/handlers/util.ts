import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, PingResponseSchema } from '../components'

export const utilHandler = new Hono().get(
  '/util/ping',
  describeRoute({
    description:
      'Make a basic ping request to the API. This is useful to verify that\nauthentication is functioning correctly. On authentication success an\nHTTP `200` status is returned. On failure an HTTP `401` error response\nis returned.\n',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PingResponseSchema)) },
        },
        description: 'Successful Response',
        'x-up:example': {
          request: {
            headers: { Authorization: 'Bearer up:demo:eOr0TZ0qTMpcXWJj' },
            pathParameters: {},
            payload: null,
            queryParameters: {},
          },
          response: { meta: { id: '7feb7523-d65e-4b98-9eae-cd521b5005de', statusEmoji: '⚡️' } },
          type: 'exampleRequestResponse',
        },
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Not Authorized',
        'x-up:example': {
          request: { headers: {}, pathParameters: {}, payload: null, queryParameters: {} },
          response: {
            errors: [
              {
                detail:
                  'The request was not authenticated because no valid credential was found in the Authorization header, or the Authorization header was not present.',
                status: '401',
                title: 'Not Authorized',
              },
            ],
          },
          type: 'exampleRequestResponse',
        },
      },
    },
    summary: 'Ping',
    tags: ['Utility endpoints'],
  }),
  (c) => { throw new Error('Not implemented') },
)
