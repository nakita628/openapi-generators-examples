import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  GetStreamSessionResponseSchema,
} from '../components'

export const getStreamSessionHandler = new Hono().post(
  '/GetStreamSession',
  describeRoute({
    operationId: 'GetStreamSession',
    description: 'Gets metadata on a specified stream.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetStreamSessionResponseSchema) } },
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
      channelArn: type('string')
        .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the channel resource'),
      'streamId?': type('string')
        .and(/^st-[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
        .describe(
          'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
