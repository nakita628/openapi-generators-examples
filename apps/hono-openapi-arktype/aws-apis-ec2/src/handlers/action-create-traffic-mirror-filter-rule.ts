import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        TrafficMirrorFilterId: 'string',
        TrafficDirection: "'ingress' | 'egress'",
        RuleNumber: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        RuleAction: "'accept' | 'reject'",
        'DestinationPortRange?': type({
          'FromPort?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
            ),
          ),
          'ToPort?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
            ),
          ),
        }).describe('Information about the Traffic Mirror filter rule port range.'),
        'SourcePortRange?': type({
          'FromPort?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
            ),
          ),
          'ToPort?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
            ),
          ),
        }).describe('Information about the Traffic Mirror filter rule port range.'),
        'Protocol?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        DestinationCidrBlock: 'string',
        SourceCidrBlock: 'string',
        'Description?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ClientToken?': 'string',
        Action: "'CreateTrafficMirrorFilterRule'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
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
      type({ Action: "'CreateTrafficMirrorFilterRule'", Version: "'2016-11-15'" }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
