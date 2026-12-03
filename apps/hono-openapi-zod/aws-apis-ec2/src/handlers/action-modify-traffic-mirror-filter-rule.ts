import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        TrafficMirrorFilterRuleId: z.string(),
        TrafficDirection: z.enum(['ingress', 'egress']).exactOptional(),
        RuleNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        RuleAction: z.enum(['accept', 'reject']).exactOptional(),
        DestinationPortRange: z
          .object({
            FromPort: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                  }),
              )
              .exactOptional(),
            ToPort: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about the Traffic Mirror filter rule port range.' })
          .exactOptional(),
        SourcePortRange: z
          .object({
            FromPort: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                  }),
              )
              .exactOptional(),
            ToPort: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about the Traffic Mirror filter rule port range.' })
          .exactOptional(),
        Protocol: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DestinationCidrBlock: z.string().exactOptional(),
        SourceCidrBlock: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        RemoveField: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TrafficMirrorFilterRuleFieldSchema),
          )
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ModifyTrafficMirrorFilterRule'),
        Version: z.literal('2016-11-15'),
      }),
    ),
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
      z.object({
        Action: z.literal('ModifyTrafficMirrorFilterRule'),
        Version: z.literal('2016-11-15'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
