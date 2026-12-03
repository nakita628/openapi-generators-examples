import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  RuleNameSchema,
  StringSchema,
  ResourceARNSchema,
  ServiceNameSchema,
  ServiceTypeSchema,
  HostSchema,
  HTTPMethodSchema,
  URLPathSchema,
  AttributeMapSchema,
  NullableDoubleSchema,
  UpdateSamplingRuleResultSchema,
  NullableIntegerSchema,
} from '../components'

export const updateSamplingRuleHandler = new Hono().post(
  '/UpdateSamplingRule',
  describeRoute({
    operationId: 'UpdateSamplingRule',
    description: "Modifies a sampling rule's configuration.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateSamplingRuleResultSchema) } },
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
      SamplingRuleUpdate: type({
        'RuleName?': type(RuleNameSchema).and(
          type('unknown').describe(
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
        'RuleARN?': type(StringSchema).and(
          type('unknown').describe(
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
        'ResourceARN?': type(ResourceARNSchema).and(
          type('unknown').describe(
            'Matches the ARN of the Amazon Web Services resource on which the service runs.',
          ),
        ),
        'Priority?': type(NullableIntegerSchema).and(
          type('unknown').describe('The priority of the sampling rule.'),
        ),
        'FixedRate?': type(NullableDoubleSchema).and(
          type('unknown').describe(
            'The percentage of matching requests to instrument, after the reservoir is exhausted.',
          ),
        ),
        'ReservoirSize?': type(NullableIntegerSchema).and(
          type('unknown').describe(
            'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
          ),
        ),
        'Host?': type(HostSchema).and(
          type('unknown').describe('Matches the hostname from a request URL.'),
        ),
        'ServiceName?': type(ServiceNameSchema).and(
          type('unknown').describe(
            'Matches the <code>name</code> that the service uses to identify itself in segments.',
          ),
        ),
        'ServiceType?': type(ServiceTypeSchema).and(
          type('unknown').describe(
            'Matches the <code>origin</code> that the service uses to identify its type in segments.',
          ),
        ),
        'HTTPMethod?': type(HTTPMethodSchema).and(
          type('unknown').describe('Matches the HTTP method of a request.'),
        ),
        'URLPath?': type(URLPathSchema).and(
          type('unknown').describe('Matches the path from a request URL.'),
        ),
        'Attributes?': type(AttributeMapSchema).and(
          type('unknown').describe('Matches attributes derived from the request.'),
        ),
      }).describe("A document specifying changes to a sampling rule's configuration."),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
