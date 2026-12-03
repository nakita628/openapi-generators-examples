import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  detail: z
                    .string()
                    .meta({
                      description:
                        'The application does not exist or the application type is not "messages"',
                      examples: ['Cannot link application'],
                    })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({ examples: ['Forbidden'] })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ examples: ['https://www.nexmo.com/messages/Errors#Forbidden'] })
                    .exactOptional(),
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
                z.object({
                  detail: z
                    .string()
                    .meta({
                      description:
                        'The account reached limit of maximum number of linked applications. (The only one application is allowed per an account)',
                      examples: ['Unable to link application'],
                    })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({ examples: ['Application conflict'] })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ examples: ['https://www.nexmo.com/messages/Errors#Conflict'] })
                    .exactOptional(),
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
      z.object({
        provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: z.string(),
      }),
    ),
    validator(
      'json',
      z.object({
        application: z
          .string()
          .meta({
            description:
              'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
            examples: ['applicationId'],
          }),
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
                z.object({
                  detail: z
                    .string()
                    .meta({ examples: ['Cannot unlink application'] })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({ examples: ['Forbidden'] })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ examples: ['https://www.nexmo.com/messages/Errors#Forbidden'] })
                    .exactOptional(),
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
                z.object({
                  detail: z
                    .string()
                    .meta({
                      description: "The application is not linked or doesn't exist.",
                      examples: ['Unable to unlink application'],
                    })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({ examples: ['Application conflict'] })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ examples: ['https://www.nexmo.com/messages/Errors#Conflict'] })
                    .exactOptional(),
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
      z.object({
        provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: z.string(),
        application_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
