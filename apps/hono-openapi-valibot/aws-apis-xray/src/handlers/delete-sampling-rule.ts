import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        RuleName: v.pipe(
          v.string(),
          v.description(
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
        RuleARN: v.pipe(
          v.string(),
          v.description(
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
