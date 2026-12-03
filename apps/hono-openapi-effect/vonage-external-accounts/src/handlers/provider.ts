import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { _401ResponseSchema, AccountResponseSchema } from '../components'

export const providerHandler = new Hono()
  .post(
    '/:provider/:external_id/applications',
    describeRoute({
      operationId: 'LinkApplication',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountResponseSchema)),
            },
          },
          description: 'OK.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401ResponseSchema)) },
          },
          description: 'Unauthorized.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The application does not exist or the application type is not "messages"',
                        jsonSchemaExamples: ['Cannot link application'],
                      }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Forbidden'] }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['https://www.nexmo.com/messages/Errors#Forbidden'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The account reached limit of maximum number of linked applications. (The only one application is allowed per an account)',
                        jsonSchemaExamples: ['Unable to link application'],
                      }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Application conflict'] }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['https://www.nexmo.com/messages/Errors#Conflict'],
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp']),
          external_id: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.String.annotate({
            description:
              'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
            jsonSchemaExamples: ['applicationId'],
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401ResponseSchema)) },
          },
          description: 'Unauthorized.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Cannot unlink application'] }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Forbidden'] }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['https://www.nexmo.com/messages/Errors#Forbidden'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The application is not linked or doesn't exist.",
                        jsonSchemaExamples: ['Unable to unlink application'],
                      }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Application conflict'] }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['https://www.nexmo.com/messages/Errors#Conflict'],
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp']),
          external_id: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
