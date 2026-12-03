import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteCoipCidrResultSchema } from '../components'

export const actionDeleteCoipCidrHandler = new Hono()
  .get(
    '/#Action=DeleteCoipCidr',
    describeRoute({
      operationId: 'GET_DeleteCoipCidr',
      description: ' Deletes a range of customer-owned IP addresses. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteCoipCidrResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Cidr: z.string(),
        CoipPoolId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteCoipCidr'),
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
    '/#Action=DeleteCoipCidr',
    describeRoute({
      operationId: 'POST_DeleteCoipCidr',
      description: ' Deletes a range of customer-owned IP addresses. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteCoipCidrResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteCoipCidr'), Version: z.literal('2016-11-15') }),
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
