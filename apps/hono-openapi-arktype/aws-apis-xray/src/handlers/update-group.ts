import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  NullableBooleanSchema,
  UpdateGroupResultSchema,
} from '../components'

export const updateGroupHandler = new Hono().post(
  '/UpdateGroup',
  describeRoute({
    operationId: 'UpdateGroup',
    description: 'Updates a group resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateGroupResultSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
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
      'GroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The case-sensitive name of the group.'),
      'GroupARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))
        .describe('The ARN that was generated upon creation.'),
      'FilterExpression?': type('string').describe(
        'The updated filter expression defining criteria by which to group traces.',
      ),
      'InsightsConfiguration?': type({
        'InsightsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
          ),
        ),
        'NotificationsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
          ),
        ),
      }).describe('The structure containing configurations related to insights.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
