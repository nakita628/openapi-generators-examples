import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      SamplingRule: Type.Object(
        {
          RuleName: Type.Optional(
            Type.Intersect([
              RuleNameSchema,
              Type.Any({
                description:
                  'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
              }),
            ]),
          ),
          RuleARN: Type.Optional(
            Type.Intersect([
              StringSchema,
              Type.Any({
                description:
                  'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
              }),
            ]),
          ),
          ResourceARN: Type.Optional(
            Type.Intersect([
              ResourceARNSchema,
              Type.Any({
                description:
                  'Matches the ARN of the Amazon Web Services resource on which the service runs.',
              }),
            ]),
          ),
          Priority: Type.Optional(
            Type.Intersect([
              PrioritySchema,
              Type.Any({ description: 'The priority of the sampling rule.' }),
            ]),
          ),
          FixedRate: Type.Optional(
            Type.Intersect([
              FixedRateSchema,
              Type.Any({
                description:
                  'The percentage of matching requests to instrument, after the reservoir is exhausted.',
              }),
            ]),
          ),
          ReservoirSize: Type.Optional(
            Type.Intersect([
              ReservoirSizeSchema,
              Type.Any({
                description:
                  'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
              }),
            ]),
          ),
          ServiceName: Type.Optional(
            Type.Intersect([
              ServiceNameSchema,
              Type.Any({
                description:
                  'Matches the <code>name</code> that the service uses to identify itself in segments.',
              }),
            ]),
          ),
          ServiceType: Type.Optional(
            Type.Intersect([
              ServiceTypeSchema,
              Type.Any({
                description:
                  'Matches the <code>origin</code> that the service uses to identify its type in segments.',
              }),
            ]),
          ),
          Host: Type.Optional(
            Type.Intersect([
              HostSchema,
              Type.Any({ description: 'Matches the hostname from a request URL.' }),
            ]),
          ),
          HTTPMethod: Type.Optional(
            Type.Intersect([
              HTTPMethodSchema,
              Type.Any({ description: 'Matches the HTTP method of a request.' }),
            ]),
          ),
          URLPath: Type.Optional(
            Type.Intersect([
              URLPathSchema,
              Type.Any({ description: 'Matches the path from a request URL.' }),
            ]),
          ),
          Version: Type.Optional(
            Type.Intersect([
              VersionSchema,
              Type.Any({
                description: 'The version of the sampling rule format (<code>1</code>).',
              }),
            ]),
          ),
          Attributes: Type.Optional(
            Type.Intersect([
              AttributeMapSchema,
              Type.Any({ description: 'Matches attributes derived from the request.' }),
            ]),
          ),
        },
        {
          description:
            "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
        },
      ),
      Tags: Type.Optional(
        Type.Array(TagSchema, {
          minItems: 0,
          maxItems: 200,
          description:
            '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
