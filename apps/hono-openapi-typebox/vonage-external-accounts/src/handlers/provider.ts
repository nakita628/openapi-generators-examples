import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _401ResponseSchema, AccountResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const providerHandler = new Hono()
  .post(
    '/:provider/:external_id/applications',
    describeRoute({
      operationId: 'LinkApplication',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountResponseSchema)) },
          },
          description: 'OK.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_401ResponseSchema)) },
          },
          description: 'Unauthorized.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(
                      Type.String({
                        description:
                          'The application does not exist or the application type is not "messages"',
                        examples: ['Cannot link application'],
                      }),
                    ),
                    title: Type.Optional(Type.String({ examples: ['Forbidden'] })),
                    type: Type.Optional(
                      Type.String({
                        examples: ['https://www.nexmo.com/messages/Errors#Forbidden'],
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
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(
                      Type.String({
                        description:
                          'The account reached limit of maximum number of linked applications. (The only one application is allowed per an account)',
                        examples: ['Unable to link application'],
                      }),
                    ),
                    title: Type.Optional(Type.String({ examples: ['Application conflict'] })),
                    type: Type.Optional(
                      Type.String({ examples: ['https://www.nexmo.com/messages/Errors#Conflict'] }),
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
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Union([
            Type.Literal('messenger'),
            Type.Literal('viber_service_msg'),
            Type.Literal('whatsapp'),
          ]),
          external_id: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          application: Type.String({
            description:
              'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
            examples: ['applicationId'],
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
            'application/json': { schema: resolver(toStandardSchemaV1(_401ResponseSchema)) },
          },
          description: 'Unauthorized.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(Type.String({ examples: ['Cannot unlink application'] })),
                    title: Type.Optional(Type.String({ examples: ['Forbidden'] })),
                    type: Type.Optional(
                      Type.String({
                        examples: ['https://www.nexmo.com/messages/Errors#Forbidden'],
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
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(
                      Type.String({
                        description: "The application is not linked or doesn't exist.",
                        examples: ['Unable to unlink application'],
                      }),
                    ),
                    title: Type.Optional(Type.String({ examples: ['Application conflict'] })),
                    type: Type.Optional(
                      Type.String({ examples: ['https://www.nexmo.com/messages/Errors#Conflict'] }),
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
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Union([
            Type.Literal('messenger'),
            Type.Literal('viber_service_msg'),
            Type.Literal('whatsapp'),
          ]),
          external_id: Type.String(),
          application_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
