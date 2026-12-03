import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        TrafficMirrorSessionId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteTrafficMirrorSession'),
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
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteTrafficMirrorSession'),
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
