import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GetStackPolicyOutputSchema } from '../components'

export const actionGetStackPolicyHandler = new Hono()
  .get(
    '/#Action=GetStackPolicy',
    describeRoute({
      operationId: 'GET_GetStackPolicy',
      description:
        "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetStackPolicyOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        StackName: z.string(),
        Action: z.literal('GetStackPolicy'),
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
    '/#Action=GetStackPolicy',
    describeRoute({
      operationId: 'POST_GetStackPolicy',
      description:
        "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetStackPolicyOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('GetStackPolicy'), Version: z.literal('2010-05-15') }),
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
