import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteCoipPoolResultSchema } from '../components'

export const actionDeleteCoipPoolHandler = new Hono()
  .get(
    '/#Action=DeleteCoipPool',
    describeRoute({
      operationId: 'GET_DeleteCoipPool',
      description: 'Deletes a pool of customer-owned IP (CoIP) addresses. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteCoipPoolResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        CoipPoolId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteCoipPool'),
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
    '/#Action=DeleteCoipPool',
    describeRoute({
      operationId: 'POST_DeleteCoipPool',
      description: 'Deletes a pool of customer-owned IP (CoIP) addresses. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteCoipPoolResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteCoipPool'), Version: z.literal('2016-11-15') }),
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
