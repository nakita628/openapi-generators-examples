import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InsightRuleNameSchema,
  DisableInsightRulesOutputSchema,
} from '../components'

export const actionDisableInsightRulesHandler = new Hono()
  .get(
    '/#Action=DisableInsightRules',
    describeRoute({
      operationId: 'GET_DisableInsightRules',
      description:
        'Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze log groups and do not incur costs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DisableInsightRulesOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: { 'text/xml': { schema: resolver(MissingRequiredParameterExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        RuleNames: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(InsightRuleNameSchema),
        ),
        Action: z.literal('DisableInsightRules'),
        Version: z.literal('2010-08-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DisableInsightRules',
    describeRoute({
      operationId: 'POST_DisableInsightRules',
      description:
        'Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze log groups and do not incur costs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DisableInsightRulesOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: { 'text/xml': { schema: resolver(MissingRequiredParameterExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DisableInsightRules'), Version: z.literal('2010-08-01') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
