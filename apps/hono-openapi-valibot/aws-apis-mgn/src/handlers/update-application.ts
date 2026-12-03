import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApplicationSchema,
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
} from '../components'

export const updateApplicationHandler = new Hono().post(
  '/UpdateApplication',
  describeRoute({
    operationId: 'UpdateApplication',
    description: 'Update application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ApplicationSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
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
  validator(
    'json',
    v.object({
      applicationID: v.pipe(
        v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description('Application ID.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
          v.description('Application description.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Application name.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
