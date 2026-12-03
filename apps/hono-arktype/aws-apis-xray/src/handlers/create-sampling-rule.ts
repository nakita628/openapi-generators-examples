import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TagSchema,
  RuleNameSchema,
  StringSchema,
  ResourceARNSchema,
  PrioritySchema,
  FixedRateSchema,
  ReservoirSizeSchema,
  ServiceNameSchema,
  ServiceTypeSchema,
  HostSchema,
  HTTPMethodSchema,
  URLPathSchema,
  VersionSchema,
  AttributeMapSchema,
} from '../components'

export const createSamplingRuleHandler = new Hono().post(
  '/CreateSamplingRule',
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
      SamplingRule: type({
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
        'Priority?': type(PrioritySchema).and(
          type('unknown').describe('The priority of the sampling rule.'),
        ),
        'FixedRate?': type(FixedRateSchema).and(
          type('unknown').describe(
            'The percentage of matching requests to instrument, after the reservoir is exhausted.',
          ),
        ),
        'ReservoirSize?': type(ReservoirSizeSchema).and(
          type('unknown').describe(
            'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
          ),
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
        'Host?': type(HostSchema).and(
          type('unknown').describe('Matches the hostname from a request URL.'),
        ),
        'HTTPMethod?': type(HTTPMethodSchema).and(
          type('unknown').describe('Matches the HTTP method of a request.'),
        ),
        'URLPath?': type(URLPathSchema).and(
          type('unknown').describe('Matches the path from a request URL.'),
        ),
        'Version?': type(VersionSchema).and(
          type('unknown').describe('The version of the sampling rule format (<code>1</code>).'),
        ),
        'Attributes?': type(AttributeMapSchema).and(
          type('unknown').describe('Matches attributes derived from the request.'),
        ),
      }).describe(
        "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
      ),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
