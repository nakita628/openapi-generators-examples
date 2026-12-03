import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  DeleteSamplingRuleResultSchema,
} from '../components'

export const deleteSamplingRuleHandler = new Hono().post(
  '/DeleteSamplingRule',
  describeRoute({
    operationId: 'DeleteSamplingRule',
    description: 'Deletes a sampling rule.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteSamplingRuleResultSchema) } },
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
      'RuleName?': type('string').describe(
        'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
      ),
      'RuleARN?': type('string').describe(
        'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
