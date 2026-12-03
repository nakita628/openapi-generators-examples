import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CreateTrafficMirrorFilterRuleResultSchema } from '../components'

export const actionCreateTrafficMirrorFilterRuleHandler = new Hono()
  .get(
    '/#Action=CreateTrafficMirrorFilterRule',
    describeRoute({
      operationId: 'GET_CreateTrafficMirrorFilterRule',
      description:
        '<p>Creates a Traffic Mirror filter rule.</p> <p>A Traffic Mirror rule defines the Traffic Mirror source traffic to mirror.</p> <p>You need the Traffic Mirror filter ID when you create the rule.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateTrafficMirrorFilterRuleResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TrafficMirrorFilterId: v.string(),
        TrafficDirection: v.picklist(['ingress', 'egress']),
        RuleNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        RuleAction: v.picklist(['accept', 'reject']),
        DestinationPortRange: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FromPort: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                    ),
                  ),
                ]),
                ToPort: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about the Traffic Mirror filter rule port range.'),
          ),
        ),
        SourcePortRange: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FromPort: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                    ),
                  ),
                ]),
                ToPort: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about the Traffic Mirror filter rule port range.'),
          ),
        ),
        Protocol: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        DestinationCidrBlock: v.string(),
        SourceCidrBlock: v.string(),
        Description: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ClientToken: v.optional(v.string()),
        Action: v.literal('CreateTrafficMirrorFilterRule'),
        Version: v.literal('2016-11-15'),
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
    '/#Action=CreateTrafficMirrorFilterRule',
    describeRoute({
      operationId: 'POST_CreateTrafficMirrorFilterRule',
      description:
        '<p>Creates a Traffic Mirror filter rule.</p> <p>A Traffic Mirror rule defines the Traffic Mirror source traffic to mirror.</p> <p>You need the Traffic Mirror filter ID when you create the rule.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateTrafficMirrorFilterRuleResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('CreateTrafficMirrorFilterRule'),
        Version: v.literal('2016-11-15'),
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
