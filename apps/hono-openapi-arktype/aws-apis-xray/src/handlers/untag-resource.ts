import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UntagResourceResponseSchema,
  TagKeySchema,
} from '../components'

export const untagResourceHandler = new Hono().post(
  '/UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description:
      'Removes tags from an Amazon Web Services X-Ray group or sampling rule. You cannot edit or delete system tags (those with an <code>aws:</code> prefix).',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UntagResourceResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      ResourceARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))
        .describe('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
      TagKeys: type(type(TagKeySchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
