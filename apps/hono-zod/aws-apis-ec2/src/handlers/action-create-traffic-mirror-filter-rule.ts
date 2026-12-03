import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionCreateTrafficMirrorFilterRuleHandler = new Hono()
  .get(
    '/#Action=CreateTrafficMirrorFilterRule',
    sValidator(
      'query',
      z.object({
        TrafficMirrorFilterId: z.string(),
        TrafficDirection: z.enum(['ingress', 'egress']),
        RuleNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        RuleAction: z.enum(['accept', 'reject']),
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
        DestinationCidrBlock: z.string(),
        SourceCidrBlock: z.string(),
        Description: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('CreateTrafficMirrorFilterRule'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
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
    '/#Action=CreateTrafficMirrorFilterRule',
    sValidator(
      'query',
      z.object({
        Action: z.literal('CreateTrafficMirrorFilterRule'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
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
