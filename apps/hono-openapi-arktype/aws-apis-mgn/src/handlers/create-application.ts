import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApplicationSchema,
  UninitializedAccountExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConflictExceptionSchema,
  TagValueSchema,
} from '../components'

export const createApplicationHandler = new Hono().post(
  '/CreateApplication',
  describeRoute({
    operationId: 'CreateApplication',
    description: 'Create application.',
    responses: {
      '201': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ApplicationSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '482': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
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
  validator(
    'json',
    type({
      'description?': type('string')
        .and(/^[^\x00]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
        .describe('Application description.'),
      name: type('string')
        .and(/^[^\s\x00]( *[^\s\x00])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Application name.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('Application tags.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
