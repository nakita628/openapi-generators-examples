import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AuthenticationProfileQuotaExceededFaultSchema,
  InvalidAuthenticationProfileRequestFaultSchema,
  AuthenticationProfileNotFoundFaultSchema,
  ModifyAuthenticationProfileResultSchema,
} from '../components'

export const actionModifyAuthenticationProfileHandler = new Hono()
  .get(
    '/#Action=ModifyAuthenticationProfile',
    describeRoute({
      operationId: 'GET_ModifyAuthenticationProfile',
      description: 'Modifies an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyAuthenticationProfileResultSchema) } },
        },
        '480': {
          description: 'AuthenticationProfileNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthenticationProfileNotFoundFaultSchema) } },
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
      v.object({
        AuthenticationProfileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9\-]+$/),
          v.maxCodePoints(63),
        ),
        AuthenticationProfileContent: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('ModifyAuthenticationProfile'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyAuthenticationProfile',
    describeRoute({
      operationId: 'POST_ModifyAuthenticationProfile',
      description: 'Modifies an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyAuthenticationProfileResultSchema) } },
        },
        '480': {
          description: 'AuthenticationProfileNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthenticationProfileNotFoundFaultSchema) } },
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
      v.object({
        Action: v.literal('ModifyAuthenticationProfile'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
