import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        RuleNames: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(InsightRuleNameSchema).array(),
        ),
        Action: "'DisableInsightRules'",
        Version: "'2010-08-01'",
      }),
    ),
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
    validator('query', type({ Action: "'DisableInsightRules'", Version: "'2010-08-01'" })),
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
    (c) => { throw new Error('Not implemented') },
  )
