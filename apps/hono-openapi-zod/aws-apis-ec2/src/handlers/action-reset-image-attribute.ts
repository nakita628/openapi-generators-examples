import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionResetImageAttributeHandler = new Hono()
  .get(
    '/#Action=ResetImageAttribute',
    describeRoute({
      operationId: 'GET_ResetImageAttribute',
      description: 'Resets an attribute of an AMI to its default value.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        Attribute: z.literal('launchPermission'),
        ImageId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ResetImageAttribute'),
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
    '/#Action=ResetImageAttribute',
    describeRoute({
      operationId: 'POST_ResetImageAttribute',
      description: 'Resets an attribute of an AMI to its default value.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ResetImageAttribute'), Version: z.literal('2016-11-15') }),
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
