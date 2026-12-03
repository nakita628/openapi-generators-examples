import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CreateCoipCidrResultSchema } from '../components'

export const actionCreateCoipCidrHandler = new Hono()
  .get(
    '/#Action=CreateCoipCidr',
    describeRoute({
      operationId: 'GET_CreateCoipCidr',
      description: ' Creates a range of customer-owned IP addresses. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateCoipCidrResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Cidr: z.string(),
        CoipPoolId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('CreateCoipCidr'),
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
    '/#Action=CreateCoipCidr',
    describeRoute({
      operationId: 'POST_CreateCoipCidr',
      description: ' Creates a range of customer-owned IP addresses. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateCoipCidrResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateCoipCidr'), Version: z.literal('2016-11-15') }),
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
