import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NoSuchEntityExceptionSchema,
  ServiceFailureExceptionSchema,
  UnmodifiableEntityExceptionSchema,
  UpdateRoleResponseSchema,
} from '../components'

export const actionUpdateRoleHandler = new Hono()
  .get(
    '/#Action=UpdateRole',
    describeRoute({
      operationId: 'GET_UpdateRole',
      description: 'Updates the description or maximum session duration setting of a role.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateRoleResponseSchema) } },
        },
        '480': {
          description: 'UnmodifiableEntityException',
          content: { 'text/xml': { schema: resolver(UnmodifiableEntityExceptionSchema) } },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '482': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        RoleName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        Description: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/),
            v.maxCodePoints(1000),
          ),
        ),
        MaxSessionDuration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 3600, maximum: 43200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(3600),
            v.maxValue(43200),
          ),
        ),
        Action: v.literal('UpdateRole'),
        Version: v.literal('2010-05-08'),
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
    '/#Action=UpdateRole',
    describeRoute({
      operationId: 'POST_UpdateRole',
      description: 'Updates the description or maximum session duration setting of a role.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateRoleResponseSchema) } },
        },
        '480': {
          description: 'UnmodifiableEntityException',
          content: { 'text/xml': { schema: resolver(UnmodifiableEntityExceptionSchema) } },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '482': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('UpdateRole'), Version: v.literal('2010-05-08') }),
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
