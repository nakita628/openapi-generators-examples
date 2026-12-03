import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { InsufficientPrivilegesExceptionSchema } from '../components'

export const actionAbortEnvironmentUpdateHandler = new Hono()
  .get(
    '/#Action=AbortEnvironmentUpdate',
    describeRoute({
      operationId: 'GET_AbortEnvironmentUpdate',
      description:
        'Cancels in-progress environment configuration update or application version deployment.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        Action: v.literal('AbortEnvironmentUpdate'),
        Version: v.literal('2010-12-01'),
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
    '/#Action=AbortEnvironmentUpdate',
    describeRoute({
      operationId: 'POST_AbortEnvironmentUpdate',
      description:
        'Cancels in-progress environment configuration update or application version deployment.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('AbortEnvironmentUpdate'), Version: v.literal('2010-12-01') }),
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
