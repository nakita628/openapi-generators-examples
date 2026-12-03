import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateAuthenticationProfileResultSchema,
  AuthenticationProfileAlreadyExistsFaultSchema,
  AuthenticationProfileQuotaExceededFaultSchema,
  InvalidAuthenticationProfileRequestFaultSchema,
} from '../components'

export const actionCreateAuthenticationProfileHandler = new Hono()
  .get(
    '/#Action=CreateAuthenticationProfile',
    describeRoute({
      operationId: 'GET_CreateAuthenticationProfile',
      description: 'Creates an authentication profile with the specified parameters.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateAuthenticationProfileResultSchema) } },
        },
        '480': {
          description: 'AuthenticationProfileAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(AuthenticationProfileAlreadyExistsFaultSchema) },
          },
        },
        '481': {
          description: 'AuthenticationProfileQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(AuthenticationProfileQuotaExceededFaultSchema) },
          },
        },
        '482': {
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
        AuthenticationProfileContent: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'CreateAuthenticationProfile'",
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
    '/#Action=CreateAuthenticationProfile',
    describeRoute({
      operationId: 'POST_CreateAuthenticationProfile',
      description: 'Creates an authentication profile with the specified parameters.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateAuthenticationProfileResultSchema) } },
        },
        '480': {
          description: 'AuthenticationProfileAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(AuthenticationProfileAlreadyExistsFaultSchema) },
          },
        },
        '481': {
          description: 'AuthenticationProfileQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(AuthenticationProfileQuotaExceededFaultSchema) },
          },
        },
        '482': {
          description: 'InvalidAuthenticationProfileRequestFault',
          content: {
            'text/xml': { schema: resolver(InvalidAuthenticationProfileRequestFaultSchema) },
          },
        },
      },
    }),
    validator('query', type({ Action: "'CreateAuthenticationProfile'", Version: "'2012-12-01'" })),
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
