import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteTrafficMirrorFilterRuleResultSchema } from '../components'

export const actionDeleteTrafficMirrorFilterRuleHandler = new Hono()
  .get(
    '/#Action=DeleteTrafficMirrorFilterRule',
    describeRoute({
      operationId: 'GET_DeleteTrafficMirrorFilterRule',
      description: 'Deletes the specified Traffic Mirror rule.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteTrafficMirrorFilterRuleResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TrafficMirrorFilterRuleId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteTrafficMirrorFilterRule'),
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
    '/#Action=DeleteTrafficMirrorFilterRule',
    describeRoute({
      operationId: 'POST_DeleteTrafficMirrorFilterRule',
      description: 'Deletes the specified Traffic Mirror rule.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteTrafficMirrorFilterRuleResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteTrafficMirrorFilterRule'),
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
