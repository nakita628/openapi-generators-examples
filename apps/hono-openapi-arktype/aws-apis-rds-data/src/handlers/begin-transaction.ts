import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  StatementTimeoutExceptionSchema,
  InternalServerErrorExceptionSchema,
  ForbiddenExceptionSchema,
  ServiceUnavailableErrorSchema,
  BeginTransactionResponseSchema,
} from '../components'

export const beginTransactionHandler = new Hono().post(
  '/BeginTransaction',
  describeRoute({
    operationId: 'BeginTransaction',
    description:
      "<p>Starts a SQL transaction.</p> <note> <p>A transaction can run for a maximum of 24 hours. A transaction is terminated and rolled back automatically after 24 hours.</p> <p>A transaction times out if no calls use its transaction ID in three minutes. If a transaction times out before it's committed, it's rolled back automatically.</p> <p>DDL statements inside a transaction cause an implicit commit. We recommend that you run each DDL statement in a separate <code>ExecuteStatement</code> call with <code>continueAfterTimeout</code> enabled.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BeginTransactionResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
      },
      '482': {
        description: 'StatementTimeoutException',
        content: { 'application/json': { schema: resolver(StatementTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerErrorException',
        content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
      },
      '484': {
        description: 'ForbiddenException',
        content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
      },
      '485': {
        description: 'ServiceUnavailableError',
        content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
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
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      secretArn: type('string')
        .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name or ARN of the secret that enables access to the DB cluster.'),
      'database?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of the database.'),
      'schema?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of the database schema.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
