import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        TrafficMirrorFilterRuleId: 'string',
        'TrafficDirection?': "'ingress' | 'egress'",
        'RuleNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'RuleAction?': "'accept' | 'reject'",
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
        'DestinationCidrBlock?': 'string',
        'SourceCidrBlock?': 'string',
        'Description?': 'string',
        'RemoveField?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TrafficMirrorFilterRuleFieldSchema).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifyTrafficMirrorFilterRule'",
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
      type({ Action: "'ModifyTrafficMirrorFilterRule'", Version: "'2016-11-15'" }),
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
