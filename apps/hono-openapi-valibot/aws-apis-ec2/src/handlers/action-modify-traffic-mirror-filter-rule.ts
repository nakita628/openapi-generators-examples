import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ModifyTrafficMirrorFilterRuleResultSchema,
  TrafficMirrorFilterRuleFieldSchema,
} from '../components'

export const actionModifyTrafficMirrorFilterRuleHandler = new Hono()
  .get(
    '/#Action=ModifyTrafficMirrorFilterRule',
    describeRoute({
      operationId: 'GET_ModifyTrafficMirrorFilterRule',
      description:
        '<p>Modifies the specified Traffic Mirror rule.</p> <p> <code>DestinationCidrBlock</code> and <code>SourceCidrBlock</code> must both be an IPv4 range or an IPv6 range.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyTrafficMirrorFilterRuleResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TrafficMirrorFilterRuleId: v.string(),
        TrafficDirection: v.optional(v.picklist(['ingress', 'egress'])),
        RuleNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        RuleAction: v.optional(v.picklist(['accept', 'reject'])),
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
        DestinationCidrBlock: v.optional(v.string()),
        SourceCidrBlock: v.optional(v.string()),
        Description: v.optional(v.string()),
        RemoveField: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TrafficMirrorFilterRuleFieldSchema),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifyTrafficMirrorFilterRule'),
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
    '/#Action=ModifyTrafficMirrorFilterRule',
    describeRoute({
      operationId: 'POST_ModifyTrafficMirrorFilterRule',
      description:
        '<p>Modifies the specified Traffic Mirror rule.</p> <p> <code>DestinationCidrBlock</code> and <code>SourceCidrBlock</code> must both be an IPv4 range or an IPv6 range.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyTrafficMirrorFilterRuleResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ModifyTrafficMirrorFilterRule'),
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
