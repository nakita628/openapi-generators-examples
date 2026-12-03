import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        AuthenticationProfileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9\-]+$/),
          v.maxCodePoints(63),
        ),
        Action: v.literal('DeleteAuthenticationProfile'),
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
    validator(
      'query',
      v.object({
        Action: v.literal('DeleteAuthenticationProfile'),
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
