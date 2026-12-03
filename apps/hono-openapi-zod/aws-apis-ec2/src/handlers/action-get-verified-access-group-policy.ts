import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GetVerifiedAccessGroupPolicyResultSchema } from '../components'

export const actionGetVerifiedAccessGroupPolicyHandler = new Hono()
  .get(
    '/#Action=GetVerifiedAccessGroupPolicy',
    describeRoute({
      operationId: 'GET_GetVerifiedAccessGroupPolicy',
      description: 'Shows the contents of the Verified Access policy associated with the group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetVerifiedAccessGroupPolicyResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        VerifiedAccessGroupId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('GetVerifiedAccessGroupPolicy'),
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
    '/#Action=GetVerifiedAccessGroupPolicy',
    describeRoute({
      operationId: 'POST_GetVerifiedAccessGroupPolicy',
      description: 'Shows the contents of the Verified Access policy associated with the group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetVerifiedAccessGroupPolicyResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('GetVerifiedAccessGroupPolicy'),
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
