import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { _401ResponseSchema, AccountResponseSchema } from '../components'

export const providerHandler = new Hono()
  .post(
    '/:provider/:external_id/applications',
    describeRoute({
      operationId: 'LinkApplication',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountResponseSchema) } },
          description: 'OK.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(_401ResponseSchema) } },
          description: 'Unauthorized.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'detail?': type('string').describe(
                    'The application does not exist or the application type is not "messages"',
                  ),
                  'title?': 'string',
                  'type?': 'string',
                }),
              ),
            },
          },
          description: 'Forbidden.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'detail?': type('string').describe(
                    'The account reached limit of maximum number of linked applications. (The only one application is allowed per an account)',
                  ),
                  'title?': 'string',
                  'type?': 'string',
                }),
              ),
            },
          },
          description: 'Conflict.',
        },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Link application to an account',
      tags: ['Application'],
    }),
    validator(
      'param',
      type({ provider: "'messenger' | 'viber_service_msg' | 'whatsapp'", external_id: 'string' }),
    ),
    validator(
      'json',
      type({
        application: type('string').describe(
          'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:provider/:external_id/applications/:application_id',
    describeRoute({
      operationId: 'UnliWithoutApplicationnkApplication',
      responses: {
        '204': { description: 'No Content.' },
        '401': {
          content: { 'application/json': { schema: resolver(_401ResponseSchema) } },
          description: 'Unauthorized.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'detail?': 'string', 'title?': 'string', 'type?': 'string' }),
              ),
            },
          },
          description: 'Forbidden.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'detail?': type('string').describe(
                    "The application is not linked or doesn't exist.",
                  ),
                  'title?': 'string',
                  'type?': 'string',
                }),
              ),
            },
          },
          description: 'Conflict.',
        },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Unlink application from an account',
      tags: ['Application'],
    }),
    validator(
      'param',
      type({
        provider: "'messenger' | 'viber_service_msg' | 'whatsapp'",
        external_id: 'string',
        application_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
