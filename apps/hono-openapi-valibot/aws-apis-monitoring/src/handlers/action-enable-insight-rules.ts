import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InsightRuleNameSchema,
  EnableInsightRulesOutputSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const actionEnableInsightRulesHandler = new Hono()
  .get(
    '/#Action=EnableInsightRules',
    describeRoute({
      operationId: 'GET_EnableInsightRules',
      description:
        'Enables the specified Contributor Insights rules. When rules are enabled, they immediately begin analyzing log data.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EnableInsightRulesOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: { 'text/xml': { schema: resolver(MissingRequiredParameterExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        RuleNames: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(InsightRuleNameSchema),
        ),
        Action: v.literal('EnableInsightRules'),
        Version: v.literal('2010-08-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=EnableInsightRules',
    describeRoute({
      operationId: 'POST_EnableInsightRules',
      description:
        'Enables the specified Contributor Insights rules. When rules are enabled, they immediately begin analyzing log data.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EnableInsightRulesOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: { 'text/xml': { schema: resolver(MissingRequiredParameterExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('EnableInsightRules'), Version: v.literal('2010-08-01') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
