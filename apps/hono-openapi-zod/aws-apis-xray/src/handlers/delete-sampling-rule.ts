import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      RuleName: z
        .string()
        .meta({
          description:
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
        })
        .exactOptional(),
      RuleARN: z
        .string()
        .meta({
          description:
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
