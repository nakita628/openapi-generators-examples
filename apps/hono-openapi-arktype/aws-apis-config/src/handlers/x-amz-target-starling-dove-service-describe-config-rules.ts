import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeConfigRulesResponseSchema,
  DescribeConfigRulesRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConfigRulesHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeConfigRules',
  describeRoute({
    operationId: 'DescribeConfigRules',
    description: 'Returns details about your Config rules.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeConfigRulesResponseSchema) } },
      },
      '480': {
        description: 'NoSuchConfigRuleException',
        content: { 'application/json': { schema: resolver(NoSuchConfigRuleExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'NextToken?': 'string' })),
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
      'x-amz-target': "'StarlingDoveService.DescribeConfigRules'",
    }),
  ),
  validator('json', DescribeConfigRulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
