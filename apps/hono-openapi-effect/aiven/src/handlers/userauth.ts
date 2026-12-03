import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UserAuthRequestBodySchema,
  UserAuthResponseSchema,
  UserAuthLoginOptionsRequestBodySchema,
  UserAuthLoginOptionsResponseSchema,
} from '../components'

export const userauthHandler = new Hono()
  .post(
    '/userauth',
    describeRoute({
      summary: 'Authenticate user',
      tags: ['Users'],
      operationId: 'UserAuth',
      description: '<p>Authenticate user and return token for following authorizations</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAuthResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Operation not allowed',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('user_deactivated').annotate({
                              description:
                                'user_deactivated: Your account has been temporary suspended. Please contact your organization admin.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserAuthRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userauth/login_options',
    describeRoute({
      summary: 'Get available login options',
      tags: ['Users'],
      operationId: 'UserAuthLoginOptions',
      description: '<p>Get available user login options</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAuthLoginOptionsResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserAuthLoginOptionsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
