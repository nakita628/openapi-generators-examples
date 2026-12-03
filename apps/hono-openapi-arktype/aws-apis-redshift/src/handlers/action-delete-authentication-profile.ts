import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidAuthenticationProfileRequestFaultSchema,
  DeleteAuthenticationProfileResultSchema,
  AuthenticationProfileNotFoundFaultSchema,
} from '../components'

export const actionDeleteAuthenticationProfileHandler = new Hono()
  .get(
    '/#Action=DeleteAuthenticationProfile',
    describeRoute({
      operationId: 'GET_DeleteAuthenticationProfile',
      description: 'Deletes an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteAuthenticationProfileResultSchema) } },
        },
        '480': {
          description: 'AuthenticationProfileNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthenticationProfileNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidAuthenticationProfileRequestFault',
          content: {
            'text/xml': { schema: resolver(InvalidAuthenticationProfileRequestFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        AuthenticationProfileName: type('string')
          .and(/^[a-zA-Z0-9\-]+$/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        Action: "'DeleteAuthenticationProfile'",
        Version: "'2012-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteAuthenticationProfile',
    describeRoute({
      operationId: 'POST_DeleteAuthenticationProfile',
      description: 'Deletes an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteAuthenticationProfileResultSchema) } },
        },
        '480': {
          description: 'AuthenticationProfileNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthenticationProfileNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidAuthenticationProfileRequestFault',
          content: {
            'text/xml': { schema: resolver(InvalidAuthenticationProfileRequestFaultSchema) },
          },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteAuthenticationProfile'", Version: "'2012-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
