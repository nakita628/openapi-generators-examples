import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CancelBundleTaskResultSchema } from '../components'

export const actionCancelBundleTaskHandler = new Hono()
  .get(
    '/#Action=CancelBundleTask',
    describeRoute({
      operationId: 'GET_CancelBundleTask',
      description: 'Cancels a bundling operation for an instance store-backed Windows instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CancelBundleTaskResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        BundleId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('CancelBundleTask'),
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
    '/#Action=CancelBundleTask',
    describeRoute({
      operationId: 'POST_CancelBundleTask',
      description: 'Cancels a bundling operation for an instance store-backed Windows instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CancelBundleTaskResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CancelBundleTask'), Version: z.literal('2016-11-15') }),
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
