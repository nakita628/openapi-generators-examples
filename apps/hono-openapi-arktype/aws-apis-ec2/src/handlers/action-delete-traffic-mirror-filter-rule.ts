import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        TrafficMirrorFilterRuleId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteTrafficMirrorFilterRule'",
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
      type({ Action: "'DeleteTrafficMirrorFilterRule'", Version: "'2016-11-15'" }),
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
