import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteTrafficMirrorSessionResultSchema } from '../components'

export const actionDeleteTrafficMirrorSessionHandler = new Hono()
  .get(
    '/#Action=DeleteTrafficMirrorSession',
    describeRoute({
      operationId: 'GET_DeleteTrafficMirrorSession',
      description: 'Deletes the specified Traffic Mirror session.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteTrafficMirrorSessionResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        TrafficMirrorSessionId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteTrafficMirrorSession'",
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
    '/#Action=DeleteTrafficMirrorSession',
    describeRoute({
      operationId: 'POST_DeleteTrafficMirrorSession',
      description: 'Deletes the specified Traffic Mirror session.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteTrafficMirrorSessionResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteTrafficMirrorSession'", Version: "'2016-11-15'" })),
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
