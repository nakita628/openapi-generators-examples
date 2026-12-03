import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  TagSchema,
  CreateSamplingRuleResultSchema,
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
  RuleLimitExceededExceptionSchema,
} from '../components'

export const createSamplingRuleHandler = new Hono().post(
  '/CreateSamplingRule',
  describeRoute({
    operationId: 'CreateSamplingRule',
    description:
      'Creates a rule to control sampling behavior for instrumented applications. Services retrieve rules with <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingRules.html">GetSamplingRules</a>, and evaluate each rule in ascending order of <i>priority</i> for each request. If a rule matches, the service records a trace, borrowing it from the reservoir size. After 10 seconds, the service reports back to X-Ray with <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a> to get updated versions of each in-use rule. The updated rule contains a trace quota that the service can use instead of borrowing from the reservoir.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateSamplingRuleResultSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
      },
      '482': {
        description: 'RuleLimitExceededException',
        content: { 'application/json': { schema: resolver(RuleLimitExceededExceptionSchema) } },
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
      SamplingRule: z
        .object({
          RuleName: z
            .intersection(
              RuleNameSchema,
              z
                .any()
                .meta({
                  description:
                    'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
                }),
            )
            .exactOptional(),
          RuleARN: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
                }),
            )
            .exactOptional(),
          ResourceARN: z
            .intersection(
              ResourceARNSchema,
              z
                .any()
                .meta({
                  description:
                    'Matches the ARN of the Amazon Web Services resource on which the service runs.',
                }),
            )
            .exactOptional(),
          Priority: z
            .intersection(
              PrioritySchema,
              z.any().meta({ description: 'The priority of the sampling rule.' }),
            )
            .exactOptional(),
          FixedRate: z
            .intersection(
              FixedRateSchema,
              z
                .any()
                .meta({
                  description:
                    'The percentage of matching requests to instrument, after the reservoir is exhausted.',
                }),
            )
            .exactOptional(),
          ReservoirSize: z
            .intersection(
              ReservoirSizeSchema,
              z
                .any()
                .meta({
                  description:
                    'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
                }),
            )
            .exactOptional(),
          ServiceName: z
            .intersection(
              ServiceNameSchema,
              z
                .any()
                .meta({
                  description:
                    'Matches the <code>name</code> that the service uses to identify itself in segments.',
                }),
            )
            .exactOptional(),
          ServiceType: z
            .intersection(
              ServiceTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'Matches the <code>origin</code> that the service uses to identify its type in segments.',
                }),
            )
            .exactOptional(),
          Host: z
            .intersection(
              HostSchema,
              z.any().meta({ description: 'Matches the hostname from a request URL.' }),
            )
            .exactOptional(),
          HTTPMethod: z
            .intersection(
              HTTPMethodSchema,
              z.any().meta({ description: 'Matches the HTTP method of a request.' }),
            )
            .exactOptional(),
          URLPath: z
            .intersection(
              URLPathSchema,
              z.any().meta({ description: 'Matches the path from a request URL.' }),
            )
            .exactOptional(),
          Version: z
            .intersection(
              VersionSchema,
              z
                .any()
                .meta({ description: 'The version of the sampling rule format (<code>1</code>).' }),
            )
            .exactOptional(),
          Attributes: z
            .intersection(
              AttributeMapSchema,
              z.any().meta({ description: 'Matches attributes derived from the request.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
        }),
      Tags: z
        .array(TagSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
