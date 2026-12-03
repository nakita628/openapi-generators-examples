import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    detail: v.pipe(
                      v.string(),
                      v.description(
                        'The application does not exist or the application type is not "messages"',
                      ),
                      v.metadata({ examples: ['Cannot link application'] }),
                    ),
                    title: v.pipe(v.string(), v.metadata({ examples: ['Forbidden'] })),
                    type: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['https://www.nexmo.com/messages/Errors#Forbidden'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    detail: v.pipe(
                      v.string(),
                      v.description(
                        'The account reached limit of maximum number of linked applications. (The only one application is allowed per an account)',
                      ),
                      v.metadata({ examples: ['Unable to link application'] }),
                    ),
                    title: v.pipe(v.string(), v.metadata({ examples: ['Application conflict'] })),
                    type: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['https://www.nexmo.com/messages/Errors#Conflict'] }),
                    ),
                  }),
                ),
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
      v.object({
        provider: v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: v.string(),
      }),
    ),
    validator(
      'json',
      v.object({
        application: v.pipe(
          v.string(),
          v.description(
            'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
          ),
          v.metadata({ examples: ['applicationId'] }),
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
                v.partial(
                  v.object({
                    detail: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Cannot unlink application'] }),
                    ),
                    title: v.pipe(v.string(), v.metadata({ examples: ['Forbidden'] })),
                    type: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['https://www.nexmo.com/messages/Errors#Forbidden'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    detail: v.pipe(
                      v.string(),
                      v.description("The application is not linked or doesn't exist."),
                      v.metadata({ examples: ['Unable to unlink application'] }),
                    ),
                    title: v.pipe(v.string(), v.metadata({ examples: ['Application conflict'] })),
                    type: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['https://www.nexmo.com/messages/Errors#Conflict'] }),
                    ),
                  }),
                ),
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
      v.object({
        provider: v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: v.string(),
        application_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
