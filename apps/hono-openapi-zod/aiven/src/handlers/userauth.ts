import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(UserAuthResponseSchema) } },
        },
        '403': {
          description: 'Operation not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('user_deactivated')
                          .meta({
                            description:
                              'user_deactivated: Your account has been temporary suspended. Please contact your organization admin.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', UserAuthRequestBodySchema),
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
          content: { 'application/json': { schema: resolver(UserAuthLoginOptionsResponseSchema) } },
        },
      },
    }),
    validator('json', UserAuthLoginOptionsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
