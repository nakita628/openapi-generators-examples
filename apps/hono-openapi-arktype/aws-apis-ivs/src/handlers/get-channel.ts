import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  GetChannelResponseSchema,
} from '../components'

export const getChannelHandler = new Hono().post(
  '/GetChannel',
  describeRoute({
    operationId: 'GetChannel',
    description:
      'Gets the channel configuration for the specified channel ARN. See also <a>BatchGetChannel</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetChannelResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      arn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the channel for which the configuration is to be retrieved.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
