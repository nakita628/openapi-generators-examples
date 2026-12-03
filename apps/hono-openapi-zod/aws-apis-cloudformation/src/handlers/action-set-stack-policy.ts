import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionSetStackPolicyHandler = new Hono()
  .get(
    '/#Action=SetStackPolicy',
    describeRoute({
      operationId: 'GET_SetStackPolicy',
      description: 'Sets a stack policy for a specified stack.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        StackName: z.string(),
        StackPolicyBody: z.string().min(1).max(16384).exactOptional(),
        StackPolicyURL: z.string().min(1).max(1350).exactOptional(),
        Action: z.literal('SetStackPolicy'),
        Version: z.literal('2010-05-15'),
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
    '/#Action=SetStackPolicy',
    describeRoute({
      operationId: 'POST_SetStackPolicy',
      description: 'Sets a stack policy for a specified stack.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('SetStackPolicy'), Version: z.literal('2010-05-15') }),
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
