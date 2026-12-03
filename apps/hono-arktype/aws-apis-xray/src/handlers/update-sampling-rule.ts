import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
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
  NullableIntegerSchema,
} from '../components'

export const updateSamplingRuleHandler = new Hono().post(
  '/UpdateSamplingRule',
  sValidator(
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
  sValidator(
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
