import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      SamplingRuleUpdate: v.pipe(
        v.partial(
          v.object({
            RuleName: v.intersect([
              RuleNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
                ),
              ),
            ]),
            RuleARN: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
                ),
              ),
            ]),
            ResourceARN: v.intersect([
              ResourceARNSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Matches the ARN of the Amazon Web Services resource on which the service runs.',
                ),
              ),
            ]),
            Priority: v.intersect([
              NullableIntegerSchema,
              v.pipe(v.any(), v.description('The priority of the sampling rule.')),
            ]),
            FixedRate: v.intersect([
              NullableDoubleSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The percentage of matching requests to instrument, after the reservoir is exhausted.',
                ),
              ),
            ]),
            ReservoirSize: v.intersect([
              NullableIntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
                ),
              ),
            ]),
            Host: v.intersect([
              HostSchema,
              v.pipe(v.any(), v.description('Matches the hostname from a request URL.')),
            ]),
            ServiceName: v.intersect([
              ServiceNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Matches the <code>name</code> that the service uses to identify itself in segments.',
                ),
              ),
            ]),
            ServiceType: v.intersect([
              ServiceTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Matches the <code>origin</code> that the service uses to identify its type in segments.',
                ),
              ),
            ]),
            HTTPMethod: v.intersect([
              HTTPMethodSchema,
              v.pipe(v.any(), v.description('Matches the HTTP method of a request.')),
            ]),
            URLPath: v.intersect([
              URLPathSchema,
              v.pipe(v.any(), v.description('Matches the path from a request URL.')),
            ]),
            Attributes: v.intersect([
              AttributeMapSchema,
              v.pipe(v.any(), v.description('Matches attributes derived from the request.')),
            ]),
          }),
        ),
        v.description("A document specifying changes to a sampling rule's configuration."),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
