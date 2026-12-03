import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
      SamplingRuleUpdate: Type.Object(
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
              NullableIntegerSchema,
              Type.Any({ description: 'The priority of the sampling rule.' }),
            ]),
          ),
          FixedRate: Type.Optional(
            Type.Intersect([
              NullableDoubleSchema,
              Type.Any({
                description:
                  'The percentage of matching requests to instrument, after the reservoir is exhausted.',
              }),
            ]),
          ),
          ReservoirSize: Type.Optional(
            Type.Intersect([
              NullableIntegerSchema,
              Type.Any({
                description:
                  'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
              }),
            ]),
          ),
          Host: Type.Optional(
            Type.Intersect([
              HostSchema,
              Type.Any({ description: 'Matches the hostname from a request URL.' }),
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
          Attributes: Type.Optional(
            Type.Intersect([
              AttributeMapSchema,
              Type.Any({ description: 'Matches attributes derived from the request.' }),
            ]),
          ),
        },
        { description: "A document specifying changes to a sampling rule's configuration." },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
